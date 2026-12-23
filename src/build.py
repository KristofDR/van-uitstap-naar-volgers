import base64,re,os
B=os.path.dirname(os.path.abspath(__file__)); rd=lambda f:open(f'{B}/{f}',encoding='utf8').read()
OUT=os.path.join(os.path.dirname(B),'index.html')
f=lambda n:'data:font/woff2;base64,'+base64.b64encode(open(f'{B}/fonts/{n}','rb').read()).decode()
face=lambda fam,file,w,st='normal':f'@font-face{{font-family:"{fam}";font-weight:{w};font-style:{st};font-display:swap;src:url({f(file)}) format("woff2")}}'
fonts='\n'.join([face('Sofia Sans','sofia-sans-latin.woff2','400 700'),face('Sofia Sans','sofia-sans-italic-latin.woff2','400 700','italic'),face('Sofia Sans Extra Condensed','sofia-sans-extra-condensed-800-latin.woff2','800'),face('Kalam','kalam-400-latin.woff2','400')])
L=['Zo beslissen de platforms','Kies één reeks','De eerste drie seconden','Vertel een verhaal','Filmen op locatie','Monteren en posten','Zo krijg je reacties','Meten en bijsturen','Samenwerkingen']
vink='<svg class="vink" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8.5 6.2 13 14 3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
play='<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16.5" fill="none" stroke="#2334c4" stroke-width="2.5"/><path d="M14.5 11.5v13l10.5-6.5z" fill="#2334c4"/></svg>'
nav='<ol>'+''.join(f'<li><a href="#les-{i}"><span class="nr">{i}</span><span>{t}<span class="sr"></span></span>{vink}</a></li>' for i,t in enumerate(L,1))+'</ol>'
body=rd('deel1.html')+rd('deel2.html')+rd('deel3.html')
for i in range(1,10):
    nx=f'<a class="knop" href="#les-{i+1}">Naar les {i+1}</a>' if i<9 else '<a class="knop" href="#plan">Naar het 30-dagenplan</a>'
    body=body.replace(f'%VERDER{i}%',f'<div class="verder"><button type="button" class="knop licht klaar js-only">Vink deze les af</button>{nx}</div>')
body=body.replace('%PLAY%',play)
body=re.sub(r'<div class="mail" id="(pr\d)" data-prompt>(.*?)</div>',lambda m:f'<div class="mail" id="{m[1]}" data-prompt="{m[2]}">'+re.sub(r'\{\w+\|([^}]*)\}',r'[\1]',m[2])+'</div>',body,flags=re.S) # data-leeg-prompt
assert not re.search(r'%[A-Z]+\d?%',body)
html=f'''<!doctype html>
<html lang="nl-BE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Van uitstap naar volgers</title>
<meta name="description" content="Gratis cursus in het Nederlands: maak in 30 dagen een herkenbare reeks over restaurants en uitstapjes voor TikTok en Instagram.">
<meta property="og:type" content="website">
<meta property="og:locale" content="nl_BE">
<meta property="og:title" content="Van uitstap naar volgers">
<meta property="og:description" content="Gratis cursus: maak in 30 dagen een herkenbare reeks over restaurants en uitstapjes voor TikTok en Instagram.">
<meta name="theme-color" content="#2334c4">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%232334c4'/%3E%3Cpath d='M9 7h14v18H9z' fill='%23ffe45e'/%3E%3Cpath d='M12 12h8M12 16h8M12 20h5' stroke='%232334c4' stroke-width='2'/%3E%3C/svg%3E">
<style>
{fonts}
{rd('style.css')}
.sr{{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}}
</style>
</head>
<body>
<a class="sla" href="#inhoud">Naar de inhoud</a>
<nav class="nav" aria-label="Cursus">
  <div class="nav-kop"><a class="merk" href="#start">Van uitstap naar volgers</a><button type="button" class="menuknop" aria-expanded="false" aria-controls="navinhoud">Inhoud</button></div>
  <div class="nav-inhoud" id="navinhoud">
    <p class="stand js-only" id="stand"></p>
    <div class="nav-lijst">
      <ul><li><a href="#start"><span>Start</span></a></li><li><a href="#plan"><span>30-dagenplan</span></a></li></ul>
      <div class="nav-tussen"></div>{nav}<div class="nav-tussen"></div>
      <ul><li class="js-only"><a href="#draaibon"><span>Draaibon</span></a></li><li><a href="#sparring"><span>Sparringpartner</span></a></li><li><a href="#videotheek"><span>Videotheek</span></a></li><li><a href="#bronnen"><span>Bronnen</span></a></li></ul>
    </div>
  </div>
</nav>
<main id="inhoud">
{body}
</main>
<div id="melding" class="melding" role="status" hidden></div>
<script>
{rd('app.js')}
</script>
</body>
</html>'''
open(OUT,'w',encoding='utf8').write(html); print(OUT,len(html)//1024,'KB')
