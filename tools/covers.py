#!/usr/bin/env python3
"""Draws one square cover per game (img/covers/gNN.webp): a flat sticker-style scene, no text, no HUD.
Run: python3 tools/covers.py   (needs playwright + Pillow)."""
import base64, io, os, sys
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parent.parent
LION = {}
def lion_uri(p):
    if p not in LION:
        LION[p] = "data:image/webp;base64," + base64.b64encode((ROOT/f"hub/img/lion/{p}.webp").read_bytes()).decode()
    return LION[p]
def L(pose, x, y, h, rot=0, flip=False):
    w = h*474/600; sx = -1 if flip else 1
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({sx} 1)"><ellipse cx="0" cy="{h/2-4}" rx="{w*.38}" ry="{h*.05}" fill="#000" opacity=".16"/>'
            f'<image href="{lion_uri(pose)}" x="{-w/2}" y="{-h/2}" width="{w}" height="{h}"/></g>')
def sky(c1="#8fd8ff", c2="#e8f8ff"):
    return (f'<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs>'
            f'<rect width="400" height="400" fill="url(#s)"/>')
def cloud(x, y, k=1):
    return f'<g transform="translate({x} {y}) scale({k})" fill="#fff"><ellipse cx="0" cy="0" rx="46" ry="20"/><circle cx="-16" cy="-14" r="18"/><circle cx="14" cy="-20" r="23"/></g>'
def rect(x, y, w, h, fill, rx=10, stroke="#2a2f7a", sw=5, extra=""):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}" {extra}/>'
def circ(x, y, r, fill, stroke="#2a2f7a", sw=5):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>'
def star(x, y, r, fill="#ffd23c"):
    import math
    pts = " ".join(f"{x+(r if i%2==0 else r*.45)*math.sin(i*math.pi/5):.1f},{y-(r if i%2==0 else r*.45)*math.cos(i*math.pi/5):.1f}" for i in range(10))
    return f'<polygon points="{pts}" fill="{fill}" stroke="#2a2f7a" stroke-width="4" stroke-linejoin="round"/>'
def txt(x, y, s, size=40, fill="#2a2f7a", anchor="middle"):
    return f'<text x="{x}" y="{y}" font-family="Nunito,Arial Rounded MT Bold,Arial,sans-serif" font-weight="900" font-size="{size}" fill="{fill}" text-anchor="{anchor}">{s}</text>'
def grass(y=300, c="#7ccf4a", c2="#5cb338"):
    return f'<path d="M0 {y} Q100 {y-26} 200 {y-8} T400 {y-14} V400 H0Z" fill="{c}"/><path d="M0 {y+50} Q120 {y+30} 240 {y+46} T400 {y+36} V400 H0Z" fill="{c2}"/>'
def burst(c="#fff", o=.35):
    import math
    rays = "".join(f'<polygon points="200,200 {200+400*math.cos(a):.0f},{200+400*math.sin(a):.0f} {200+400*math.cos(a+.15):.0f},{200+400*math.sin(a+.15):.0f}" />' for a in [i*math.pi/6 for i in range(12)])
    return f'<g fill="{c}" opacity="{o}">{rays}</g>'
def tile(x, y, ch, fill="#fff", w=64, rot=0, fs=44, col="#2a2f7a"):
    return (f'<g transform="translate({x} {y}) rotate({rot})">{rect(-w/2, -w/2, w, w, fill, 14)}'
            f'{txt(0, fs*.36, ch, fs, col)}</g>')

S = {}
# g01 Chũi nghe lời — mole pops out of a hole holding a card
S["g01"] = (sky("#a8e6ff","#e6fbff")+grass(230,"#8ad24f","#6bbd3a")+
 '<ellipse cx="200" cy="318" rx="120" ry="42" fill="#5a3a22" stroke="#2a2f7a" stroke-width="5"/><ellipse cx="200" cy="312" rx="96" ry="30" fill="#2b1a10"/>'
 '<g><path d="M130 312 C130 210 270 210 270 312Z" fill="#9a6a45" stroke="#2a2f7a" stroke-width="5"/><ellipse cx="200" cy="262" rx="38" ry="30" fill="#d9a77a"/>'
 +circ(172,230,9,"#fff",sw=4)+circ(228,230,9,"#fff",sw=4)+'<circle cx="174" cy="232" r="4" fill="#2a2f7a"/><circle cx="230" cy="232" r="4" fill="#2a2f7a"/>'
 '<ellipse cx="200" cy="248" rx="16" ry="12" fill="#ff7b8a" stroke="#2a2f7a" stroke-width="4"/><path d="M186 276q14 12 28 0" fill="none" stroke="#2a2f7a" stroke-width="5" stroke-linecap="round"/></g>'
 +'<g transform="rotate(-10 290 200)">'+rect(255,140,82,96,"#fff",14)+circ(296,176,20,"#ffc531")+'<path d="M296 160v32" stroke="#2a2f7a" stroke-width="4"/></g>'
 +'<g transform="rotate(30 90 250)">'+rect(60,150,34,110,"#c98a4f",8)+rect(40,120,74,50,"#ff5a3c",14)+'</g>'
 +star(70,70,20)+star(338,64,14)+cloud(100,60,.8))
# g02 Sư tử qua suối — lily pads
S["g02"] = (sky("#8fd8ff","#d7f3ff")+'<path d="M0 150 Q100 120 200 140 T400 130 V400H0Z" fill="#46b4e6"/><path d="M0 200 Q100 185 200 195 T400 190 V400H0Z" fill="#2f9ad4"/>'
 +'<g fill="none" stroke="#fff" stroke-width="5" opacity=".6" stroke-linecap="round"><path d="M30 210q20-10 40 0t40 0"/><path d="M280 260q20-10 40 0t40 0"/><path d="M40 330q20-10 40 0t40 0"/></g>'
 +"".join(f'<g transform="translate({x} {y}) rotate({r})"><ellipse rx="52" ry="30" fill="#5fd35f" stroke="#2a2f7a" stroke-width="5"/><path d="M0 0 L52 -8" stroke="#2a2f7a" stroke-width="4"/><ellipse cx="-10" cy="-8" rx="14" ry="6" fill="#9be89b"/></g>' for x,y,r in [(90,330,-4),(200,255,3),(310,185,-3)])
 +'<g><circle cx="318" cy="168" r="1"/></g>'+L("cheer",196,170,190,-6)+cloud(80,60,.9)+cloud(320,80,.7)+star(350,300,16))
# g03 Tàu chữ — train with letter wagons
def wagon(x, ch, col):
    return (f'<g transform="translate({x} 232)">{rect(-44,-44,88,70,col,14)}{txt(0,6,ch,46,"#fff")}{circ(-22,32,15,"#2a2f7a",sw=0)}{circ(22,32,15,"#2a2f7a",sw=0)}<circle cx="-22" cy="32" r="5" fill="#ffd23c"/><circle cx="22" cy="32" r="5" fill="#ffd23c"/></g>')
S["g03"] = (sky("#8fd8ff","#e6fbff")+cloud(90,70,.9)+cloud(320,60,.8)+grass(260)+'<rect x="0" y="268" width="400" height="10" fill="#8a6a4a"/><rect x="0" y="262" width="400" height="6" fill="#bbb"/>'
 +wagon(70,"c","#ff6b6b")+wagon(168,"a","#ffb020")+wagon(266,"t","#2fb7a8")
 +'<g transform="translate(350 228)">'+rect(-34,-52,70,74,"#2a63d8",14)+rect(-6,-80,34,34,"#2a63d8",8)+'<rect x="-26" y="-98" width="14" height="30" fill="#2a2f7a"/><circle cx="-19" cy="-106" r="12" fill="#fff" opacity=".8"/>'+circ(-14,32,15,"#2a2f7a",sw=0)+circ(18,32,15,"#2a2f7a",sw=0)+'</g>'
 +L("wave",130,112,140,-4)+star(230,90,16))
# g04 Đi chợ nhớ đồ — basket and goods
S["g04"] = (f'<rect width="400" height="400" fill="#ffd66b"/>'+burst("#fff3b8",.5)+
 rect(40,60,200,150,"#a8672d",16)+rect(52,72,176,126,"#c98a4f",10,sw=3)
 +circ(100,116,26,"#ff5a3c")+'<ellipse cx="170" cy="118" rx="28" ry="22" fill="#fff"/><circle cx="170" cy="118" r="8" fill="#ffd23c"/>'
 +rect(75,150,44,38,"#3b7fe0",8,sw=4)+circ(168,168,20,"#ffd23c",sw=4)
 +'<path d="M70 250 h210 l-24 100 h-162z" fill="#e58b2c" stroke="#2a2f7a" stroke-width="6" stroke-linejoin="round"/><path d="M95 250 q105 -90 185 0" fill="none" stroke="#2a2f7a" stroke-width="8" stroke-linecap="round"/>'
 +'<g stroke="#a85f12" stroke-width="5" opacity=".6"><path d="M100 275l14 62M140 275l8 62M180 275v62M220 275l-8 62M260 275l-14 62"/></g>'
 +circ(120,238,22,"#ff5a3c",sw=4)+'<ellipse cx="190" cy="236" rx="26" ry="20" fill="#9be25c" stroke="#2a2f7a" stroke-width="4"/>'
 +L("happy",322,250,190,6)+star(330,60,18))
# g05 Xếp câu — word tiles in a row with an arrow order
S["g05"] = (sky("#ffe3a8","#fff6dc")+burst("#fff",.5)+
 tile(90,150,"It's",'#fff',w=96,rot=-6,fs=34)+tile(200,128,"a",'#ffd23c',w=84,rot=3,fs=46)+tile(310,152,"cake",'#7de0c8',w=104,rot=-3,fs=32)
 +'<path d="M70 232 C130 270 270 270 330 232" fill="none" stroke="#2a2f7a" stroke-width="7" stroke-dasharray="4 14" stroke-linecap="round"/><polygon points="338,222 316,222 330,244" fill="#2a2f7a"/>'
 +L("think",200,320,170,0)+star(60,60,16)+star(340,60,20))
# g06 Đúng hay sai — conveyor + bins
S["g06"] = (f'<rect width="400" height="400" fill="#cfe3ff"/>'+
 rect(30,130,340,50,"#555b73",12)+'<g fill="#3b4058">'+"".join(f'<circle cx="{x}" cy="155" r="9"/>' for x in range(60,360,45))+'</g>'
 +'<g transform="rotate(-6 200 100)">'+rect(150,38,100,86,"#fff",14)+'<polygon points="200,52 224,80 200,108 176,80" fill="#ff6bb0" stroke="#2a2f7a" stroke-width="4"/></g>'
 +rect(40,230,140,120,"#37c15d",16)+circ(110,290,36,"#fff",sw=0)+'<path d="M92 290l14 14 26-30" fill="none" stroke="#37c15d" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'
 +rect(220,230,140,120,"#ee4a3c",16)+circ(290,290,36,"#fff",sw=0)+'<path d="M272 272l36 36M308 272l-36 36" stroke="#ee4a3c" stroke-width="12" stroke-linecap="round"/>'
 +L("cheer",200,255,120,0))
# g07 Đâu rồi nhỉ — box with ball in / on / under
S["g07"] = (sky("#ffe08a","#fff4cf")+'<rect y="300" width="400" height="100" fill="#d9a35f"/>'
 +'<g transform="translate(200 250)"><path d="M-90 -50 L0 -86 L90 -50 L90 50 L0 86 L-90 50Z" fill="#e0a24c" stroke="#2a2f7a" stroke-width="6" stroke-linejoin="round"/><path d="M-90 -50 L0 -14 L90 -50 M0 -14 V86" fill="none" stroke="#2a2f7a" stroke-width="5"/><path d="M-90 -50 L0 -14 V86 L-90 50Z" fill="#c9852f" opacity=".5"/></g>'
 +circ(200,150,34,"#ff5a3c")+'<path d="M178 138q22 -10 44 0M172 160q28 12 56 0" fill="none" stroke="#fff" stroke-width="5"/>'
 +'<path d="M296 60 q30 20 0 60" fill="none" stroke="#2a2f7a" stroke-width="6" stroke-dasharray="3 12" stroke-linecap="round"/><polygon points="288,124 306,114 304,134" fill="#2a2f7a"/>'
 +L("wow",72,255,200,-4)+star(330,80,18)+txt(330,270,"?",84,"#ff5a3c"))
# g08 Bắn bong bóng — bubble cluster + aim
cols=["#ff6b6b","#ffd23c","#5fd35f","#4aa8ff","#b07bff"]
bubbles="".join(f'<circle cx="{70+c*52+(r%2)*26}" cy="{70+r*46}" r="26" fill="{cols[(r*2+c*3)%5]}" stroke="#2a2f7a" stroke-width="4"/><ellipse cx="{62+c*52+(r%2)*26}" cy="{60+r*46}" rx="7" ry="4" fill="#fff" opacity=".7" transform="rotate(-30 {62+c*52+(r%2)*26} {60+r*46})"/>' for r in range(3) for c in range(6) if not (r==2 and c==5))
S["g08"] = (sky("#8fd8ff","#e6fbff")+bubbles+'<path d="M200 330 L120 160" stroke="#2a2f7a" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>'
 +circ(200,330,30,"#ffd23c")+'<g>'+circ(200,340,46,"#2a63d8")+'</g>'+L("happy",200,350,150,0)+cloud(60,260,.8)+cloud(340,250,.8))
# g09 Chém hình — flying cards with slash
S["g09"] = (f'<rect width="400" height="400" fill="#3d2a7a"/>'+'<g fill="#fff" opacity=".12"><circle cx="60" cy="60" r="3"/><circle cx="340" cy="90" r="4"/><circle cx="300" cy="330" r="3"/><circle cx="90" cy="320" r="4"/></g>'
 +'<g transform="rotate(-14 120 160)">'+rect(70,100,100,120,"#fff",14)+circ(120,160,28,"#ff6b6b",sw=4)+'</g>'
 +'<g transform="rotate(16 290 200)">'+rect(240,140,100,120,"#fff",14)+'<polygon points="290,164 318,208 262,208" fill="#3ec4a1" stroke="#2a2f7a" stroke-width="4"/></g>'
 +'<path d="M30 340 Q200 190 380 60" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M30 340 Q200 190 380 60" fill="none" stroke="#ffd23c" stroke-width="5" stroke-linecap="round"/>'
 +circ(200,330,28,"#222",sw=4)+'<path d="M200 302v-14" stroke="#ffd23c" stroke-width="6"/>'+star(210,300,0)+L("run" if False else "cheer",330,300,150,8)+star(70,300,16)+star(350,150,12))
# g10 Đoán chữ — wordle tiles
rows=[("#37c15d","#ffc531","#d4d9e6","#d4d9e6"),("#37c15d","#37c15d","#ffc531","#d4d9e6")]
w10=""
for r,row in enumerate([("#d4d9e6","#ffc531","#d4d9e6","#d4d9e6"),("#37c15d","#d4d9e6","#ffc531","#d4d9e6"),("#37c15d","#37c15d","#37c15d","#37c15d")]):
    for c,f in enumerate(row):
        w10+=f'<g transform="translate({85+c*76} {90+r*76})">{rect(-30,-30,60,60,f,12)}{txt(0,14,"duck"[c].upper() if r==2 else "",38,"#fff")}</g>'
S["g10"] = (f'<rect width="400" height="400" fill="#7a5bd6"/>'+burst("#9b82ee",.5)+w10+L("think",320,335,140,6)+star(60,345,14)+star(345,60,16))
# g11 Lật thẻ — memory cards
def card(x,y,face,rot=0,back=False):
    inner = (f'<rect x="-44" y="-52" width="88" height="104" rx="14" fill="#ff8a2a" stroke="#2a2f7a" stroke-width="5"/><circle r="22" fill="#ffb867"/><text y="12" text-anchor="middle" font-size="34" font-weight="900" fill="#fff" font-family="Arial">?</text>' if back else f'<rect x="-44" y="-52" width="88" height="104" rx="14" fill="#fff" stroke="#2a2f7a" stroke-width="5"/>{face}')
    return f'<g transform="translate({x} {y}) rotate({rot})">{inner}</g>'
S["g11"] = (f'<rect width="400" height="400" fill="#7ad7a2"/>'+burst("#a6ecc4",.5)
 +card(100,120,circ(0,0,26,"#ffd23c"),-6)+card(210,100,txt(0,12,"egg",32),4)+card(300,150,"",8,True)
 +card(110,262,"",3,True)+card(215,250,circ(0,0,26,"#ffd23c"),-3)+card(310,290,txt(0,12,"egg",32),5)
 +L("happy",50,330,110,-6)+star(350,50,16))
# g12 Bay qua cổng — balloon lion between pipes
S["g12"] = (sky("#8fd8ff","#e8f8ff")+cloud(80,70,.9)+cloud(300,110,.7)
 +'<g>'+rect(250,-10,70,120,"#37c15d",10)+rect(240,100,90,30,"#4fe07a",8)+rect(250,230,70,200,"#37c15d",10)+rect(240,205,90,30,"#4fe07a",8)+'</g>'
 +circ(100,100,34,"#ff5a5a")+'<path d="M100 134 q-4 40 20 70" fill="none" stroke="#2a2f7a" stroke-width="4"/><ellipse cx="90" cy="88" rx="9" ry="14" fill="#fff" opacity=".55" transform="rotate(30 90 88)"/>'
 +L("wow",150,255,180,10)+'<path d="M190 230 q50 -20 100 -2" fill="none" stroke="#2a2f7a" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>'+star(210,170,0)+star(280,170,16))
# g13 Sân khấu
S["g13"] = (f'<rect width="400" height="400" fill="#3a1f6e"/>'
 +'<polygon points="150,0 250,0 360,400 40,400" fill="#ffe9a8" opacity=".25"/>'
 +'<path d="M0 0h110c-40 90-40 210 0 400H0Z" fill="#d6283c" stroke="#2a2f7a" stroke-width="5"/><path d="M400 0H290c40 90 40 210 0 400h110Z" fill="#d6283c" stroke="#2a2f7a" stroke-width="5"/>'
 +'<rect y="330" width="400" height="70" fill="#8a4a1f"/><rect y="330" width="400" height="10" fill="#b46a2e"/>'
 +star(200,60,26)+star(120,100,12)+star(285,96,14)
 +L("cheer",200,225,230,0)+'<g transform="translate(88 330)">'+rect(-26,-48,52,48,"#8fa0c7",10)+circ(0,-62,18,"#8fa0c7")+'</g>'
 +'<g transform="translate(312 330)">'+'<ellipse cy="-26" rx="26" ry="32" fill="#3ec46d" stroke="#2a2f7a" stroke-width="5"/><circle cx="-8" cy="-34" r="5" fill="#fff"/><circle cx="10" cy="-34" r="5" fill="#fff"/><path d="M-4 -20 l14 4 -14 6z" fill="#ffb020" stroke="#2a2f7a" stroke-width="3"/></g>')
# g14 Đua xe — perspective road + kart
S["g14"] = (sky("#7fd1ff","#d9f1ff")+'<rect y="150" width="400" height="250" fill="#7ccf4a"/><polygon points="170,150 230,150 400,400 0,400" fill="#4a4f66"/>'
 +'<g fill="#fff"><polygon points="196,160 204,160 208,200 192,200"/><polygon points="190,215 210,215 217,270 183,270"/><polygon points="180,290 220,290 234,370 166,370"/></g>'
 +'<g fill="#ff4d4d"><polygon points="170,150 176,150 40,400 0,400"/></g><g fill="#fff"><polygon points="224,150 230,150 400,400 360,400"/></g>'
 +'<g transform="translate(300 128)">'+rect(-44,-34,88,64,"#fff",8)+rect(-32,-24,64,24,"#ffd23c",6,sw=3)+txt(0,-5,"GO",20)+'<rect x="-40" y="30" width="8" height="30" fill="#2a2f7a"/><rect x="32" y="30" width="8" height="30" fill="#2a2f7a"/></g>'
 +'<g transform="translate(200 320)">'+rect(-62,-36,124,60,"#ff5a3c",18)+rect(-42,-52,84,30,"#d9402a",12)+circ(-60,24,20,"#2a2f7a",sw=0)+circ(60,24,20,"#2a2f7a",sw=0)+'</g>'
 +L("cheer",200,268,110,0)+cloud(70,60,.9))
# g15 Thuyền ngữ pháp — boat + buoy gates
S["g15"] = (sky("#8fd8ff","#e0f6ff")+'<rect y="140" width="400" height="260" fill="#35aee6"/><path d="M0 200q50-14 100 0t100 0 100 0 100 0" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/><path d="M0 290q50-14 100 0t100 0 100 0 100 0" fill="none" stroke="#fff" stroke-width="5" opacity=".6"/>'
 +"".join(f'<g transform="translate({x} 195)"><path d="M-6 -46h12v46h-12z" fill="#fff" stroke="#2a2f7a" stroke-width="4"/>{circ(0,6,16,c)}<path d="M-30 -30 q30 -26 60 0" fill="none" stroke="{c}" stroke-width="6"/></g>' for x,c in [(70,"#ffb020"),(200,"#37c15d"),(330,"#ff5a5a")])
 +'<g transform="translate(200 300)"><path d="M-84 0h168l-26 54h-116z" fill="#ff7a2a" stroke="#2a2f7a" stroke-width="6" stroke-linejoin="round"/><path d="M-84 0h168" stroke="#fff" stroke-width="8"/></g>'
 +L("happy",200,260,150,0)+cloud(300,70,.8)+star(60,90,14))
# g16 Rắn săn chữ — snake body winding with letters
S["g16"] = (f'<rect width="400" height="400" fill="#9be25c"/>'+'<g fill="#8ad24f">'+"".join(f'<rect x="{x*80}" y="{y*80}" width="80" height="80"/>' for x in range(5) for y in range(5) if (x+y)%2==0)+'</g>'
 +'<path d="M70 320 H300 Q340 320 340 280 Q340 240 300 240 H110 Q70 240 70 200 Q70 160 110 160 H290" fill="none" stroke="#2a2f7a" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/>'
 +'<path d="M70 320 H300 Q340 320 340 280 Q340 240 300 240 H110 Q70 240 70 200 Q70 160 110 160 H290" fill="none" stroke="#ff9a3c" stroke-width="54" stroke-linecap="round" stroke-linejoin="round"/>'
 +'<path d="M70 320 H300 Q340 320 340 280 Q340 240 300 240 H110 Q70 240 70 200 Q70 160 110 160 H290" fill="none" stroke="#ffd592" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>'
 +tile(58,70,"a",w=62,rot=-8)+tile(140,62,"t",w=62,rot=6)+tile(345,92,"c",w=62,rot=8)+L("happy",300,150,112,0)+star(220,100,14))
# g18 Mê cung ăn chấm
S["g18"] = (f'<rect width="400" height="400" fill="#7a5bd6"/>'
 +'<g fill="none" stroke="#2a2f7a" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"><path d="M40 40H360V150H260M40 150H160V250H360M40 250V360H250M360 330V360"/></g>'
 +'<g fill="none" stroke="#4a3aa6" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M40 40H360V150H260M40 150H160V250H360M40 250V360H250M360 330V360"/></g>'
 +"".join(circ(x,y,6,"#ffe9a8",sw=0) for x,y in [(100,95),(190,95),(280,95),(330,200),(260,200),(200,200),(100,200),(100,300),(170,300),(250,300),(330,300)])
 +L("wow",70,200,120,0)+'<g transform="translate(300 330)"><path d="M-26 22v-34a26 26 0 0 1 52 0v34l-13-10-13 10-13-10z" fill="#22c1c8" stroke="#2a2f7a" stroke-width="4"/><circle cx="-9" cy="-10" r="7" fill="#fff"/><circle cx="9" cy="-10" r="7" fill="#fff"/></g>'
 +'<g transform="translate(330 205)">'+rect(-24,-30,48,56,"#fff",10)+circ(0,-2,13,"#ffd23c",sw=3)+'</g>')
# g19 Bắn gà vũ trụ
def chick(x,y,face):
    return f'<g transform="translate({x} {y})">{rect(-40,-48,80,96,"#fff",16)}{face}<path d="M-30 -48 q30 -30 60 0" fill="#ffd23c" stroke="#2a2f7a" stroke-width="4"/></g>'
S["g19"] = (f'<rect width="400" height="400" fill="#1b1f5e"/><g fill="#fff">'+"".join(f'<circle cx="{x}" cy="{y}" r="{r}"/>' for x,y,r in [(40,50,2),(120,30,3),(240,60,2),(340,40,3),(370,140,2),(30,170,3),(300,110,2),(70,260,2),(350,270,3)])+'</g>'
 +circ(330,70,28,"#ffe9a8",sw=0)+chick(90,130,circ(0,0,22,"#ffd23c",sw=4))+chick(200,110,'<polygon points="0,-22 20,14 -20,14" fill="#3ec4a1" stroke="#2a2f7a" stroke-width="4"/>')+chick(310,140,circ(0,0,22,"#ff6b6b",sw=4))
 +'<path d="M200 300 V190" stroke="#fff" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/>'
 +'<g transform="translate(200 335)"><path d="M-22 40 V-10 Q0 -60 22 -10 V40Z" fill="#fff" stroke="#2a2f7a" stroke-width="5"/><circle cy="0" r="9" fill="#4aa8ff" stroke="#2a2f7a" stroke-width="3"/><path d="M-22 40 L-42 62 V20Z M22 40 L42 62 V20Z" fill="#ff5a5a" stroke="#2a2f7a" stroke-width="4"/><path d="M-10 46 Q0 84 10 46Z" fill="#ffb020"/></g>'
 +L("cheer",330,310,110,8))
# g20 Nhảy mây xếp câu
S["g20"] = (sky("#8fd8ff","#e6fbff")+cloud(90,320,1.5)+cloud(300,235,1.4)+cloud(130,150,1.3)+cloud(300,70,1.1)
 +'<path d="M120 290 Q190 180 250 215" fill="none" stroke="#2a2f7a" stroke-width="6" stroke-dasharray="3 14" stroke-linecap="round"/>'
 +L("cheer",110,230,170,-8)+star(210,90,16)+star(52,100,12)+star(360,160,14))
# g21 Sút phạt đền
S["g21"] = (f'<rect width="400" height="400" fill="#58c458"/><g fill="#4ab04a">'+"".join(f'<rect x="{x*100}" y="0" width="50" height="400"/>' for x in range(4))+'</g>'
 +'<rect x="40" y="60" width="320" height="170" fill="#fff" opacity=".35" stroke="#fff" stroke-width="10" rx="6"/><g stroke="#fff" stroke-width="2" opacity=".7">'+"".join(f'<path d="M{40+i*27} 60V230"/>' for i in range(1,12))+"".join(f'<path d="M40 {60+i*28}H360"/>' for i in range(1,6))+'</g>'
 +'<g transform="translate(200 175)"><ellipse cy="14" rx="40" ry="48" fill="#2a2f7a"/><ellipse cy="26" rx="26" ry="34" fill="#fff"/><circle cy="-34" r="26" fill="#2a2f7a"/><circle cx="-9" cy="-38" r="7" fill="#fff"/><circle cx="9" cy="-38" r="7" fill="#fff"/><path d="M-6 -26 l12 0 -6 10z" fill="#ffb020"/><path d="M-40 10 L-76 -16 M40 10 L76 -16" stroke="#2a2f7a" stroke-width="12" stroke-linecap="round"/></g>'
 +'<g transform="translate(300 320)"><circle r="30" fill="#fff" stroke="#2a2f7a" stroke-width="5"/><polygon points="0,-12 12,-4 8,10 -8,10 -12,-4" fill="#2a2f7a"/></g>'
 +L("happy",120,310,160,0)+'<path d="M160 300 Q220 290 270 320" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 12" stroke-linecap="round"/>')

HTML = '<!doctype html><meta charset="utf-8"><style>body{margin:0;background:#fff}svg{display:block}</style>'
def main():
    from playwright.sync_api import sync_playwright
    out = ROOT/"img/covers"; out.mkdir(parents=True, exist_ok=True)
    only = sys.argv[1:] or sorted(S)
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path="/usr/bin/google-chrome", headless=True, args=["--no-sandbox"])
        pg = b.new_page(viewport={"width": 400, "height": 400}, device_scale_factor=1.5)
        for g in only:
            pg.set_content(HTML + f'<svg width="400" height="400" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">{S[g]}</svg>')
            pg.wait_for_timeout(150)
            png = pg.screenshot(clip={"x": 0, "y": 0, "width": 400, "height": 400})
            Image.open(io.BytesIO(png)).convert("RGB").save(out/f"{g}.webp", quality=88)
        b.close()
    print("covers:", len(only))
if __name__ == "__main__":
    main()
