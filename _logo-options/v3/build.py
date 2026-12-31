"""NEXT10KM wordmark v3 generator (T-0412, D-0115). Outputs svg/*.svg and board.html.
Motif: Australian road warning sign (yellow + black, distance plate 'NEXT 10KM'), no kangaroo, no cup design copied.
Run: python site/_logo-options/v3/build.py  (fontTools required; fonts from ../fonts, all OFL)
"""
import os, html
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, '..', 'fonts')
OUT = os.path.join(HERE, 'svg')
os.makedirs(OUT, exist_ok=True)
H = 100.0
YEL = '#ffc72c'
BLK = '#111316'
DARK = dict(bg='#111316', ink='#efece4')
LIGHT = dict(bg='#f6f4ee', ink='#15171a')
BC, AB, SM = 'BarlowCondensed-ExtraBold.ttf', 'ArchivoBlack-Regular.ttf', 'SpaceMono-Bold.ttf'


def f(v):
    return ('%.2f' % v).rstrip('0').rstrip('.')


_fc = {}


def _font(name):
    if name not in _fc:
        _fc[name] = TTFont(os.path.join(FONTS, name))
    return _fc[name]


def frun(fontname, text, gap, space, fill, ox=0.0, oy=0.0, justify=None):
    """Outline text, every glyph normalised to cap height 100. Returns (svg, width)."""
    font = _font(fontname)
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    bp = BoundsPen(gs)
    gs[cmap[ord('N')]].draw(bp)
    s0 = H / (bp.bounds[3] - bp.bounds[1])
    items = []
    for ch in text:
        if ch == ' ':
            items.append(None)
            continue
        b = BoundsPen(gs)
        gs[cmap[ord(ch)]].draw(b)
        items.append((ch, b.bounds))
    if justify is not None:
        tot = sum((b[2] - b[0]) * s0 for it in items if it for b in [it[1]])
        gap = (justify - tot) / (len(items) - 1)
    x = 0.0
    out = []
    for it in items:
        if it is None:
            x += space
            continue
        ch, (x0, y0, x1, y1) = it
        sy = H / (y1 - y0)
        sp = SVGPathPen(gs, ntos=lambda n: '%.2f' % n)
        gs[cmap[ord(ch)]].draw(TransformPen(sp, (s0, 0, 0, -sy, ox + x - x0 * s0, oy + y1 * sy)))
        out.append(f'<path fill="{fill}" d="{sp.getCommands()}"/>')
        x += (x1 - x0) * s0 + gap
    return ''.join(out), x - gap


def width_of(fontname, text, gap, space):
    return frun(fontname, text, gap, space, '#000')[1]


# ---- monoline stroke lettering (own geometry) ----
def glyph_d(ch, w, h):
    if ch == 'N':
        return f'M0 {f(h)}L0 0L{f(w)} {f(h)}L{f(w)} 0'
    if ch == 'E':
        return f'M{f(w)} 0L0 0L0 {f(h)}L{f(w)} {f(h)}M0 {f(h/2)}L{f(w*0.82)} {f(h/2)}'
    if ch == 'X':
        return f'M0 0L{f(w)} {f(h)}M{f(w)} 0L0 {f(h)}'
    if ch == 'T':
        return f'M0 0L{f(w)} 0M{f(w/2)} 0L{f(w/2)} {f(h)}'
    if ch == '1':
        return f'M0 {f(h*0.26)}L{f(w)} 0L{f(w)} {f(h)}'
    if ch == '0':
        rx, ry = w / 2, h / 2
        return f'M{f(rx)} 0A{f(rx)} {f(ry)} 0 1 1 {f(rx)} {f(h)}A{f(rx)} {f(ry)} 0 1 1 {f(rx)} 0Z'
    if ch == 'K':
        return f'M0 0L0 {f(h)}M{f(w)} 0L0 {f(h*0.6)}M{f(w*0.3)} {f(h*0.37)}L{f(w)} {f(h)}'
    if ch == 'M':
        return f'M0 {f(h)}L0 0L{f(w/2)} {f(h*0.6)}L{f(w)} 0L{f(w)} {f(h)}'


WF = dict(N=1.0, E=0.84, X=1.0, T=0.96, K=1.0, M=1.26, **{'1': 0.5, '0': 0.94})


def mono(text, s, W, gap, col, pre, ox=0.0, oy=0.0):
    x = 0.0
    out = []
    for i, ch in enumerate(text):
        Wg = W * WF[ch]
        cid = f'{pre}c{i}'
        out.append(f'<clipPath id="{cid}"><rect x="{f(ox+x)}" y="{f(oy)}" width="{f(Wg)}" height="100"/></clipPath>'
                   f'<g clip-path="url(#{cid})"><path transform="translate({f(ox+x+s/2)} {f(oy+s/2)})" d="{glyph_d(ch, Wg-s, H-s)}" '
                   f'fill="none" stroke="{col}" stroke-width="{f(s)}" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="12"/></g>')
        x += Wg + gap
    return ''.join(out), x - gap


# ---- variants: each returns (inner, w, h) for colour set c ----
def v01(c, pre, text='NEXT 10KM'):
    t, tw = frun(BC, text, 9, 38, BLK, 0, 0)
    px, py = 44, 38
    w, h = tw + 2 * px, 100 + 2 * py
    t, _ = frun(BC, text, 9, 38, BLK, px, py)
    inner = (f'<rect width="{f(w)}" height="{f(h)}" rx="20" fill="{YEL}"/>'
             f'<rect x="11" y="11" width="{f(w-22)}" height="{f(h-22)}" rx="12" fill="none" stroke="{BLK}" stroke-width="4"/>' + t)
    return inner, w, h


def v02(c, pre, text='NEXT10KM'):
    d = 124
    t, tw = frun(AB, text, 10, 0, c['ink'], d + 36, (d - 100) / 2)
    dm = (f'<path d="M{d/2} 0L{d} {d/2}L{d/2} {d}L0 {d/2}Z" fill="{YEL}"/>'
          f'<path d="M{d/2} 22L{d-22} {d/2}L{d/2} {d-22}L22 {d/2}Z" fill="none" stroke="{BLK}" stroke-width="6" stroke-linejoin="miter"/>')
    return dm + t, d + 36 + tw, d


def v03(c, pre, text='NEXT 10KM'):
    n, nw = frun(BC, 'NEXT', 9, 0, c['ink'], 0, 14)
    sp = 40
    k, kw = frun(BC, '10KM', 9, 0, BLK, nw + sp, 14)
    bx = nw + sp - 16
    inner = n + f'<rect x="{f(bx)}" width="{f(kw+32)}" height="128" fill="{YEL}"/>' + k
    return inner, nw + sp + kw + 16, 128


def v04(c, pre, text='NEXT10KM'):
    t, tw = frun(AB, text, 10, 0, BLK, 0, 0)
    px, py, m = 48, 30, 36
    w, h = tw + 2 * px, 100 + 2 * py
    t, _ = frun(AB, text, 10, 0, BLK, px, py)
    tot_w, tot_h = w + 2 * m, h + 2 * m
    inner = (f'<g transform="translate({f(m)} {f(m)}) rotate(-3 {f(w/2)} {f(h/2)})">'
             f'<rect x="7" y="7" width="{f(w)}" height="{f(h)}" rx="{f(h/2)}" fill="none" stroke="{c["ink"]}" stroke-width="3"/>'
             f'<rect width="{f(w)}" height="{f(h)}" rx="{f(h/2)}" fill="{YEL}"/>{t}</g>')
    return inner, tot_w, tot_h


def v05(c, pre, text='NEXT10KM'):
    a, aw = mono('NEXT', 5, 64, 22, c['ink'], pre + 'a')
    dsp = 60
    b, bw = mono('10KM', 5, 64, 22, c['ink'], pre + 'b', ox=aw + dsp)
    cx = aw + dsp / 2
    dm = f'<path d="M{f(cx)} 36L{f(cx+14)} 50L{f(cx)} 64L{f(cx-14)} 50Z" fill="{YEL}"/>'
    return a + dm + b, aw + dsp + bw, 100


def v06(c, pre, text='NEXT 10KM'):
    t, tw = frun(AB, text, 10, 40, YEL, 0, 0)
    px, py = 52, 44
    w, h = tw + 2 * px, 100 + 2 * py
    t, _ = frun(AB, text, 10, 40, YEL, px, py)
    inner = (f'<rect width="{f(w)}" height="{f(h)}" rx="26" fill="{BLK}"/>'
             f'<rect x="7" y="7" width="{f(w-14)}" height="{f(h-14)}" rx="20" fill="none" stroke="{YEL}" stroke-width="6"/>'
             f'<rect x="19" y="19" width="{f(w-38)}" height="{f(h-38)}" rx="12" fill="none" stroke="{YEL}" stroke-width="1.5" opacity=".55"/>' + t)
    return inner, w, h


def v07(c, pre, text='NEXT10KM'):
    tw = 300
    a, _ = frun(BC, 'NEXT', 0, 0, c['ink'], 0, 0, justify=tw)
    b, _ = frun(BC, '10KM', 0, 0, c['ink'], 0, 100 + 44, justify=tw)
    bar = f'<rect y="{100+16}" width="{tw}" height="12" fill="{YEL}"/>'
    return a + bar + b, tw, 244


def v08(c, pre, text='NEXT 10KM'):
    t, tw = frun(SM, text, 12, 44, c['ink'], 0, 0)
    n = int(tw // 36) + 3
    stripes = ''.join(f'<path d="M{k*36-18} 22L{k*36} 22L{k*36+18} 0L{k*36} 0Z" fill="{YEL}"/>' for k in range(0, n))
    cid = pre + 'hz'
    band = (f'<clipPath id="{cid}"><rect y="130" width="{f(tw)}" height="22"/></clipPath>'
            f'<g clip-path="url(#{cid})"><rect y="130" width="{f(tw)}" height="22" fill="{c["ink"]}"/><g transform="translate(0 130)">{stripes}</g></g>')
    return t + band, tw, 152


# fav: (kind) all use N10 so the tiny mark reads
def fav(i):
    if i in ('01', '04'):
        bg, fg, fnt = YEL, BLK, (BC if i == '01' else AB)
        t, w = frun(fnt, 'N10', 8 if i == '01' else 6, 0, fg)
        return bg, t, w, None
    if i == '06':
        t, w = frun(AB, 'N10', 6, 0, YEL)
        return BLK, t, w, YEL
    if i == '02':
        t, w = frun(AB, 'N10', 6, 0, BLK)
        return YEL, t, w, None
    if i == '03':
        n, nw = frun(BC, 'N', 0, 0, '#efece4')
        k, kw = frun(BC, '10', 8, 0, BLK, nw + 14)
        return BLK, n + f'<rect x="{f(nw+3)}" y="-14" width="{f(kw+22)}" height="128" fill="{YEL}"/>' + k, nw + 14 + kw, None
    if i == '05':
        a, aw = mono('N10', 8, 64, 16, '#efece4', 'fv5')
        return BLK, a + f'<rect x="0" y="116" width="{f(aw)}" height="8" fill="{YEL}"/>', aw, None
    if i == '07':
        t, w = frun(BC, 'N10', 8, 0, '#efece4')
        return BLK, t + f'<rect y="112" width="{f(w)}" height="10" fill="{YEL}"/>', w, None
    t, w = frun(SM, 'N10', 8, 0, '#efece4')
    return BLK, t + f'<rect y="112" width="{f(w)}" height="14" fill="{YEL}"/>', w, None


V = [
    ('01', 'plate-barlow', 'ROAD PLATE', v01, '노란 표지판 플레이트 + 안쪽 검정 테두리, 검정 Barlow Condensed ExtraBold "NEXT 10KM"(띄어쓰기). 다크/라이트 동일 플레이트', 'SIL OFL 1.1 (../fonts/OFL-barlow.txt)'),
    ('02', 'diamond-archivo', 'DIAMOND + WORD', v02, '경고 마름모 아이콘(노랑+검정 내곽선) + Archivo Black "NEXT10KM"(붙임). 모티프는 도형만', 'SIL OFL 1.1 (../fonts/OFL-archivoblack.txt)'),
    ('03', 'highlight-bar', 'HIGHLIGHT BAR', v03, '"NEXT"는 잉크색, "10KM"만 노랑 형광펜 바 위 검정 글자(띄어쓰기). Barlow Condensed', 'SIL OFL 1.1 (../fonts/OFL-barlow.txt)'),
    ('04', 'sticker', 'STICKER', v04, '노랑 캡슐 스티커를 -3도 기울이고 어긋난 외곽선 한 줄. Archivo Black(붙임)', 'SIL OFL 1.1 (../fonts/OFL-archivoblack.txt)'),
    ('05', 'monoline-diamond', 'MONOLINE', v05, '자체 기하 모노라인(획 5) + 사이에 노랑 마름모 구분점. 각진 끝, 0 타원. 외부 폰트 없음', '자체 제작, 외부 폰트 없음'),
    ('06', 'reflective', 'REFLECTIVE BORDER', v06, '검정 패널 + 노랑 이중 리플렉티브 테두리 + 노랑 Archivo Black "NEXT 10KM". 다크/라이트 동일 패널', 'SIL OFL 1.1 (../fonts/OFL-archivoblack.txt)'),
    ('07', 'woven-label', 'WOVEN LABEL', v07, '스트리트웨어 직조 라벨: NEXT / 10KM 두 줄, 양끝 정렬 같은 폭·같은 글자 크기, 사이 노랑 바. Barlow Condensed', 'SIL OFL 1.1 (../fonts/OFL-barlow.txt)'),
    ('08', 'hazard-mono', 'HAZARD UNDERLINE', v08, 'Space Mono Bold "NEXT 10KM" + 노랑/잉크 대각 해저드 밑줄 바', 'SIL OFL 1.1 (../fonts/OFL-spacemono.txt)'),
]


def banner(inner, w, h, c):
    sc = min(600 / w, 120 / h)
    tx, ty = (800 - w * sc) / 2, (200 - h * sc) / 2
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 200" width="800" height="200" role="img" aria-label="NEXT10KM">'
            f'<rect width="800" height="200" fill="{c["bg"]}"/><g transform="translate({f(tx)} {f(ty)}) scale({f(sc)})">{inner}</g></svg>')


def nav(inner, w, h):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(w)} {f(h)}" role="img" aria-label="NEXT10KM">{inner}</svg>'


def favsvg(i):
    bg, t, w, stroke = fav(i)
    sc = 40 / w
    th = 100 * sc
    st = f' stroke="{stroke}" stroke-width="3"' if stroke else ''
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="N10">'
            f'<rect x="{1.5 if stroke else 0}" y="{1.5 if stroke else 0}" width="{61 if stroke else 64}" height="{61 if stroke else 64}" rx="12" fill="{bg}"{st}/>'
            f'<g transform="translate({f((64-w*sc)/2)} {f((64-th)/2)}) scale({f(sc)})">{t}</g></svg>')


cards = []
for i, slug, name, fn, comp, lic in V:
    n = f'{i}-{slug}'
    for t, c in (('dark', DARK), ('light', LIGHT)):
        inner, w, h = fn(c, f'{n}{t}')
        open(os.path.join(OUT, f'{n}-{t}.svg'), 'w', encoding='utf-8').write(banner(inner, w, h, c))
        inner, w, h = fn(c, f'{n}n{t}')
        open(os.path.join(OUT, f'{n}-nav-{t}.svg'), 'w', encoding='utf-8').write(nav(inner, w, h))
    open(os.path.join(OUT, f'{n}-favicon.svg'), 'w', encoding='utf-8').write(favsvg(i))
    cards.append(f'''<section class="card"><h2><b>{i}</b> {html.escape(name)}</h2>
<p class="m">{html.escape(comp)}</p><p class="m">라이선스: {html.escape(lic)}</p>
<div class="row"><img class="big" src="svg/{n}-dark.svg"><img class="big" src="svg/{n}-light.svg"></div>
<div class="row nav"><div class="nv d"><img height="24" src="svg/{n}-nav-dark.svg"><span>24px</span></div><div class="nv l"><img height="24" src="svg/{n}-nav-light.svg"><span>24px</span></div>
<div class="nv d"><img width="32" height="32" src="svg/{n}-favicon.svg"><img width="16" height="16" src="svg/{n}-favicon.svg"><span>N10 favicon 32/16</span></div></div></section>''')

doc = f'''<!doctype html><html lang="ko"><meta charset="utf-8"><title>NEXT10KM wordmark v3</title><style>
body{{margin:0;background:#1b1d21;color:#ddd;font:14px/1.5 system-ui,'Malgun Gothic',sans-serif;padding:24px}}
h1{{font-size:20px;margin:0 0 4px}} .sub{{color:#9aa;margin:0 0 18px;font-size:13px}}
.grid{{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}}
.card{{background:#25282d;border-radius:8px;padding:14px}} h2{{margin:0 0 4px;font-size:16px}} h2 b{{color:#ffc72c}}
.m{{margin:0;color:#aab;font-size:12px}} .row{{display:flex;gap:8px;margin-top:8px}} .big{{width:calc(50% - 4px)}}
.nav{{align-items:stretch}} .nv{{flex:1;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:6px;font-size:11px}}
.nv.d{{background:#111316;color:#889}} .nv.l{{background:#f6f4ee;color:#556}}
</style><body><h1>NEXT10KM 워드마크 3차 (v3, T-0412, D-0115)</h1>
<p class="sub">대표 원문: "NEXT 10KM은 호주에서 산 컵에 그려진 캥거루 안내표지판에 써있던 글이다. 요즘 스타일에 맞게 해줘. 힙한 느낌으로."<br>모티프: 호주 도로 경고 표지(노랑+검정, 거리 판) 양식만 재해석. 캥거루·컵 디자인 복제 없음. 대문자, 글자 크기 동일. 노랑 {YEL} / 검정 {BLK}.</p>
<div class="grid">{''.join(cards)}</div></body></html>'''
open(os.path.join(HERE, 'board.html'), 'w', encoding='utf-8').write(doc)
print('ok', len(V))
