#!/usr/bin/env python3
"""play.html: every game and Rino's rig in ONE page, for a frame with an opaque origin (sandbox="allow-scripts").
In such a frame Chrome keeps nothing between two plays except the page itself, so with separate files every play downloads about
50 files (1 MB) again. This page is downloaded once for all the games; after that a play only asks whether it changed.
Usage: python3 tools/play_page.py OUT_DIR g01 g02 ...   (OUT_DIR = the hub/games folder of the copy). Open play.html#g05."""
import base64, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
HUB = ROOT / "hub"


def text(p): return (HUB / p).read_text(encoding="utf-8")
def b64(p): return base64.b64encode((HUB / p).read_bytes()).decode()
def js(s):
    """A classic inline script; the two texts that would end or bend it must not be in the source."""
    assert "</script" not in s.lower() and "<!--" not in s, "text that breaks an inline script"
    return f"<script>{s}</script>\n"


def game(gid):
    s = text(f"games/{gid}.html")
    css = "".join(re.findall(r"<style>(.*?)</style>", s.split("</head>")[0], re.S))
    code = re.findall(r"<script>(.*?)</script>", s, re.S)
    assert len(code) == 1, gid
    return js(f"PLAY({json.dumps(gid)},{json.dumps(css)},{'true' if 'world.js' in s else 'false'},function(){{{code[0]}\n}})")


def page(ids):
    lion = lambda e: f"GAME_IMG[{json.dumps(e)}]='data:image/webp;base64,{b64(f'img/lion/{e}.webp')}';"
    rig = {p.name: b64(f"shared/rino/img/{p.name}") for p in sorted((HUB / "shared/rino/img").glob("*.webp"))}
    css = text("shared/lion.css").replace("url(grain.png)", f"url(data:image/png;base64,{b64('shared/grain.png')})")
    man = json.dumps(json.loads((ROOT / "voice/rino/manifest.json").read_text(encoding="utf-8")), separators=(",", ":"))
    head = """
var GAME_ID=(location.hash.match(/g\\d\\d/)||[''])[0],GAME_PATH='/hub/games/'+GAME_ID+'.html',GAME_IMG={},GAME_FILES={},GAME_RIG_OK,GAME_RIG=new Promise(function(ok){GAME_RIG_OK=ok});
/* the files carried by this page are answered from it; everything else goes to the network */
(function(){var net=window.fetch;window.fetch=function(u,o){var p=String(u&&u.url||u).split('?')[0].split('/').slice(-2).join('/'),f=GAME_FILES[p];return f?Promise.resolve(f()):net.call(window,u,o)}})();
/* a page kept by the browser runs before its frame has been laid out: a game measures the screen as it starts, so it waits for one */
function PLAY(id,css,world,run){if(id!==GAME_ID)return;if(!innerWidth||!innerHeight){setTimeout(PLAY,16,id,css,world,run);return}document.getElementById('wait').remove();if(world){STYLE(WORLD_CSS);WORLD()}if(css)STYLE(css);run()}
function STYLE(t){var s=document.createElement('style');s.textContent=t;document.head.appendChild(s)}
"""
    out = ['<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover,user-scalable=no"><title>Trò chơi</title>'
           f"<style>{css}</style></head><body><canvas id=\"fx\"></canvas>"
           # shown while a first download is still coming in; PLAY takes it away
           "<style>#wait{position:fixed;inset:0;display:grid;place-content:center;justify-items:center;gap:18px;font-weight:900;font-size:clamp(20px,4vmin,30px);color:#2a2f7a}"
           "#wait i{display:flex;gap:12px}#wait b{width:16px;height:16px;border-radius:50%;background:#ff8a2b;animation:wt .9s ease-in-out infinite alternate}#wait b:nth-child(2){animation-delay:.2s}#wait b:nth-child(3){animation-delay:.4s}"
           "@keyframes wt{to{transform:translateY(-14px)}}</style><div id=\"wait\">Đang mở trò chơi…<i><b></b><b></b><b></b></i></div>\n",
           js(head), js(f"GAME_FILES['rino/manifest.json']=function(){{return new Response({json.dumps(man)})}};"),
           js(lion("wave") + lion("idle"))]
    out += [js(text(f"shared/{n}.js")) for n in ("voice", "sentences", "engine", "lion")]
    out.append(js(f"var WORLD_CSS={json.dumps(text('shared/world.css'))};function WORLD(){{{text('shared/world.js')}\n}}"))
    out += [game(g) for g in ids]
    # what the child waits for least comes last: the game above is already running while this part arrives
    out += [js(text("shared/rino/rino.js")), js(text("shared/rino/life.js")),
            js(f"GAME_FILES['rino/rino.json']=function(){{return new Response({json.dumps(json.dumps(json.loads(text('shared/rino/rino.json')), separators=(',', ':')))})}};"
               f"(function(P){{Object.keys(P).forEach(function(n){{GAME_FILES['img/'+n]=function(){{return new Response(Uint8Array.from(atob(P[n]),function(c){{return c.charCodeAt(0)}}),{{headers:{{'Content-Type':'image/webp'}}}})}}}})}})({json.dumps(rig)});"
               "GAME_RIG_OK(new URL('../shared/rino/rino.json',location.href).href);"),
            js(lion("cheer") + lion("think")), "</body></html>\n"]
    return "".join(out)


if __name__ == "__main__":
    out = Path(sys.argv[1]) / "play.html"
    out.write_text(page(sys.argv[2:]), encoding="utf-8")
    print(f"{out.name}: {out.stat().st_size // 1024} KB, {len(sys.argv) - 2} games")
