#!/usr/bin/env python3
"""Thu âm sẵn giọng sư tử cho Nhà của Sư tử và 21 game.

Chạy trong thư mục gốc của kho kho-game-starters:

    pip install kokoro-onnx lameenc
    python tools/voice/make_voice.py

Lần đầu, công cụ tải mô hình giọng đọc Kokoro (miễn phí, giấy phép Apache 2.0,
khoảng 340 MB) vào tools/voice/model/. Sau đó nó đọc từng câu trong
tools/voice/lines.json và ghi file mp3 vào voice/, kèm voice/manifest.json.
Câu nào đã thu rồi thì bỏ qua, nên chạy lại chỉ thu các câu mới.

Thêm câu: sửa tools/voice/lines.json rồi chạy lại.
Đổi giọng: sửa VOICE, CUB, SPEED bên dưới, xoá thư mục voice/ rồi chạy lại.
"""
import hashlib, json, os, re, sys, urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TOOL = os.path.join(ROOT, 'tools', 'voice')
OUT = os.path.join(ROOT, 'voice')
MODEL_DIR = os.path.join(TOOL, 'model')
MODEL_URL = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
FILES = ['kokoro-v1.0.onnx', 'voices-v1.0.bin']

# Giọng sư tử: af_heart là giọng nữ Mỹ rõ và ấm nhất của Kokoro.
# CUB > 1 nâng nhẹ cả cao độ lẫn âm sắc để nghe như một bạn nhỏ, tốc độ giữ nguyên.
VOICE = os.environ.get('LION_VOICE', 'af_heart')
CUB = float(os.environ.get('LION_CUB', '1.09'))
SPEED = {'word': 0.82, 'short': 0.9, 'long': 0.95}
BITRATE = 48

LETTER = dict(zip('abcdefghijklmnopqrstuvwxyz', ['ay', 'bee', 'see', 'dee', 'ee', 'eff', 'jee', 'aitch', 'eye', 'jay', 'kay', 'ell', 'em', 'en', 'oh', 'pee', 'cue', 'ar', 'ess', 'tee', 'you', 'vee', 'double you', 'ex', 'why', 'zee']))
SAY = {'soap × 3': 'three soaps'}


def key(t):
    """Same rule as voice.js: lower case, letters, digits and apostrophes only."""
    t = str(t).lower().replace('’', "'").replace('‘', "'")
    t = re.sub(r"[^a-z0-9' ]+", ' ', t)
    return re.sub(r'\s+', ' ', t).strip()


def spoken(t):
    """Text as Kokoro should read it: letters in a spelling are read by name."""
    t = SAY.get(t, t).replace('★', '').strip()
    toks = t.split(' ')
    out, i = [], 0
    while i < len(toks):
        j = i
        while j < len(toks) and re.fullmatch(r'[a-zA-Z][.,!?]?', toks[j]):
            j += 1
        if j - i >= 3:  # a b c d -> ay, bee, see, dee.
            out.append(', '.join(LETTER[x[0].lower()] for x in toks[i:j]) + '.')
            i = j
            continue
        out.append(toks[i])
        i += 1
    t = ' '.join(out)
    m = re.fullmatch(r'(Find|Tap|Pop) ([a-zA-Z])!?', t)
    if m:
        t = f'{m.group(1)} the letter {LETTER[m.group(2).lower()]}!'
    return t


def speed_for(t):
    n = len(t.split())
    return SPEED['word'] if n <= 2 else SPEED['short'] if n <= 5 else SPEED['long']


def fetch_model():
    os.makedirs(MODEL_DIR, exist_ok=True)
    for f in FILES:
        p = os.path.join(MODEL_DIR, f)
        if os.path.exists(p) and os.path.getsize(p) > 1000:
            continue
        print('Tải', f, '...', flush=True)
        urllib.request.urlretrieve(MODEL_URL + f, p + '.part')
        os.replace(p + '.part', p)


def cub(audio, sr):
    """Resample so the clip plays CUB times higher and faster (younger voice)."""
    import numpy as np
    if abs(CUB - 1) < 1e-3:
        return audio
    try:
        from scipy.signal import resample_poly
        up, down = 100, int(round(100 * CUB))
        return resample_poly(audio, up, down).astype('float32')
    except Exception:
        n = int(len(audio) / CUB)
        return np.interp(np.linspace(0, len(audio) - 1, n), np.arange(len(audio)), audio).astype('float32')


def to_mp3(audio, sr, path):
    import numpy as np
    pcm = (np.clip(audio, -1, 1) * 32767).astype('<i2')
    try:
        import lameenc
        enc = lameenc.Encoder()
        enc.set_bit_rate(BITRATE); enc.set_in_sample_rate(sr); enc.set_channels(1); enc.set_quality(2)
        data = enc.encode(pcm.tobytes()) + enc.flush()
        open(path, 'wb').write(data)
    except ImportError:
        import subprocess
        subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-',
                        '-b:a', f'{BITRATE}k', path], input=pcm.tobytes(), check=True)


def make_tts():
    if os.environ.get('LION_FAKE'):  # test mode: a short tone instead of a voice
        import numpy as np
        return lambda text, speed: (0.2 * np.sin(np.arange(int(4000 * len(text) ** .5)) * 0.06).astype('float32'), 24000)
    fetch_model()
    from kokoro_onnx import Kokoro
    k = Kokoro(os.path.join(MODEL_DIR, FILES[0]), os.path.join(MODEL_DIR, FILES[1]))
    return lambda text, speed: k.create(text, voice=VOICE, speed=speed, lang='en-us')


def main():
    lines = json.load(open(os.path.join(TOOL, 'lines.json'), encoding='utf-8'))
    os.makedirs(OUT, exist_ok=True)
    mpath = os.path.join(OUT, 'manifest.json')
    man = json.load(open(mpath)) if os.path.exists(mpath) else {}
    if man.get('voice') != [VOICE, CUB, SPEED]:
        man = {'voice': [VOICE, CUB, SPEED], 'files': {}}
    files = man['files']
    todo = []
    for t in lines:
        k = key(t)
        if not k or k in files and os.path.exists(os.path.join(OUT, files[k] + '.mp3')):
            continue
        todo.append((k, t))
    seen = set()
    todo = [x for x in todo if not (x[0] in seen or seen.add(x[0]))]
    print(len(lines), 'câu,', len(todo), 'câu cần thu', flush=True)
    if not todo:
        return
    tts = make_tts()
    for i, (k, t) in enumerate(todo):
        s = spoken(t)
        audio, sr = tts(s, speed_for(s) / CUB)
        audio = cub(audio, sr)
        name = hashlib.sha1(k.encode()).hexdigest()[:10]
        to_mp3(audio, sr, os.path.join(OUT, name + '.mp3'))
        files[k] = name
        if i % 50 == 0 or i == len(todo) - 1:
            print(f'{i + 1}/{len(todo)}  {t}', flush=True)
            json.dump(man, open(mpath, 'w'), separators=(',', ':'))
    json.dump(man, open(mpath, 'w'), separators=(',', ':'))
    print('Xong:', len(files), 'câu trong', OUT)


if __name__ == '__main__':
    sys.exit(main())
