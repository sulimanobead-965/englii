"""englii Reel: 'sensitive' — The wrong group chat. 1080x1920, 30fps, ~24s.
Usage: python3 reel.py frames t1 t2 ...   (PNG stills)   |  python3 reel.py render
"""
import math, os, subprocess, sys
import cairocffi as cairo

W, H, FPS = 1080, 1920, 30
DUR = 24.0
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out'); os.makedirs(OUT, exist_ok=True)

def rgb(h):
    h = h.lstrip('#'); return tuple(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4))

TEAL, SKY, VIOLET, INDIGO = rgb('4fe0d6'), rgb('5fb8f0'), rgb('8b5cf6'), rgb('5b4be0')
MAGENTA, PINK, CORAL, YELLOW = rgb('d946ef'), rgb('f472b6'), rgb('fb7185'), rgb('fbbf24')
INK, MUTED, SOFT, WHITE = rgb('261e58'), rgb('6e6a8c'), rgb('f7f5ff'), (1, 1, 1)
RED, GREEN, BEZEL = rgb('ef4444'), rgb('34d399'), rgb('1e1b3a')
WORD_GRAD = [INDIGO, VIOLET, MAGENTA, PINK, CORAL]

WORD, IPA, POS = 'sensitive', '/ˈsensətɪv/', 'adjective'
DEF = 'Private or secret, and likely to cause problems if other people see it.'
EX = 'Never send sensitive documents by email without a password.'

# ---------- easing ----------
def clamp(x, a=0., b=1.): return max(a, min(b, x))
def prog(t, a, b): return clamp((t - a) / (b - a)) if b > a else float(t >= a)
def ease(x): return 1 - (1 - x) ** 3
def ease_io(x): return 3 * x * x - 2 * x * x * x
def back(x, s=1.7):
    x -= 1; return x * x * ((s + 1) * x + s) + 1
def lerp(a, b, k): return a + (b - a) * k

# ---------- drawing helpers ----------
def rrect(c, x, y, w, h, r):
    r = min(r, w / 2, h / 2)
    c.new_sub_path()
    c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    c.close_path()

def lin(x0, y0, x1, y1, stops, alpha=1):
    g = cairo.LinearGradient(x0, y0, x1, y1)
    for i, col in enumerate(stops):
        g.add_color_stop_rgba(i / (len(stops) - 1), *col, alpha)
    return g

def font(c, fam, size):
    c.select_font_face(fam); c.set_font_size(size)

def tw(c, s): return c.text_extents(s)[4]

def text(c, s, x, y, fam, size, col, a=1, anchor='l'):
    font(c, fam, size)
    if anchor == 'c': x -= tw(c, s) / 2
    elif anchor == 'r': x -= tw(c, s)
    c.move_to(x, y); c.set_source_rgba(*col, a); c.show_text(s)

def gtext(c, s, x, y, fam, size, stops, a=1, anchor='l'):
    font(c, fam, size)
    w = tw(c, s)
    if anchor == 'c': x -= w / 2
    c.move_to(x, y); c.text_path(s)
    c.set_source(lin(x, 0, x + w, 0, stops, a)); c.fill()

def wrap(c, s, fam, size, width):
    font(c, fam, size); out, line = [], ''
    for w in s.split():
        t = (line + ' ' + w).strip()
        if tw(c, t) <= width: line = t
        else: out.append(line); line = w
    out.append(line); return out

def shadow(c, x, y, w, h, r, a=0.10, spread=22):
    for i in range(6, 0, -1):
        k = i / 6
        rrect(c, x - spread * k * .5, y + 10 + spread * k * .4, w + spread * k, h + spread * k * .6, r + spread * k)
        c.set_source_rgba(*INDIGO, a * (1 - k) * 0.45); c.fill()

def sparkle(c, cx, cy, r, col, a=1):
    k = r * 0.28
    pts = [(cx, cy - r), (cx + k, cy - k), (cx + r, cy), (cx + k, cy + k), (cx, cy + r), (cx - k, cy + k), (cx - r, cy), (cx - k, cy - k)]
    c.move_to(*pts[0]); [c.line_to(*p) for p in pts[1:]]; c.close_path()
    c.set_source_rgba(*col, a); c.fill()

# ---------- background ----------
def make_bg():
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(s)
    c.set_source_rgb(1, 1, 1); c.paint()
    for cx, cy, r, col, a in [(980, 260, 520, TEAL, .22), (80, 1500, 560, PINK, .18), (900, 1800, 420, VIOLET, .14)]:
        g = cairo.RadialGradient(cx, cy, 0, cx, cy, r)
        g.add_color_stop_rgba(0, *col, a); g.add_color_stop_rgba(1, *col, 0)
        c.set_source(g); c.paint()
    return s
BG = make_bg()

LOGO = None
def logo():
    global LOGO
    if LOGO is None:
        p = os.path.join(HERE, 'icon.png')
        LOGO = cairo.ImageSurface.create_from_png(p)
    return LOGO

# ---------- the character (emoji-style face) ----------
def face(c, cx, cy, r, mood, t, a=1):
    c.save(); c.translate(cx, cy)
    if mood == 'shock':
        c.translate(math.sin(t * 60) * 5, 0)
    c.push_group()
    g = cairo.RadialGradient(-r * .3, -r * .4, r * .1, 0, 0, r * 1.1)
    g.add_color_stop_rgb(0, *rgb('ffe082')); g.add_color_stop_rgb(1, *rgb('fbbf24'))
    c.arc(0, 0, r, 0, 2 * math.pi); c.set_source(g); c.fill()
    c.set_source_rgb(*INK); c.set_line_width(r * .08); c.set_line_cap(cairo.LINE_CAP_ROUND)
    blink = ((t + 1.5) % 3.1) < 0.12
    if mood in ('happy', 'type'):
        for ex in (-1, 1):
            if blink: c.move_to(ex * r * .35 - r * .1, -r * .15); c.line_to(ex * r * .35 + r * .1, -r * .15); c.stroke()
            else: c.arc(ex * r * .35, -r * .15, r * .1, 0, 2 * math.pi); c.fill()
        if mood == 'happy':
            c.arc(0, r * .05, r * .45, .2 * math.pi, .8 * math.pi); c.stroke()
        else:
            c.move_to(-r * .2, r * .38); c.line_to(r * .2, r * .38); c.stroke()
    elif mood == 'shock':
        for ex in (-1, 1):
            c.arc(ex * r * .35, -r * .12, r * .17, 0, 2 * math.pi); c.set_source_rgb(1, 1, 1); c.fill_preserve()
            c.set_source_rgb(*INK); c.set_line_width(r * .05); c.stroke()
            c.arc(ex * r * .35, -r * .12, r * .07, 0, 2 * math.pi); c.fill()
            c.set_line_width(r * .07)
            c.arc(ex * r * .35, -r * .38, r * .16, math.pi * 1.15, math.pi * 1.85); c.stroke()
        c.save(); c.translate(0, r * .45); c.scale(1, 1.3); c.arc(0, 0, r * .16, 0, 2 * math.pi); c.restore(); c.fill()
        c.move_to(r * .78, -r * .55); c.curve_to(r * .95, -r * .25, r * .62, -r * .2, r * .7, -r * .45); c.close_path()
        c.set_source_rgb(*SKY); c.fill()
    elif mood == 'relief':
        for ex in (-1, 1):
            c.arc(ex * r * .35, -r * .1, r * .12, math.pi * 1.1, math.pi * 1.9); c.stroke()
        c.arc(0, r * .05, r * .42, .2 * math.pi, .8 * math.pi); c.stroke()
        c.move_to(r * .8, -r * .5); c.curve_to(r * .97, -r * .2, r * .64, -r * .15, r * .72, -r * .42); c.close_path()
        c.set_source_rgb(*SKY); c.fill()
    for ex in (-1, 1):
        if mood in ('happy', 'relief'):
            c.arc(ex * r * .55, r * .25, r * .13, 0, 2 * math.pi); c.set_source_rgba(*CORAL, .35); c.fill()
    c.pop_group_to_source(); c.paint_with_alpha(a)
    c.restore()

# ---------- chat content ----------
PX, PY, PW, PH = 230, 470, 620, 1200          # phone frame
SX, SY, SW = PX + 26, PY + 26, PW - 52           # screen

def bubble(c, x, y, w, lines, me, col, fg, scale=1, a=1, name=None, size=30):
    lh = size * 1.32; h = lh * len(lines) + 40 + (36 if name else 0)
    c.save()
    ax = x + w if me else x
    c.translate(ax, y + h); c.scale(scale, scale); c.translate(-ax, -(y + h))
    c.push_group()
    rrect(c, x, y, w, h, 30)
    if isinstance(col, list): c.set_source(lin(x, 0, x + w, 0, col))
    else: c.set_source_rgb(*col)
    c.fill()
    yy = y + 20
    if name:
        text(c, name[0], x + 24, yy + 26, 'Inter Bold', 24, name[1]); yy += 36
    for ln in lines:
        text(c, ln, x + 24, yy + size, 'Inter SemiBold', size, fg); yy += lh
    c.pop_group_to_source(); c.paint_with_alpha(a)
    c.restore()
    return h

def chat(c, t, deleted, dim=0.0):
    # phone body
    shadow(c, PX, PY, PW, PH, 70, a=.25, spread=40)
    rrect(c, PX, PY, PW, PH, 70); c.set_source_rgb(*BEZEL); c.fill()
    rrect(c, SX, SY, SW, PH - 52, 50); c.set_source_rgb(*SOFT); c.fill()
    c.save(); rrect(c, SX, SY, SW, PH - 52, 50); c.clip()
    scroll = sum(d * ease(prog(t, t0 - .25, t0 + .1)) for t0, d in ((7.1, 60), (7.9, 150)))
    c.save(); c.rectangle(SX, SY + 150, SW, PH - 52 - 270); c.clip(); c.translate(0, -scroll)
    messages(c, t, deleted)
    c.restore()
    # header
    c.rectangle(SX, SY, SW, 150); c.set_source_rgb(1, 1, 1); c.fill()
    rrect(c, PX + PW / 2 - 70, SY + 14, 140, 34, 17); c.set_source_rgb(*BEZEL); c.fill()
    for i, col in enumerate([PINK, SKY, VIOLET]):
        c.arc(SX + 60 + i * 34, SY + 100, 26, 0, 2 * math.pi); c.set_source_rgb(1, 1, 1); c.fill()
        c.arc(SX + 60 + i * 34, SY + 100, 22, 0, 2 * math.pi); c.set_source_rgb(*col); c.fill()
    text(c, 'Family', SX + 170, SY + 98, 'Inter ExtraBold', 32, INK)
    text(c, '12 members', SX + 170, SY + 128, 'Inter SemiBold', 22, MUTED)
    c.arc(SX + SW - 46, SY + 100, 10, 0, 2 * math.pi); c.set_source_rgb(*GREEN); c.fill()
    # input bar
    c.rectangle(SX, SY + PH - 52 - 120, SW, 120); c.set_source_rgb(1, 1, 1); c.fill()
    rrect(c, SX + 24, SY + PH - 52 - 96, SW - 130, 70, 35); c.set_source_rgb(*SOFT); c.fill()
    if 3.2 < t < 4.0 or 4.3 < t < 4.8:
        for i in range(3):
            yy = SY + PH - 52 - 61 + math.sin(t * 12 + i) * 5
            c.arc(SX + 70 + i * 26, yy, 7, 0, 2 * math.pi); c.set_source_rgb(*MUTED); c.fill()
    else:
        text(c, 'Message', SX + 56, SY + PH - 52 - 50, 'Inter SemiBold', 26, MUTED)
    c.arc(SX + SW - 60, SY + PH - 52 - 61, 34, 0, 2 * math.pi); c.set_source(lin(SX + SW - 94, 0, SX + SW - 26, 0, [SKY, TEAL])); c.fill()
    c.set_source_rgb(1, 1, 1); c.move_to(SX + SW - 72, SY + PH - 52 - 75); c.line_to(SX + SW - 44, SY + PH - 52 - 61); c.line_to(SX + SW - 72, SY + PH - 52 - 47); c.close_path(); c.fill()
    # red alert flash
    fl = prog(t, 5.3, 5.5) * (1 - prog(t, 5.7, 6.4))
    if fl > 0 and not deleted:
        c.rectangle(SX, SY, SW, PH); c.set_source_rgba(*RED, .18 * fl); c.fill()
    if dim:
        c.rectangle(SX, SY, SW, PH); c.set_source_rgba(1, 1, 1, dim); c.fill()
    c.restore()

def messages(c, t, deleted):
    y = SY + 190
    def pop(t0):
        k = prog(t, t0, t0 + .35); return (back(k) if k < 1 else 1), clamp(k * 3)
    s, a = pop(1.2)
    if a: bubble(c, SX + 24, y, 380, ['Dinner at 8 tonight!'], False, WHITE, INK, s, a, name=('Mom', CORAL))
    y += 150
    # passport card (outgoing)
    s, a = pop(4.0)
    if a:
        if deleted:
            k = ease(prog(t, deleted, deleted + .4))
            bubble(c, SX + SW - 24 - 400, y, 400, ['This message was deleted'], True, rgb('e9e6f5'), MUTED, 1, k, size=26)
            if k < 1:
                c.save(); c.translate(SX + SW - 24, y + 240); c.scale(1 - k, 1 - k); c.translate(-(SX + SW - 24), -(y + 240))
                passport(c, SX + SW - 24 - 330, y, 330, 240, 1 - k)
                c.restore()
        else:
            c.save(); c.translate(SX + SW - 24, y + 240); c.scale(s, s); c.translate(-(SX + SW - 24), -(y + 240))
            passport(c, SX + SW - 24 - 330, y, 330, 240, a)
            c.restore()
    y += 270
    s, a = pop(4.8)
    if a:
        if deleted:
            k = ease(prog(t, deleted + .25, deleted + .65))
            if k < 1: bubble(c, SX + SW - 24 - 430, y, 430, ['My password:', 'Sami#2026!'], True, [VIOLET, MAGENTA], WHITE, 1 - k, 1 - k)
            bubble(c, SX + SW - 24 - 400, y, 400, ['This message was deleted'], True, rgb('e9e6f5'), MUTED, 1, k, size=26)
        else:
            bubble(c, SX + SW - 24 - 430, y, 430, ['My password:', 'Sami#2026!'], True, [VIOLET, MAGENTA], WHITE, s, a)
    y += 175
    # reactions
    for i, (t0, who, col, msg) in enumerate([(6.3, 'Uncle', SKY, 'Is this your passport??'),
                                               (7.1, 'Mom', CORAL, 'Delete it NOW!'),
                                               (7.9, 'Sis', VIOLET, 'Everyone can see it!')]):
        s, a = pop(t0)
        if a:
            h = bubble(c, SX + 24, y, 440, [msg], False, WHITE, INK, s, a, name=(who, col))
        y += 150

def passport(c, x, y, w, h, a):
    c.push_group()
    rrect(c, x, y, w, h, 28); c.set_source(lin(x, y, x + w, y + h, [VIOLET, MAGENTA])); c.fill()
    rrect(c, x + 16, y + 16, w - 32, h - 76, 18); c.set_source_rgb(*rgb('1e3a8a')); c.fill()
    text(c, 'PASSPORT', x + w / 2, y + 66, 'Inter ExtraBold', 30, YELLOW, anchor='c')
    c.arc(x + w / 2, y + 112, 22, 0, 2 * math.pi); c.set_source_rgb(*YELLOW); c.set_line_width(4); c.stroke()
    text(c, 'passport.jpg', x + 22, y + h - 24, 'Inter SemiBold', 26, WHITE)
    c.pop_group_to_source(); c.paint_with_alpha(a)

# ---------- captions ----------
def caption(c, lines, t0, t1, t, y=230, size=62, grad_word=None):
    k_in = ease(prog(t, t0, t0 + .45)); k_out = prog(t, t1 - .3, t1)
    a = k_in * (1 - k_out)
    if a <= 0: return
    dy = (1 - k_in) * 40
    for i, ln in enumerate(lines):
        yy = y + i * size * 1.18 + dy
        font(c, 'Inter ExtraBold', size)
        if grad_word and grad_word in ln:
            pre, post = ln.split(grad_word, 1)
            total = tw(c, ln); x = W / 2 - total / 2
            text(c, pre, x, yy, 'Inter ExtraBold', size, INK, a); x += tw(c, pre)
            gtext(c, grad_word, x, yy, 'Inter ExtraBold', size, WORD_GRAD, a); font(c, 'Inter ExtraBold', size); x += tw(c, grad_word)
            text(c, post, x, yy, 'Inter ExtraBold', size, INK, a)
        else:
            text(c, ln, W / 2, yy, 'Inter ExtraBold', size, INK, a, anchor='c')

# ---------- meaning card ----------
def meaning(c, t, k):
    if k <= 0: return
    y0 = lerp(H + 50, 560, ease(k))
    x, w, h = 70, W - 140, 860
    shadow(c, x, y0, w, h, 60, a=.3, spread=40)
    rrect(c, x, y0, w, h, 60); c.set_source_rgb(1, 1, 1); c.fill()
    rrect(c, x, y0, w, 16, 8); c.set_source(lin(x, 0, x + w, 0, [TEAL, SKY, VIOLET, MAGENTA, PINK, CORAL])); c.fill()
    rrect(c, x + 60, y0 + 70, 290, 56, 28); c.set_source(lin(x + 60, 0, x + 350, 0, [VIOLET, MAGENTA])); c.fill()
    text(c, 'WORD OF THE DAY', x + 205, y0 + 108, 'Inter Bold', 26, WHITE, anchor='c')
    ks = back(prog(t, 10.6, 11.1)) if t < 11.1 else 1
    c.save(); c.translate(x + 60, y0 + 300); c.scale(max(ks, .01), max(ks, .01))
    gtext(c, WORD, 0, 0, 'Inter ExtraBold', 170, WORD_GRAD, clamp(prog(t, 10.6, 10.8)))
    c.restore()
    a = prog(t, 11.3, 11.7)
    text(c, IPA, x + 64, y0 + 390, 'DejaVu Sans', 40, VIOLET, a)
    font(c, 'DejaVu Sans', 40); px = x + 64 + tw(c, IPA) + 24
    rrect(c, px, y0 + 352, 190, 54, 27); c.set_source(lin(px, 0, px + 190, 0, [TEAL, SKY], a)); c.fill()
    text(c, POS, px + 95, y0 + 389, 'Inter SemiBold', 28, WHITE, a, anchor='c')
    # definition typed word by word
    lines = wrap(c, DEF, 'Inter Bold', 52, w - 130)
    words_total = sum(len(l.split()) for l in lines)
    shown = int(words_total * prog(t, 12.0, 14.2))
    yy = y0 + 500; n = 0
    for ln in lines:
        ws = ln.split(); part = ' '.join(ws[:max(0, shown - n)]); n += len(ws)
        if part: text(c, part, x + 64, yy, 'Inter Bold', 52, INK)
        yy += 70
    for sx, sy, r, col, t0 in [(x + w - 90, y0 + 210, 34, YELLOW, 10.9), (x + w - 160, y0 + 140, 18, CORAL, 11.1), (x + w - 70, y0 + 320, 14, SKY, 11.3)]:
        kk = back(prog(t, t0, t0 + .4)) if t < t0 + .4 else 1
        if t >= t0: sparkle(c, sx, sy, r * kk * (1 + .1 * math.sin(t * 5)), col)

# ---------- end card ----------
def endcard(c, t):
    k = prog(t, 21.0, 21.6)
    if k <= 0: return
    c.set_source_surface(BG); c.paint_with_alpha(ease(k))
    ks = max(.01, back(prog(t, 21.2, 21.8)) if t < 21.8 else 1)
    L = logo(); s = 380 / L.get_width()
    c.save(); c.translate(W / 2, 640); c.scale(s * ks, s * ks); c.translate(-L.get_width() / 2, -L.get_height() / 2)
    c.set_source_surface(L, 0, 0); c.paint(); c.restore()
    a = ease(prog(t, 21.7, 22.2))
    text(c, 'Your turn!', W / 2, 1000, 'Inter ExtraBold', 84, INK, a, anchor='c')
    font(c, 'Inter ExtraBold', 60)
    s1, s2, s3 = 'Use ', '\u201csensitive\u201d', ' in a'
    tot = tw(c, s1 + s2 + s3); x = W / 2 - tot / 2; yy = 1110
    text(c, s1, x, yy, 'Inter ExtraBold', 60, INK, a); x += tw(c, s1)
    gtext(c, s2, x, yy, 'Inter ExtraBold', 60, WORD_GRAD, a); font(c, 'Inter ExtraBold', 60); x += tw(c, s2)
    text(c, s3, x, yy, 'Inter ExtraBold', 60, INK, a)
    text(c, 'sentence in the comments', W / 2, 1185, 'Inter ExtraBold', 60, INK, a, anchor='c')
    b = math.sin(t * 6) * 10
    c.set_source_rgba(*MAGENTA, a); c.set_line_width(12); c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND)
    c.move_to(W / 2, 1270 + b); c.line_to(W / 2, 1360 + b); c.stroke()
    c.move_to(W / 2 - 40, 1320 + b); c.line_to(W / 2, 1362 + b); c.line_to(W / 2 + 40, 1320 + b); c.stroke()
    for sx, sy, r, col in [(260, 470, 36, YELLOW), (820, 520, 22, CORAL), (300, 820, 16, SKY), (800, 800, 28, PINK)]:
        sparkle(c, sx, sy, r * ks * (1 + .12 * math.sin(t * 4 + sx)), col, a)

# ---------- frame ----------
def frame(t):
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); c = cairo.Context(s)
    c.set_source_surface(BG); c.paint()
    deleted = 16.6 if t >= 16.6 else None
    # phone entrance / shake / exits
    off_y = 0.0
    if 10.0 <= t < 16.0: off_y += ease_io(prog(t, 10.0, 10.6)) * 260 - 0
    if t >= 15.4: off_y += 260 * (1 - ease_io(prog(t, 15.4, 16.0))) if t < 16.0 else 0
    shake = math.sin(t * 70) * 14 * (prog(t, 5.3, 5.4) * (1 - prog(t, 5.9, 6.3)))
    dim = .55 * ease(prog(t, 10.0, 10.5)) * (1 - ease(prog(t, 15.4, 15.9)))
    if t < 21.6:
        c.save(); c.translate(shake, off_y + 40 * ease_io(prog(t, 20.6, 21.2)))
        chat(c, t, deleted, dim)
        c.restore()
        # face
        mood = 'happy'
        if 3.1 < t < 5.3: mood = 'type'
        if 5.3 <= t < 16.6: mood = 'shock'
        if t >= 16.9: mood = 'relief'
        fk = 1
        fa = 1 - 1.0 * ease(prog(t, 10.0, 10.4)) * (1 - ease(prog(t, 15.5, 15.9)))
        if True:
            face(c, 870, 450 + off_y * .6, 120 * fk, mood, t, fa)
    # captions
    caption(c, ['Wait\u2026 what does', '\u201csensitive\u201d mean?'], -1, 3.0, t, grad_word='\u201csensitive\u201d')
    caption(c, ['Sami sends his', 'passport & password\u2026'], 3.1, 5.4, t)
    caption(c, ['\u2026to the FAMILY group!'], 5.4, 10.0, t, y=270, size=66)
    caption(c, ['That info was', 'sensitive!'], 10.1, 16.0, t, grad_word='sensitive!')
    if 16.0 <= t < 21.0:
        k = ease(prog(t, 17.2, 17.7)) * (1 - prog(t, 20.6, 21.0))
        if k > 0:
            lines = wrap(c, EX, 'Inter ExtraBold', 50, W - 220)
            h = len(lines) * 64 + 50
            y0 = 150 + (1 - k) * 40
            shadow(c, 80, y0, W - 160, h, 40, a=.2)
            rrect(c, 80, y0, W - 160, h, 40); c.set_source(lin(80, 0, W - 80, 0, [MAGENTA, PINK, CORAL], k)); c.fill()
            for i, ln in enumerate(lines):
                text(c, ln, W / 2, y0 + 70 + i * 64, 'Inter ExtraBold', 50, WHITE, k, anchor='c')
        caption(c, ['Delete!'], 16.0, 17.2, t, y=270, size=80)
    mk = prog(t, 10.2, 10.8) * (1 - prog(t, 15.3, 15.9))
    if mk > 0:
        meaning(c, t, ease(prog(t, 10.2, 10.8)) if t < 15.3 else 1 - ease(prog(t, 15.3, 15.9)))
    endcard(c, t)
    return s

# ---------- audio (synthesized here) ----------
def audio(path):
    import numpy as np
    sr = 44100; n = int(sr * DUR); out = np.zeros(n)
    tt = np.arange(n) / sr
    bpm = 104; beat = 60 / bpm
    def note(f, t0, d, amp, kind='sine'):
        i0, i1 = int(t0 * sr), min(n, int((t0 + d) * sr))
        if i0 >= n: return
        x = tt[:i1 - i0]
        env = np.minimum(1, x / .01) * np.exp(-x * (3.5 / d))
        if kind == 'tri': w = 2 / np.pi * np.arcsin(np.sin(2 * np.pi * f * x))
        else: w = np.sin(2 * np.pi * f * x) + .25 * np.sin(4 * np.pi * f * x)
        out[i0:i1] += amp * env * w
    mid = lambda m: 440 * 2 ** ((m - 69) / 12)
    prog_ch = [[60, 64, 67], [67, 71, 74], [69, 72, 76], [65, 69, 72]]
    bar = beat * 4; t0 = 0.0; bi = 0
    calm_until, tense = 5.3, (5.3, 10.0)
    while t0 < DUR - .2:
        ch = prog_ch[bi % 4]
        for k in range(8):
            tk = t0 + k * beat / 2
            if tk >= DUR - .3: break
            m = ch[k % 3] + 12 * (k // 3 % 2)
            amp = .05 if not (tense[0] <= tk < tense[1]) else .035
            note(mid(m), tk, .35, amp, 'tri')
        for m in ch:
            note(mid(m - 12), t0, bar, .03)
        note(mid(ch[0] - 24), t0, bar * .9, .06)
        for k in range(4):
            tk = t0 + k * beat
            i0 = int(tk * sr); L = int(.15 * sr)
            if i0 + L < n:
                x = np.arange(L) / sr
                out[i0:i0 + L] += .18 * np.sin(2 * np.pi * (110 * np.exp(-x * 30) + 45) * x) * np.exp(-x * 25)
                j0 = int((tk + beat / 2) * sr); Lh = int(.04 * sr)
                if j0 + Lh < n:
                    out[j0:j0 + Lh] += .03 * np.random.randn(Lh) * np.exp(-np.arange(Lh) / sr * 120)
        t0 += bar; bi += 1
    def pop(t0, f=880, amp=.22):
        i0 = int(t0 * sr); L = int(.12 * sr); x = np.arange(L) / sr
        out[i0:i0 + L] += amp * np.sin(2 * np.pi * (f * (1 + 2 * np.exp(-x * 40))) * x) * np.exp(-x * 35)
    def whoosh(t0, d=.5, amp=.12):
        i0 = int(t0 * sr); L = int(d * sr); x = np.arange(L) / sr
        nz = np.random.randn(L); env = np.sin(np.pi * x / d) ** 2
        lp = np.convolve(nz, np.ones(30) / 30, mode='same')
        out[i0:i0 + L] += amp * lp * env * 4
    for t_ in (1.2, 4.0, 4.8, 6.3, 7.1, 7.9): pop(t_)
    for f, t_ in ((523, 5.35), (415, 5.55), (330, 5.75)): note(f, t_, .3, .18, 'tri')
    for t_ in (0.0, 10.2, 15.3, 21.0): whoosh(t_)
    for f, t_ in ((1047, 10.65), (1319, 10.8), (1568, 10.95)): note(f, t_, .5, .1)
    pop(16.6, 600); pop(16.85, 700)
    for f, t_ in ((784, 21.3), (988, 21.45), (1175, 21.6), (1568, 21.8)): note(f, t_, .7, .09)
    fade = np.minimum(1, (DUR - tt) / 1.0); out *= fade
    out /= max(1e-6, np.abs(out).max()) / .85
    import wave
    d = (out * 32767).astype(np.int16)
    with wave.open(path, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(d.tobytes())

SCENES = [(0, 3.0), (3.0, 10.0), (10.0, 16.0), (16.0, 21.0), (21.0, DUR)]

def render_scene(i, a, b):
    tmp = os.path.join(OUT, f'scene{i}.tmp.mp4'); dst = os.path.join(OUT, f'scene{i}.mp4')
    p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgra', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
                          '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
    f0, f1 = round(a * FPS), round(b * FPS)
    for fi in range(f0, f1):
        s = frame(fi / FPS); s.flush()
        p.stdin.write(bytes(s.get_data()))
    p.stdin.close()
    if p.wait() == 0: os.replace(tmp, dst)
    return dst

if __name__ == '__main__':
    if sys.argv[1] == 'frames':
        for tv in sys.argv[2:]:
            frame(float(tv)).write_to_png(os.path.join(OUT, f'f{tv}.png'))
    elif sys.argv[1] == 'scene':
        i = int(sys.argv[2]); print(render_scene(i, *SCENES[i]))
    elif sys.argv[1] == 'final':
        lst = os.path.join(OUT, 'list.txt')
        open(lst, 'w').write(''.join(f"file 'scene{i}.mp4'\n" for i in range(len(SCENES))))
        audio(os.path.join(OUT, 'audio.wav'))
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', os.path.join(OUT, 'video.mp4')], check=True)
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(OUT, 'video.mp4'), '-i', os.path.join(OUT, 'audio.wav'),
                        '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-movflags', '+faststart',
                        os.path.join(OUT, 'englii-reel-sensitive.mp4')], check=True)
        print('done')
