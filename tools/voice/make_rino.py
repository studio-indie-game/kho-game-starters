#!/usr/bin/env python3
"""Rino's voice for the 20 games: records tools/voice/rino_lesson_lines.json and the fixed lines below into voice/rino/ (mp3 + manifest.json).

    OPENAI_API_KEY=... python tools/voice/make_rino.py            # records what is missing (costs money, stops at MAX_MIN)
    python tools/voice/make_rino.py --rebuild                     # makes every mp3 again from tools/voice/raw, free

Voice: OpenAI "coral" acted as a lion cub, raised 3 semitones with its formants (pip: numpy pylibrb; ffmpeg on the PATH).
The raw takes stay in tools/voice/raw (not in git), so the pitch can change without paying again.
gpt-4o-mini-tts shuts down on 06/01/2027: later words need another service (MODEL, take()). The voice is AI-generated; the page must say so.
"""
import hashlib, json, os, re, subprocess, sys, threading, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
RAW, OUT = os.path.join(HERE, 'raw'), os.path.join(ROOT, 'voice', 'rino')
MODEL, VOICE, SEMITONES, SR = 'gpt-4o-mini-tts', 'coral', 3, 24000
TEMPO = .9                         # sentences are read a little faster than the take, to fit the pace of the games
WORD_TEMPO = 1.15                  # a single word is stretched a little so every sound is heard
MAX_MIN = 55                       # minutes of audio in one run, about 0.8 USD
ACT = ('You are Rino, a friendly seven-year-old lion cub who helps young children learn English. Voice: a light, bright, playful little child. '
       'Speak clear American English, a little slowly, and pronounce every sound fully. Warm and cheerful, never shouting. '
       'Say exactly the given words and nothing else, with no extra sounds.')
WORD = ACT + ' This is one vocabulary word or short phrase for a child to learn: say it once, clearly, ending with a calm falling tone.'
LETTER = ACT + ' This is a letter of the English alphabet: say only the name of the letter, once.'
PART = ACT + ' This is the beginning or middle of a sentence that goes on: say it once, naturally, without a final falling tone.'
ARTICLE = ACT + ' This is the short, soft vowel "uh", like the start of "about". Say it once, short and friendly.'
FIXED = ['Great!', 'Super!', 'Yes!', 'Well done!', 'Brilliant!', 'You got it!', 'Oh no! Try again!', 'Amazing! Three stars!', 'Keep trying!',
         'Well done! You did it!', 'Thank you!', 'Look and remember!', 'What is it?', 'Which sentence is right?', 'Spell the word in the picture.', 'Find the pairs.']
PARTS = ['Find the', 'Jump to the', 'Pop the', 'Slice the', 'Fly through the', 'Drive to the', 'Kick to the', 'Put the', 'Where is the', 'I want', 'I want a', 'I want an', 'and a', 'and an', 'Spell']
PLACES = [p + ' the ' + t for p, ts in {'in': ['box'], 'on': ['box', 'table'], 'under': ['table'], 'next to': ['box', 'table']}.items() for t in ts]
SAY = {'PE': 'P.E.', 'TV': 'T V', 'aunt': 'Aunt.', 'gym': 'Gym.', 'plum': 'Plum.', 'six': 'Six.', 'A': 'A.', 'at': 'At.', 'than': 'Than.', 'feet': 'Feet!', 'boats': 'Boats.',
       'Nick': 'Nick.', "Ben's": "Ben's.", 'slower': 'Slower.', 'arms': 'Arms.', "What time is it? It's six o'clock. I get up.": "What time is it? It's six o'clock. I get up!"}   # texts the model leaves silent or drags when bare


def key(t):
    """Same rule as voice.js."""
    t = re.sub(r"[^a-z0-9' ]+", ' ', str(t).lower().replace('’', "'").replace('‘', "'"))
    return re.sub(r'\s+', ' ', t).strip()


def lines():
    """key -> (text to read, how to read it); the first text of a key wins."""
    d = json.load(open(os.path.join(HERE, 'rino_lesson_lines.json'), encoding='utf-8')); out = {}
    def add(t, how, k=None):
        k = k or key(t)
        if k and k not in out: out[k] = (SAY.get(t, t) if t != 'A' or how is LETTER else t, how)
    add('uh', ARTICLE, 'a')                                   # first: "A bee can fly." would record the letter's name
    for t in ('The', 'an', 'and'): add(t, PART)
    for t in FIXED: add(t, ACT)
    for t in PARTS: add(t, PART)
    for t in PLACES: add(t, WORD); add('is ' + t, WORD)
    for w in d['w']: add(w, WORD)
    for s in d['s']: add(s, ACT if ' ' in s else WORD)
    for w in sorted({w for s in d['s'] for w in re.sub(r'[?.!,]', '', s).split()} | {'and', 'or', 'an', 'has', 'have', 'got', 'are', 'is', 'my', 'the', 'a'}): add(w, WORD)
    for c in 'abcdefghijklmnopqrstuvwxyz': add(c.upper(), LETTER, 'letter ' + c)
    return out


def name(k): return hashlib.sha1(k.encode()).hexdigest()[:10]


spent, lock = [0.0], threading.Lock()


def take(k, text, how):
    f = os.path.join(RAW, name(k) + '.pcm')
    if os.path.exists(f): return
    for n in range(5):
        if spent[0] > MAX_MIN * 60: return
        try:
            r = urllib.request.Request('https://api.openai.com/v1/audio/speech', json.dumps({'model': MODEL, 'voice': VOICE, 'input': text, 'instructions': how, 'response_format': 'pcm'}).encode(),
                                       {'Authorization': 'Bearer ' + os.environ['OPENAI_API_KEY'], 'Content-Type': 'application/json'})
            b = urllib.request.urlopen(r, timeout=45).read()
            with lock: spent[0] += len(b) / 2 / SR
            open(f + '.part', 'wb').write(b); os.replace(f + '.part', f); return
        except urllib.error.HTTPError as e:
            if e.code not in (429, 500, 502, 503): print('refused', k, e.code, e.read()[:200], flush=True); return
        except Exception as e: print('again', k, type(e).__name__, flush=True)
        time.sleep(2 * (n + 1))


def pauses(y, most):
    """No pause inside a clip is longer than `most` seconds (the model breathes in the middle of short phrases)."""
    q = 240; e = np.array([np.sqrt((y[i:i + q] ** 2).mean()) for i in range(0, len(y) - q, q)]); off = e < max(.004, e.max() * .05); keep = np.ones(len(y), bool); i = 0; m = int(most * SR / q)
    while i < len(off):
        j = i
        while j < len(off) and off[j]: j += 1
        if j - i > m and i and j < len(off): c = (j - i - m) // 2; mid = (i + j) // 2; keep[(mid - c) * q:(mid + c) * q] = False
        i = max(j, i + 1)
    return y[keep]


LINES = {}


def master(k):
    """Trim, raise, level (same loudness for a word and a sentence) and encode. Returns the seconds of speech."""
    from pylibrb import Option, RubberBandStretcher
    x = np.frombuffer(open(os.path.join(RAW, name(k) + '.pcm'), 'rb').read(), np.int16).astype(np.float32) / 32768
    rb = RubberBandStretcher(SR, 1, Option.PROCESS_OFFLINE | Option.ENGINE_FINER | Option.FORMANT_SHIFTED, TEMPO if len(k.split()) > 4 else WORD_TEMPO if len(k.split()) < 3 and not k.startswith('letter ') and LINES[k][1] == WORD else 1.0, 2 ** (SEMITONES / 12))
    x = np.ascontiguousarray(x[None, :]); rb.set_max_process_size(x.shape[1]); rb.study(x, True); rb.process(x, True)
    y = rb.retrieve(rb.available())[0] if rb.available() > 0 else x[0]
    e = np.array([np.sqrt((y[i:i + 240] ** 2).mean()) for i in range(0, max(len(y) - 240, 1), 240)]); on = np.where(e > max(.0015, e.max() * .008))[0]   # low enough to keep a soft first sound (hat, he's, bath)
    if not len(on): return 0
    y = y[max(0, on[0] * 240 - 960):on[-1] * 240 + 1900].copy(); n = min(240, len(y) // 4); y[:n] *= np.linspace(0, 1, n); m = min(960, len(y) // 4); y[-m:] *= np.linspace(1, 0, m)
    y = pauses(y, .3 if re.search(r'[.?!,] ', LINES[k][0]) else .12)
    loud = e[e > e.max() * .2]; y *= 10 ** (-19 / 20) / np.sqrt((loud ** 2).mean())
    subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-af', 'alimiter=limit=0.84:level=false', '-b:a', '48k', os.path.join(OUT, name(k) + '.mp3')],
                   input=y.astype('<f4').tobytes(), check=True)
    return round(len(y) / SR, 2)


def main():
    L = lines(); LINES.update(L); os.makedirs(RAW, exist_ok=True); os.makedirs(OUT, exist_ok=True)
    if '--rebuild' not in sys.argv:
        todo = [k for k in L if not os.path.exists(os.path.join(RAW, name(k) + '.pcm'))]; print(len(L), 'lines,', len(todo), 'to record', flush=True); done = [0]
        def one(k):
            take(k, *L[k]); done[0] += 1
            if done[0] % 100 == 0: print(done[0], round(spent[0] / 60, 1), 'min', flush=True)
        with ThreadPoolExecutor(10) as ex: list(ex.map(one, todo))
        print('audio', round(spent[0] / 60, 1), 'min, about', round(spent[0] / 60 * .015, 2), 'USD', flush=True)
    have = [k for k in L if os.path.exists(os.path.join(RAW, name(k) + '.pcm'))]
    with ThreadPoolExecutor(8) as ex: sec = dict(zip(have, ex.map(master, have)))
    json.dump({'voice': [VOICE, SEMITONES], 'files': {k: name(k) for k in have if sec[k]}}, open(os.path.join(OUT, 'manifest.json'), 'w'), separators=(',', ':'))
    json.dump(sec, open(os.path.join(RAW, 'seconds.json'), 'w')); print('done', len(have), 'of', len(L), 'silent', [k for k in have if not sec[k]])


if __name__ == '__main__': main()
