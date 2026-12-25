#!/usr/bin/env python3
"""Make an englii "Word of the day" Instagram card (1080x1350 JPEG) and its caption.

Usage:  python3 scripts/ig_card.py            # picks the next unused word from the newest lessons
        python3 scripts/ig_card.py --word assist
Writes ig/<date>-<word>.jpg and ig/<date>-<word>.txt, and records the word in ig/posted.json
only when --record is given (do that after the post is approved).
"""
import argparse, datetime, json, os, subprocess, sys, textwrap
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
F = os.path.join(ROOT, 'scripts', 'fonts')
W, H = 1080, 1350
NAVY, INK, MUTED, GOLD, BG = (30, 58, 138), (27, 42, 90), (74, 85, 104), (154, 79, 18), (244, 246, 251)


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


def card(L, v, path):
    im = Image.new('RGB', (W, H), BG)
    photo_h = 560
    if L['img']:
        src = os.path.join(ROOT, L['img'].lstrip('/'))
        ph = ImageOps.fit(ImageOps.exif_transpose(Image.open(src)).convert('RGB'), (W, photo_h), Image.LANCZOS)
        im.paste(ph, (0, 0))
    d = ImageDraw.Draw(im)
    # white panel
    panel_top = photo_h - 60
    d.rounded_rectangle((48, panel_top, W - 48, H - 120), radius=44, fill='white')
    x, y, tw = 100, panel_top + 56, W - 200
    d.text((x, y), 'WORD OF THE DAY', font=font('Inter-Bold.otf', 30), fill=GOLD); y += 64
    d.text((x, y), v['w'], font=font('Inter-ExtraBold.otf', 104), fill=NAVY); y += 132
    pos = {'n.': 'noun', 'v.': 'verb', 'adj.': 'adjective', 'adv.': 'adverb'}.get(v['pos'], v['pos'])
    d.text((x, y), f"{v['ipa']}  ·  {pos}", font=font('DejaVuSans.ttf', 36), fill=GOLD); y += 76
    for line in wrap(d, v['def'][0].upper() + v['def'][1:] + '.', font('Inter-SemiBold.otf', 44), tw):
        d.text((x, y), line, font=font('Inter-SemiBold.otf', 44), fill=INK); y += 60
    y += 24
    if v['ex']:
        ex = f"\u201c{v['ex'][0]}{v['w']}{v['ex'][1]}\u201d"
        for line in wrap(d, ex, font('Inter-Regular.otf', 38), tw):
            d.text((x, y), line, font=font('Inter-Regular.otf', 38), fill=MUTED); y += 54
    # footer
    logo = os.path.join(ROOT, 'icon-192.png')
    if os.path.exists(logo):
        lg = Image.open(logo).convert('RGBA').resize((64, 64), Image.LANCZOS)
        im.paste(lg, (100, H - 96), lg)
    d.text((182, H - 86), 'englii', font=font('Inter-ExtraBold.otf', 40), fill=NAVY)
    d.text((W - 100, H - 80), 'englii.vercel.app', font=font('Inter-SemiBold.otf', 32), fill=MUTED, anchor='ra')
    im.save(path, quality=90)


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
