#!/usr/bin/env python3
"""Gives the kit's Rino hips and ankles: the body picture (and its glow) becomes a mesh on Body + leg_a/b + foot_a/b. Safe to run again.
The feet hang from `Rino`, not from `Body`, so the body can dip, sway and breathe while the feet stay on the ground.
The glow behind the head becomes a mesh on the mane's own bones, so it turns with the mane and never shows beside it."""
import json, os
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../hub/shared/rino/rino.json'); d = json.load(open(P))
NEW = ('leg_a', 'leg_b', 'foot_a', 'foot_b')
d['objects'] = [o for o in d['objects'] if o['name'] not in NEW]; by = {o['name']: o for o in d['objects']}
imgs = [by[n]['id'] for n in ('body', 'glow_body', 'glow_head')]; d['meshes'] = [m for m in d['meshes'] if m['image'] not in imgs]
R, B = by['Rino'], by['Body']; RX, RY = R['x'], R['y']; BX, BY = RX + B['x'], RY + B['y']
OX, OY = BX + by['body']['x'] - 152, BY + by['body']['y'] - 198.5          # the body picture's corner in the file's space
MID = OX + 158; J = {'leg_a': (OX + 108, OY + 268), 'leg_b': (OX + 208, OY + 268), 'foot_a': (OX + 108, OY + 330), 'foot_b': (OX + 208, OY + 330)}
at = len(d['objects'])
for n in NEW:
    p = R['id'] if n[0] == 'l' else 'x:leg_' + n[-1]; q = (RX, RY) if n[0] == 'l' else J['leg_' + n[-1]]
    d['objects'].append({'id': 'x:' + n, 'type': 'bone', 'name': n, 'parent': p, 'x': J[n][0] - q[0], 'y': J[n][1] - q[1], 'rotation': 0.0, 'scaleX': 1, 'scaleY': 1, 'opacity': 1, 'length': 60})
ss = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(max(0, min(1, (x - a) / (b - a))))
def weights(x, y):
    leg = ss(OY + 200, OY + 304, y); foot = ss(OY + 314, OY + 338, y); w = 42 - 32 * ss(OY + 250, OY + 282, y); b = ss(MID - w, MID + w, x)
    return [[k, round(v, 4)] for k, v in ((B['id'], 1 - leg), ('x:leg_a', leg * (1 - b) * (1 - foot)), ('x:leg_b', leg * b * (1 - foot)), ('x:foot_a', leg * (1 - b) * foot), ('x:foot_b', leg * b * foot)) if v > 1e-4]
bind = {B['id']: [1, 0, 0, 1, BX, BY], **{'x:' + n: [1, 0, 0, 1, *J[n]] for n in NEW}}
for name, w, h in (('body', 304, 397), ('glow_body', 335, 423)):
    x0, y0 = BX + by[name]['x'] - w / 2, BY + by[name]['y'] - h / 2
    X = sorted({0, 1, *[i / 14 for i in range(15)], *[(MID + k - x0) / w for k in (-12, 0, 12)]}); Y = sorted({0, .25, .5, *[.52 + i * .48 / 18 for i in range(19)]}); Y[-1] = 1
    V, U, I = [], [], []
    for v in Y:
        for u in X: V.append([round(x0 + u * w, 3), round(y0 + v * h, 3)]); U.append([round(u, 5), round(v, 5)])
    n = len(X)
    for r in range(len(Y) - 1):
        for c in range(n - 1): a = r * n + c; I += [a, a + 1, a + n, a + 1, a + n + 1, a + n]
    d['meshes'].append({'image': by[name]['id'], 'vertices': V, 'uvs': U, 'indices': I, 'weights': [weights(*p) for p in V], 'bind': bind})
from PIL import Image
mane = next(m for m in d['meshes'] if m['image'] == by['mane']['id'])
def like_mane(x, y):
    near = sorted(((vx - x) ** 2 + (vy - y) ** 2, k) for k, (vx, vy) in enumerate(mane['vertices']))[:4]; w = {}; all_ = sum(1 / (q + 60) for q, _ in near)
    for q, k in near:
        for b, v in mane['weights'][k]: w[b] = w.get(b, 0) + v / (q + 60) / all_
    return [[b, round(v, 4)] for b, v in w.items() if v > 1e-4]
H, g = by['Head'], by['glow_head']; w, h = Image.open(os.path.join(os.path.dirname(P), 'img/glow_head.webp')).size
x0, y0 = RX + H['x'] + g['x'] - w / 2, RY + H['y'] + g['y'] - h / 2; N = 12
V = [[round(x0 + w * c / N, 3), round(y0 + h * r / N, 3)] for r in range(N + 1) for c in range(N + 1)]; U = [[round(c / N, 5), round(r / N, 5)] for r in range(N + 1) for c in range(N + 1)]; I = []
for r in range(N):
    for c in range(N): a = r * (N + 1) + c; I += [a, a + 1, a + N + 1, a + 1, a + N + 2, a + N + 1]
d['meshes'].append({'image': g['id'], 'vertices': V, 'uvs': U, 'indices': I, 'weights': [like_mane(*p) for p in V], 'bind': mane['bind']})
json.dump(d, open(P, 'w'), separators=(',', ':')); print('objects', len(d['objects']), 'meshes', len(d['meshes']))
