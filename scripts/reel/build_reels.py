import json, subprocess, sys, os, html
S='/tmp/claude-0/-home-claude-englii/260bf55a-5c23-5f48-ae57-8c22689ac0ee/scratchpad'
CL=S+'/clips'; OUT=S+'/reel/out'; OV=S+'/reel/ov'; os.makedirs(OUT,exist_ok=True); os.makedirs(OV,exist_ok=True)
FP=S+'/fontpkg/node_modules/@fontsource'
LOGO='/home/claude/englii/home-logo.webp'
SPEED=1.25; CLIP=6/SPEED; XF=0.0; END=3.9; XE=0.4
DAYS=json.load(open(S+'/reel/days.json'))
CSS=f"""
@font-face{{font-family:Fredoka;font-weight:600;src:url(file://{FP}/fredoka/files/fredoka-latin-600-normal.woff2)}}
@font-face{{font-family:Fredoka;font-weight:700;src:url(file://{FP}/fredoka/files/fredoka-latin-700-normal.woff2)}}
@font-face{{font-family:Tajawal;font-weight:700;src:url(file://{FP}/tajawal/files/tajawal-arabic-700-normal.woff2)}}
@font-face{{font-family:Tajawal;font-weight:800;src:url(file://{FP}/tajawal/files/tajawal-arabic-800-normal.woff2)}}
html,body{{margin:0;width:1080px;height:1920px;background:transparent;overflow:hidden}}
.en{{font-family:Fredoka,sans-serif}} .ar{{font-family:Tajawal,sans-serif;direction:rtl}}
.bottom{{position:absolute;left:64px;right:150px;bottom:300px;display:flex;justify-content:center}}
.cap{{background:rgba(22,20,64,.78);border-radius:36px;padding:30px 40px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.25)}}
.cap .en{{color:#fff;font-size:54px;font-weight:600;line-height:1.2}}
.cap .ar{{color:#ffd166;font-size:44px;font-weight:700;margin-top:12px;line-height:1.35}}
.hook{{position:absolute;top:170px;left:0;right:0;display:flex;justify-content:center}}
.hook div{{background:#fff;color:#1e3a8a;font-size:66px;font-weight:700;padding:22px 44px;border-radius:999px;box-shadow:0 12px 30px rgba(0,0,0,.25)}}
.card{{background:#fff;border-radius:44px;padding:40px 48px;text-align:center;box-shadow:0 14px 40px rgba(0,0,0,.3);min-width:640px}}
.card .lab{{font-size:32px;color:#6b6b8a;font-weight:600;letter-spacing:2px}}
.card .w{{font-size:124px;font-weight:700;color:#4f46e5;line-height:1.05;margin-top:6px}}
.card .ipa{{font-family:'DejaVu Sans',sans-serif;font-size:40px;color:#5b6577;margin-top:6px}}
.card .row{{display:flex;gap:18px;justify-content:center;align-items:center;margin-top:18px}}
.chip{{background:#eef0ff;color:#4f46e5;font-size:34px;font-weight:600;padding:8px 22px;border-radius:999px}}
.card .arw{{font-size:58px;font-weight:800;color:#1b2a5a}}
.card .def{{font-size:38px;color:#2b2b45;margin-top:18px;line-height:1.3;font-weight:600}}
"""
def page(body): return f"<html><head><meta charset='utf-8'><style>{CSS}</style></head><body>{body}</body></html>"
E=html.escape
def overlays(d,n):
    o={}
    o['hook']=page(f"<div class='hook'><div class='en'>{E(d['hook'])}</div></div>")
    for k,c in enumerate(d['caps'],1):
        if c.get('card'):
            o[f'c{k}']=page(f"""<div class='bottom'><div class='card'><div class='lab en'>WORD OF THE DAY</div><div class='w en'>{E(d['word'])}</div><div class='ipa'>{E(d['ipa'])}</div>
<div class='row'><span class='chip en'>{E(d['pos'])}</span></div><div class='def en'>{E(d['def'])}</div></div></div>""")
        else:
            o[f'c{k}']=page(f"<div class='bottom'><div class='cap'><div class='en'>{E(c['en'])}</div></div></div>")
    ex=E(d['ex']).replace(E(d['word']),f"<b style='color:#4f46e5'>{E(d['word'])}</b>",1)
    o['end']=f"""<html><head><meta charset='utf-8'><style>{CSS}
body{{background:linear-gradient(180deg,#f7f5ff 0%,#e9edff 100%)}}</style></head><body>
<div style='position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:120px;gap:26px'>
<img src='file://{LOGO}' style='width:460px'>
<div class='en' style='font-size:36px;color:#6b6b8a;font-weight:600;letter-spacing:3px;margin-top:10px'>TODAY'S WORD</div>
<div class='en' style='font-size:140px;color:#4f46e5;font-weight:700;line-height:1'>{E(d['word'])}</div>
<div class='en' style='font-size:46px;color:#2b2b45;font-weight:600;text-align:center;max-width:860px;line-height:1.3;margin-top:10px'>{ex}</div>
<div style='margin-top:40px;background:#1e3a8a;color:#fff;border-radius:999px;padding:26px 50px;text-align:center'>
<div class='en' style='font-size:46px;font-weight:700'>New word every day · englii.app</div></div></div></body></html>"""
    return o
def render(pages):
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(viewport={'width':1080,'height':1920})
        for path,h in pages:
            fn=path+'.html'; open(fn,'w').write(h); pg.goto('file://'+fn); pg.wait_for_timeout(250)
            pg.screenshot(path=path, omit_background=True)
        b.close()
def build(n):
    d=DAYS[str(n)]; ov=overlays(d,n)
    render([(f"{OV}/d{n}_{k}.png",h) for k,h in ov.items()])
    starts=[i*(CLIP-XF) for i in range(4)]; clips_len=starts[-1]+CLIP; eo=clips_len-XE; total=eo+END
    inp=[]; f=[]
    for s in range(4):
        inp+=['-i',f'{CL}/day{n}-scene{s+1}.mp4']
        f.append(f"[{s}:v]setpts=PTS/{SPEED},fps=30,scale=1080:1920:flags=lanczos,setsar=1,format=yuv420p,trim=end_frame=144,setpts=PTS-STARTPTS[v{s}]")
    inp+=['-loop','1','-t',f'{END}','-i',f'{OV}/d{n}_end.png']
    f.append(f"[4:v]fps=30,scale=1080:1920,setsar=1,format=yuv420p,settb=1/30[ve]")
    f.append("[v0][v1][v2][v3]concat=n=4:v=1:a=0,settb=1/30[x3]")
    f.append(f"[x3][ve]xfade=transition=fade:duration={XE}:offset={eo:.3f}[base]")
    wins=[('hook',0.15,1.9)]+[(f'c{k}', (starts[k-1]+(1.0 if k==1 else 0.25)), starts[k-1]+CLIP-0.2) for k in range(1,5)]
    last='base'; idx=5
    for name,a,bb in wins:
        inp+=['-loop','1','-t',f'{total:.3f}','-i',f'{OV}/d{n}_{name}.png']
        f.append(f"[{idx}:v]format=rgba,fade=t=in:st={a:.2f}:d=0.25:alpha=1,fade=t=out:st={bb-0.25:.2f}:d=0.25:alpha=1[o{idx}]")
        f.append(f"[{last}][o{idx}]overlay=x=0:y='if(lt(t,{a:.2f}+0.3),40*(1-(t-{a:.2f})/0.3),0)':enable='between(t,{a:.2f},{bb:.2f})'[l{idx}]")
        last=f'l{idx}'; idx+=1
    inp+=['-i',S+'/music/englii-theme.wav']
    out=f"{OUT}/englii-reel-day{n}-{d['word']}.mp4"
    cmd=['ffmpeg','-v','error','-y']+inp+['-filter_complex',';'.join(f),'-map',f'[{last}]','-map',f'{idx}:a','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-af','loudnorm=I=-17:TP=-1.5:LRA=11','-c:a','aac','-b:a','160k','-ar','44100','-shortest','-movflags','+faststart',out]
    subprocess.run(cmd,check=True); print(out, f'{total:.1f}s')
for n in (sys.argv[1:] or ['1','2','3','4','5','6','7']): build(int(n))
