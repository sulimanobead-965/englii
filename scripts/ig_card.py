#!/usr/bin/env python3
"""Make an englii "Word of the day" Instagram card (1080x1350 JPEG) and its caption.

Usage:  python3 scripts/ig_card.py            # picks the next unused word from the newest lessons
        python3 scripts/ig_card.py --word assist
Writes ig/<date>-<word>.jpg and ig/<date>-<word>.txt, and records the word in ig/posted.json
only when --record is given (do that after the post is approved).
"""
import argparse, datetime, json, os, subprocess, sys, textwrap
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = os.path.join(ROOT, 'scripts', 'fonts')
W, H = 1080, 1350
# englii logo palette (white background, design 4 "chat")
TEAL, SKY, VIOLET, INDIGO = (79, 224, 214), (95, 184, 240), (139, 92, 246), (91, 75, 224)
MAGENTA, PINK, CORAL = (217, 70, 239), (244, 114, 182), (251, 113, 133)
WHITE, INK, SOFT = (255, 255, 255), (38, 30, 88), (247, 245, 255)
WORD_GRAD = [INDIGO, VIOLET, MAGENTA, PINK, CORAL]


def font(name, size):
    return ImageFont.truetype(os.path.join(F, name), size)


def lessons():
    out = subprocess.run(['node', os.path.join(ROOT, 'scripts', 'ig_data.js')], capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def posted():
    p = os.path.join(ROOT, 'ig', 'posted.json')
    return json.load(open(p)) if os.path.exists(p) else []


def pick(word=None):
    used = {x['word'] for x in posted()}
    ls = lessons()
    if not word:
        ls = [L for L in ls if L['img']] + [L for L in ls if not L['img']]
    for L in ls:
        for v in L['v']:
            if (word and v['w'] == word) or (not word and v['w'] not in used and v['ex']):
                return L, v
    sys.exit('No unused word found')


def wrap(draw, text, fnt, width):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if draw.textlength(t, font=fnt) <= width:
            cur = t
        else:
            lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines


def grad(w, h, stops):
    w, h = max(1, int(w)), max(1, int(h))
    strip = Image.new('RGB', (w, 1)); px = strip.load()
    for i in range(w):
        t = i / max(1, w - 1)
        k = min(int(t * (len(stops) - 1)), len(stops) - 2)
        u = t * (len(stops) - 1) - k
        px[i, 0] = tuple(int(stops[k][j] + (stops[k + 1][j] - stops[k][j]) * u) for j in range(3))
    return strip.resize((w, h))


def rmask(size, r):
    m = Image.new('L', size, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, size[0] - 1, size[1] - 1), r, fill=255)
    return m


def glow(im, cx, cy, r, color, alpha):
    b = Image.new('RGBA', im.size)
    ImageDraw.Draw(b).ellipse((cx - r, cy - r, cx + r, cy + r), fill=(*color, alpha))
    im.alpha_composite(b.filter(ImageFilter.GaussianBlur(70)))


def soft_shadow(im, box, r):
    s = Image.new('RGBA', im.size)
    ImageDraw.Draw(s).rounded_rectangle((box[0], box[1] + 14, box[2], box[3] + 14), r, fill=(*INDIGO, 40))
    im.alpha_composite(s.filter(ImageFilter.GaussianBlur(26)))


def gtext(im, xy, text, fnt, stops):
    xy = (int(xy[0]), int(xy[1]))
    bb = [int(v) for v in ImageDraw.Draw(im).textbbox(xy, text, font=fnt)]
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).text(xy, text, font=fnt, fill=255)
    layer = Image.new('RGBA', im.size, (0, 0, 0, 0))
    layer.paste(grad(bb[2] - bb[0] + 4, bb[3] - bb[1] + 4, stops), (bb[0] - 2, bb[1] - 2))
    layer.putalpha(m); im.alpha_composite(layer)


def gbubble(im, x, y, w, lines, fnt, stops, me):
    lh = int(fnt.size * 1.35); h = lh * len(lines) + 56
    g = grad(w, h, stops).convert('RGBA'); g.putalpha(rmask((w, h), 40))
    im.alpha_composite(g, (int(x), int(y)))
    d = ImageDraw.Draw(im)
    tail = [(x + w - 40, y + h - 6), (x + w + 18, y + h + 14), (x + w - 70, y + h - 6)] if me else \
           [(x + 40, y + h - 6), (x - 18, y + h + 14), (x + 70, y + h - 6)]
    d.polygon(tail, fill=stops[-1] if me else stops[0])
    yy = y + 28
    for ln in lines:
        d.text((x + 36, yy), ln, font=fnt, fill=WHITE); yy += lh
    return h


def card(L, v, path):
    im = Image.new('RGBA', (W, H), (*WHITE, 255))
    glow(im, 1020, 420, 200, TEAL, 45); glow(im, 1000, 1250, 220, PINK, 40)
    d = ImageDraw.Draw(im)
    word = v['w']
    pos = {'n.': 'noun', 'v.': 'verb', 'adj.': 'adjective', 'adv.': 'adverb'}.get(v['pos'], v['pos'])
    definition = v['def'][0].upper() + v['def'][1:] + '.'
    ex = f"{v['ex'][0]}{word}{v['ex'][1]}" if v['ex'] else ''

    # header
    icon = os.path.join(ROOT, 'scripts', 'brand', 'icon.png')
    if os.path.exists(icon):
        im.paste(Image.open(icon).convert('RGB').resize((92, 88), Image.LANCZOS), (70, 60))
    d.text((176, 70), 'englii', font=font('Inter-ExtraBold.otf', 40), fill=INK)
    d.text((176, 120), 'Word of the day', font=font('Inter-SemiBold.otf', 26), fill=VIOLET)
    d.ellipse((W - 116, 98, W - 92, 122), fill=(52, 211, 153))
    d.line((70, 180, W - 70, 180), fill=(236, 233, 250), width=3)

    # measure text blocks
    qf, df, ef = font('Inter-SemiBold.otf', 40), font('Inter-SemiBold.otf', 38), font('Inter-SemiBold.otf', 34)
    wf = font('Inter-ExtraBold.otf', 54)
    while d.textlength(word, font=wf) > 520 and wf.size > 36:
        wf = font('Inter-ExtraBold.otf', wf.size - 2)
    q_lines = wrap(d, f'What does \u201c{word}\u201d mean?', qf, 520)
    d_lines = wrap(d, definition, df, 800)
    e_lines = wrap(d, ex, ef, 640) if ex else []
    q_h = int(qf.size * 1.35) * len(q_lines) + 56
    d_h = 110 + 52 * len(d_lines) + 30
    e_h = (int(ef.size * 1.35) * len(e_lines) + 56) if e_lines else 0
    top, bottom, gap = 230, 1240, 40
    free = bottom - top - q_h - d_h - e_h - gap * (3 if e_lines else 2)
    photo_h = min(330, free - 34) if L['img'] else 0
    if photo_h < 160:
        photo_h = 0

    y = top
    gbubble(im, W - 80 - 580, y, 580, q_lines, qf, [SKY, TEAL], True); y += q_h + gap
    if photo_h:
        src = os.path.join(ROOT, L['img'].lstrip('/'))
        ph = ImageOps.fit(ImageOps.exif_transpose(Image.open(src)).convert('RGB'), (560, photo_h), Image.LANCZOS)
        soft_shadow(im, (80, y, 640, y + photo_h), 40)
        im.paste(ph, (80, y), rmask((560, photo_h), 40)); y += photo_h + 34
    d = ImageDraw.Draw(im)
    x0, w0 = 80, 880
    soft_shadow(im, (x0, y, x0 + w0, y + d_h), 40)
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((x0, y, x0 + w0, y + d_h), 40, fill=SOFT, outline=(228, 222, 252), width=2)
    d.polygon([(x0 + 40, y + d_h - 6), (x0 - 18, y + d_h + 14), (x0 + 70, y + d_h - 6)], fill=SOFT)
    gtext(im, (x0 + 36, y + 24 + (54 - wf.size)), word, wf, WORD_GRAD)
    d = ImageDraw.Draw(im)
    meta = f"{v['ipa']}  \u00b7  {pos}"
    d.text((x0 + 60 + d.textlength(word, font=wf), y + 42), meta, font=font('DejaVuSans.ttf', 30), fill=VIOLET)
    yy = y + 110
    for ln in d_lines:
        d.text((x0 + 36, yy), ln, font=df, fill=INK); yy += 52
    y += d_h + gap
    if e_lines:
        gbubble(im, W - 80 - 720, y, 720, e_lines, ef, [MAGENTA, PINK, CORAL], True)
    d = ImageDraw.Draw(im)
    d.text((80, 1270), 'englii.vercel.app', font=font('Inter-SemiBold.otf', 30), fill=INDIGO)
    d.text((W - 80, 1270), '@englii.app', font=font('Inter-SemiBold.otf', 30), fill=MAGENTA, anchor='ra')
    im.convert('RGB').save(path, quality=92)


def caption(L, v):
    ex = f"{v['ex'][0]}{v['w']}{v['ex'][1]}" if v['ex'] else ''
    return textwrap.dedent(f"""\
        Word of the day: {v['w']} {v['ipa']}

        Meaning: {v['def']}.
        Example: "{ex}"

        Learn it in today's lesson, "{L['t']}", free on englii (link in bio @englii.app).

        Save this post and try to use "{v['w']}" in a sentence in the comments!

        #englii #learnenglish #englishvocabulary #wordoftheday #englishlearning #esl #vocabulary
        """)


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--word'); ap.add_argument('--record', action='store_true')
    a = ap.parse_args()
    L, v = pick(a.word)
    day = datetime.date.today().isoformat()
    base = os.path.join(ROOT, 'ig', f"{day}-{v['w']}")
    os.makedirs(os.path.dirname(base), exist_ok=True)
    if a.record:
        p = os.path.join(ROOT, 'ig', 'posted.json'); data = posted()
        data.append({'date': day, 'word': v['w'], 'lesson': L['t']}); json.dump(data, open(p, 'w'), indent=1)
        print('recorded', v['w']); sys.exit()
    card(L, v, base + '.jpg')
    open(base + '.txt', 'w').write(caption(L, v))
    print(base + '.jpg'); print(base + '.txt')
