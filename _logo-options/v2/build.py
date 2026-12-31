"""NEXT10KM wordmark v2 generator (T-0410). Outputs svg/*.svg and board.html.
Run: python build.py   (fontTools required; fonts from ../fonts, all OFL)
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
TEXT = 'NEXT10KM'
DARK = dict(bg='#111316', ink='#efece4', acc='#ff6a3d')
LIGHT = dict(bg='#f6f4ee', ink='#15171a', acc='#e5501f')
WF = dict(N=1.0, E=0.84, X=1.0, T=0.96, K=1.0, M=1.26, **{'1': 0.5, '0': 0.94})


def f(v):
    return ('%.2f' % v).rstrip('0').rstrip('.')


def zero(kind, w, h):
    if kind == 'rect':
        return f'M0 0H{f(w)}V{f(h)}H0Z'
    if kind == 'oval':
        rx, ry = w / 2, h / 2
        return f'M{f(rx)} 0A{f(rx)} {f(ry)} 0 1 1 {f(rx)} {f(h)}A{f(rx)} {f(ry)} 0 1 1 {f(rx)} 0Z'
    if kind == 'capsule':
        r = min(w, h) / 2
        return (f'M{f(r)} 0H{f(w-r)}A{f(r)} {f(r)} 0 0 1 {f(w)} {f(r)}V{f(h-r)}A{f(r)} {f(r)} 0 0 1 {f(w-r)} {f(h)}'
                f'H{f(r)}A{f(r)} {f(r)} 0 0 1 0 {f(h-r)}V{f(r)}A{f(r)} {f(r)} 0 0 1 {f(r)} 0Z')
    if kind == 'oct':
        c = w * 0.3
        return f'M{f(c)} 0H{f(w-c)}L{f(w)} {f(c)}V{f(h-c)}L{f(w-c)} {f(h)}H{f(c)}L0 {f(h-c)}V{f(c)}Z'


def glyph_d(ch, w, h, v):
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
        return zero(v['zero'], w, h)
    if ch == 'K':
        if v.get('splitk'):  # custom glyph: stem + detached chevron
            return (f'M0 0L0 {f(h)}M{f(w)} 0L{f(w*0.34)} {f(h/2)}L{f(w)} {f(h)}')
        return f'M0 0L0 {f(h)}M{f(w)} 0L0 {f(h*0.6)}M{f(w*0.3)} {f(h*0.37)}L{f(w)} {f(h)}'
    if ch == 'M':
        return f'M0 {f(h)}L0 0L{f(w/2)} {f(h*0.6)}L{f(w)} 0L{f(w)} {f(h)}'


def stroke_logo(v, c, pre, text=TEXT):
    s, W, gap = v['s'], v['W'], v['gap']
    x = 0.0
    out = []
    cap = 'round' if v.get('round') else 'butt'
    join = 'round' if v.get('round') else 'miter'
    for i, ch in enumerate(text):
        Wg = W * WF[ch]
        d = glyph_d(ch, Wg - s, H - s, v)
        col = c['acc'] if (v.get('accent') and ch in '10') else c['ink']
        cid = f'{pre}c{i}'
        out.append(f'<clipPath id="{cid}"><rect x="{f(x)}" y="0" width="{f(Wg)}" height="100"/></clipPath>'
                   f'<g clip-path="url(#{cid})"><path transform="translate({f(x+s/2)} {f(s/2)})" d="{d}" fill="none" '
                   f'stroke="{col}" stroke-width="{f(s)}" stroke-linecap="{cap}" stroke-linejoin="{join}" stroke-miterlimit="12"/></g>')
        x += Wg + gap
    return ''.join(out), x - gap


_fc = {}


def font_logo(v, c, pre, text=TEXT):
    path = os.path.join(FONTS, v['font'])
    if path not in _fc:
        _fc[path] = TTFont(path)
    font = _fc[path]
    gs = font.getGlyphSet()
    cmap = font.getBestCmap()
    bp = BoundsPen(gs)
    gs[cmap[ord('N')]].draw(bp)
    s0 = H / (bp.bounds[3] - bp.bounds[1])
    x = 0.0
    out = []
    for ch in text:
        g = gs[cmap[ord(ch)]]
        b = BoundsPen(gs)
        g.draw(b)
        x0, y0, x1, y1 = b.bounds
        sy = H / (y1 - y0)  # normalise every glyph (digits, overshoot) to exactly cap height
        sp = SVGPathPen(gs, ntos=lambda n: '%.2f' % n)
        g.draw(TransformPen(sp, (s0, 0, 0, -sy, x - x0 * s0, y1 * sy)))
        col = c['acc'] if (v.get('accent') and ch in '10') else c['ink']
        out.append(f'<path fill="{col}" d="{sp.getCommands()}"/>')
        x += (x1 - x0) * s0 + v['gap']
    return ''.join(out), x - v['gap']


def body(v, c, pre, text=TEXT):
    return (stroke_logo if v['kind'] == 'stroke' else font_logo)(v, c, pre, text)


def svg_banner(v, c, name):
    inner, wid = body(v, c, name)
    sc = min(64 / H, 600 / wid)
    tx, ty = (800 - wid * sc) / 2, (200 - H * sc) / 2
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 200" width="800" height="200" role="img" aria-label="NEXT10KM">'
            f'<rect width="800" height="200" fill="{c["bg"]}"/><g transform="translate({f(tx)} {f(ty)}) scale({f(sc)})">{inner}</g></svg>')


def svg_nav(v, c, name):
    inner, wid = body(v, c, name)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {f(wid)} 100" role="img" aria-label="NEXT10KM">{inner}</svg>')


def svg_fav(v, name):
    inner, wid = body(v, DARK, name, 'N10')
    sc = 40 / wid
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="N10">'
            f'<rect width="64" height="64" rx="12" fill="{DARK["bg"]}"/><g transform="translate({f((64-wid*sc)/2)} {f((64-H*sc)/2)}) scale({f(sc)})">{inner}</g></svg>')


V = [
 dict(id='01', slug='hairline-wide', name='HAIRLINE WIDE', kind='stroke', s=7, W=78, gap=24, zero='oval',
      comp='자체 기하 레터링 · 획 7/100 · 익스텐디드 · 자간 넓음 · 각진 끝 · 0 타원', lic='자체 제작(회사 소유 도형 데이터), 외부 폰트 없음', pr='P1 P2 P3 P4 P5'),
 dict(id='02', slug='geo-regular', name='GEO REGULAR', kind='stroke', s=12, W=64, gap=14, zero='oval',
      comp='자체 기하 레터링 · 획 12/100 · 보통 폭 · 자간 보통 · 각진 끝 · 0 타원', lic='자체 제작, 외부 폰트 없음', pr='P1 P2 P3 P4 P5 P7'),
 dict(id='03', slug='bold-compact', name='BOLD COMPACT', kind='stroke', s=17, W=66, gap=8, zero='oct',
      comp='자체 기하 레터링 · 획 17/100 · 타이트 자간 · 각진 끝 · 0 모따기 팔각', lic='자체 제작, 외부 폰트 없음', pr='P1 P2 P3 P5 P7'),
 dict(id='04', slug='round-soft', name='ROUND SOFT', kind='stroke', s=16, W=62, gap=10, zero='oval', round=True,
      comp='자체 기하 레터링 · 획 16/100 · 둥근 끝·둥근 접합 · 0 타원', lic='자체 제작, 외부 폰트 없음', pr='P1 P2 P5 P6 P7'),
 dict(id='05', slug='sharp-accent10', name='SHARP + 10 ACCENT', kind='stroke', s=14, W=64, gap=10, zero='rect', accent=True,
      comp='자체 기하 레터링 · 획 14/100 · 직각 0 · 10만 주황(색 1요소 변형)', lic='자체 제작, 외부 폰트 없음', pr='P1 P2(예외-10색) P3 P5 P6'),
 dict(id='06', slug='split-k', name='SPLIT K', kind='stroke', s=12, W=66, gap=12, zero='oval', splitk=True,
      comp='자체 기하 레터링 · 획 12/100 · 커스텀 글리프 1개: K(줄기+분리된 갈매기)', lic='자체 제작, 외부 폰트 없음', pr='P1 P2 P5 P6'),
 dict(id='07', slug='archivo-black', name='ARCHIVO BLACK', kind='font', font='ArchivoBlack-Regular.ttf', gap=10,
      comp='Archivo Black 아웃라인 변환 · 헤비 · 넓은 자간 수동 조정 · 전 글리프 높이 100 정규화', lic='SIL OFL 1.1 (../fonts/OFL-archivoblack.txt), 상업 이용 가능', pr='P1 P2 P3 P7'),
 dict(id='08', slug='barlow-condensed', name='BARLOW COND.', kind='font', font='BarlowCondensed-ExtraBold.ttf', gap=9,
      comp='Barlow Condensed ExtraBold 아웃라인 변환 · 콘덴스드 · 자간 +수동 · 높이 100 정규화', lic='SIL OFL 1.1 (../fonts/OFL-barlow.txt), 상업 이용 가능', pr='P1 P2 P3 P4 P7'),
]

for v in V:
    n = f"{v['id']}-{v['slug']}"
    for t, c in (('dark', DARK), ('light', LIGHT)):
        open(os.path.join(OUT, f'{n}-{t}.svg'), 'w', encoding='utf-8').write(svg_banner(v, c, f'{n}{t}'))
        open(os.path.join(OUT, f'{n}-nav-{t}.svg'), 'w', encoding='utf-8').write(svg_nav(v, c, f'{n}n{t}'))
    open(os.path.join(OUT, f'{n}-favicon.svg'), 'w', encoding='utf-8').write(svg_fav(v, f'{n}f'))

PR = {
 'P1': '전부 대문자·숫자 포함 동일 높이', 'P2': '단색·단일 굵기(강조 최대 1요소)',
 'P3': '자간은 극단(넓게/타이트) 중 하나로 일관', 'P4': '폭 한 방향 통일(익스텐디드 또는 콘덴스드)',
 'P5': '모서리 규칙 하나(전부 각/전부 둥글게)', 'P6': '장식 없음·커스텀 1개 이내', 'P7': '24px 판독(획≥높이 8%·카운터 유지)'}
cards = []
for v in V:
    n = f"{v['id']}-{v['slug']}"
    pr = ' / '.join(f'{p.split("(")[0]} {PR[p.split("(")[0]]}' for p in v['pr'].split())
    cards.append(f'''<section class="card"><h2><b>{v['id']}</b> {html.escape(v['name'])}</h2>
<p class="m">{html.escape(v['comp'])}</p><p class="m">라이선스: {html.escape(v['lic'])}</p><p class="m">적용 원칙: {html.escape(pr)}</p>
<div class="row"><img class="big" src="svg/{n}-dark.svg"><img class="big" src="svg/{n}-light.svg"></div>
<div class="row nav"><div class="nv d"><img height="24" src="svg/{n}-nav-dark.svg"><span>24px</span></div><div class="nv l"><img height="24" src="svg/{n}-nav-light.svg"><span>24px</span></div>
<div class="nv d"><img width="32" height="32" src="svg/{n}-favicon.svg"><img width="16" height="16" src="svg/{n}-favicon.svg"><span>N10 favicon 32/16</span></div></div></section>''')
doc = f'''<!doctype html><html lang="ko"><meta charset="utf-8"><title>NEXT10KM wordmark v2</title><style>
body{{margin:0;background:#1b1d21;color:#ddd;font:14px/1.5 system-ui,'Malgun Gothic',sans-serif;padding:24px}}
h1{{font-size:20px;margin:0 0 4px}} .sub{{color:#9aa;margin:0 0 18px}}
.grid{{display:grid;grid-template-columns:repeat(2,1fr);gap:18px}}
.card{{background:#25282d;border-radius:8px;padding:14px}} h2{{margin:0 0 4px;font-size:16px}} h2 b{{color:#ff6a3d}}
.m{{margin:0;color:#aab;font-size:12px}} .row{{display:flex;gap:8px;margin-top:8px}} .big{{width:calc(50% - 4px)}}
.nav{{align-items:stretch}} .nv{{flex:1;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:6px;font-size:11px}}
.nv.d{{background:#111316;color:#889}} .nv.l{{background:#f6f4ee;color:#556}} .legend{{color:#aab;font-size:12px;margin:0 0 16px}}
</style><body><h1>NEXT10KM 워드마크 2차 (v2, T-0410, D-0113)</h1>
<p class="sub">대문자 · 전 글자 동일 높이/크기 · 간결·세련. 분석: ANALYSIS.md</p>
<p class="legend">{'<br>'.join(f'{k} {t}' for k,t in PR.items())}</p>
<div class="grid">{''.join(cards)}</div></body></html>'''
open(os.path.join(HERE, 'board.html'), 'w', encoding='utf-8').write(doc)
print('ok', len(V))
