#!/usr/bin/env python3
"""Listens to voice/rino with a transcription service and lists the clips whose words differ from their text (costs about 0.006 USD a minute).
One listen of a single word is often a wild guess: count a clip as wrong only when several listens (also of the raw take) agree it is.

    OPENAI_API_KEY=... python tools/voice/check_rino.py [model]      # answers are kept in tools/voice/raw/heard_<model>.json by clip content
"""
import hashlib, json, os, sys, time, urllib.error, urllib.request, uuid
from concurrent.futures import ThreadPoolExecutor
import make_rino as m


def hear(path, model):
    b = uuid.uuid4().hex; f = lambda n, v: f'--{b}\r\nContent-Disposition: form-data; name="{n}"\r\n\r\n{v}\r\n'.encode()
    body = f('model', model) + f('language', 'en') + f'--{b}\r\nContent-Disposition: form-data; name="file"; filename="a.mp3"\r\nContent-Type: audio/mpeg\r\n\r\n'.encode() + open(path, 'rb').read() + f'\r\n--{b}--\r\n'.encode()
    for n in range(5):
        try:
            r = urllib.request.Request('https://api.openai.com/v1/audio/transcriptions', body, {'Authorization': 'Bearer ' + os.environ['OPENAI_API_KEY'], 'Content-Type': 'multipart/form-data; boundary=' + b})
            return json.load(urllib.request.urlopen(r, timeout=45))['text']
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503): return f'!{e.code} {e.read()[:120]}'
        except Exception: pass
        time.sleep(2 * (n + 1))
    return None


def run(keys, model):
    p = os.path.join(m.RAW, f'heard_{model}.json'); H = json.load(open(p)) if os.path.exists(p) else {}
    def one(k):
        f = os.path.join(m.OUT, m.name(k) + '.mp3'); h = hashlib.sha1(open(f, 'rb').read()).hexdigest()[:16]
        if h not in H:
            t = hear(f, model)
            if t is not None: H[h] = t
        return k, H.get(h)
    try:
        with ThreadPoolExecutor(12) as ex: return dict(ex.map(one, keys))
    finally: json.dump(H, open(p, 'w'))


def main():
    model = sys.argv[1] if len(sys.argv) > 1 else 'gpt-4o-transcribe'; L = m.lines(); R = run(list(L), model)
    bad = {k: (L[k][0], t) for k, t in R.items() if t is None or m.key(t) != k}
    print(model, len(R), 'clips,', len(bad), 'differ'); json.dump(bad, open(os.path.join(m.RAW, f'differ_{model}.json'), 'w'), ensure_ascii=False, indent=0)
    for k, (a, t) in bad.items(): print(f'{k} => {t}')


if __name__ == '__main__': main()
