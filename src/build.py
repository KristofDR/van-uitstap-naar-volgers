import base64,re,os,sys,html as H
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import beelden,plan,videos
B=os.path.dirname(os.path.abspath(__file__)); rd=lambda f:open(f'{B}/{f}',encoding='utf8').read()
OUT=os.path.join(os.path.dirname(B),'index.html')
f=lambda n:'data:font/woff2;base64,'+base64.b64encode(open(f'{B}/fonts/{n}','rb').read()).decode()
face=lambda fam,file,w,st='normal':f'@font-face{{font-family:"{fam}";font-weight:{w};font-style:{st};font-display:swap;src:url({f(file)}) format("woff2")}}'
fonts='\n'.join([face('Sofia Sans','sofia-sans-latin.woff2','400 700'),face('Sofia Sans','sofia-sans-italic-latin.woff2','400 700','italic'),face('Sofia Sans Extra Condensed','sofia-sans-extra-condensed-800-latin.woff2','800'),face('Kalam','kalam-400-latin.woff2','400')])
AL='nooit stil verhaal techniek durf tijd'.split()
niet=lambda *wel:' '.join(x for x in AL if x not in wel)
def deel(les,start,eind,weg,titel):
    global body
    a=body.index(f'<section class="blad" id="les-{les}"'); z=body.index('</section>',a); S=body[a:z]
    L_=S.split('\n'); top=[i for i,x in enumerate(L_) if re.match(r'  (<(?!/)|\[\[|%)',x)]
    p=[i for i in top if start in L_[i]] ; assert p,(les,start)
    q=[i for i in top if i>p[0] and eind in L_[i]]; assert q,(les,eind)
    L_.insert(q[0],'  </div>'); L_.insert(p[0],f'  <div class="deel" data-niet="{weg}" data-t="{titel}">')
    body=body[:a]+'\n'.join(L_)+body[z:]
L=['Zo werkt groei','Kies één reeks','Jouw stem, en durven','De eerste drie seconden','Vertel een verhaal','Filmen op locatie','Monteren, tik voor tik','Posten en reacties','Meten en bijsturen','Samenwerkingen']
vink='<svg class="vink" viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8.5 6.2 13 14 3.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
play='<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16.5" fill="none" stroke="#2334c4" stroke-width="2.5"/><path d="M14.5 11.5v13l10.5-6.5z" fill="#2334c4"/></svg>'
nav='<ol>'+''.join(f'<li><a href="#les-{i}"><span class="nr">{i}</span><span>{t}<span class="sr"></span></span>{vink}</a></li>' for i,t in enumerate(L,1))+'</ol>'
body=rd('deel1.html')+rd('deel2.html')+rd('deel3.html')+rd('deel4.html')+rd('proef.html')+rd('groei.html')
DELEN=[
(1,'id="scan"','<h2>Wat je bereik kost',niet('stil','verhaal','tijd'),'de videoscan'),
(2,'Een echte video: samen testen','id="steaks"','durf tijd verhaal techniek','een duo dat samen test'),
(2,'id="steaks"','id="lotte"','durf tijd','twee keer de beste van België'),
(2,'id="lotte"','<h2>Kies nog niet voor altijd','durf techniek tijd','een reeks van acht afleveringen vergeleken'),
(2,'<h2>Zet je afleveringen in een slimme','<h2>Zet je profiel klaar','nooit techniek durf tijd','de volgorde van je afleveringen'),
(3,'id="draad"','Een echte video: rustig',niet('verhaal'),'je archief doorzoeken'),
(3,'Een echte video: rustig','<h2>Je hoeft niet grappig','techniek nooit stil tijd','een rustige reisstem'),
(3,'<h2>Je hoeft niet grappig','<h2>Zo klink je niet','techniek tijd','vier soorten stemmen'),
(3,'<h2>Zo klink je niet','<h2>Bouw vooraf spanning','techniek','oefenen op je stem'),
(3,'Een echte video: mijn eerste massage','[[yt:loslaten','durf verhaal tijd','een live vertelde massage'),
(3,'[[yt:loslaten','id="durven"','verhaal stil tijd','loskomen voor de camera'),
(3,'id="durven"','<div class="vel doen">','stil techniek tijd verhaal','bang dat bekenden het zien'),
(4,'[[yt:hooks','[[yt:quick','nooit durf','Engelse uitleg over beginnen'),
(5,'<h3>Hoelang moet','<div class="vel vb">','nooit techniek durf tijd','lengte en andere vormen'),
(5,'[[yt:ted','<details class="bronnen">','nooit techniek tijd','Engelse uitleg over verhalen'),
(6,'id="opnamekaart"','id="instellingen"',niet('techniek'),'de opnamekaart voor live vertellers'),
(6,'[[yt:raster','<p>Toch scheef?','stil verhaal','het raster aanzetten'),
(6,'<div class="vel doen">','id="zelffilmen"','techniek tijd','de shotlijst met vijf shots'),
(6,'id="zelffilmen"','id="sjabloon"','durf verhaal tijd','jezelf filmen'),
(6,'id="sjabloon"','<h2>Drie hoeken','nooit techniek durf tijd','de videobel-stijl en sjablonen'),
(6,'<details><summary>Eén maaltijd','id="gezinskaart"','nooit techniek durf tijd','een draaiplan voor twee afleveringen'),
(6,'id="gezinskaart"','[[yt:eten',niet('tijd'),'de gezinskaart'),
(6,'[[yt:donker','<h3 id="geluidscheck"','nooit techniek tijd','filmen in het donker'),
(6,'<h2>Haal meer uit','<h2>Hou het netjes','nooit durf techniek','twee video’s uit één uitstap'),
(6,'id="kinderen"','<details><summary>Heb je al een camera',niet('tijd','stil'),'je eigen kinderen in beeld'),
(6,'<details><summary>Heb je al een camera','<details class="bronnen">',niet('verhaal','stil'),'werken met een camera'),
(7,'id="manieren"','<h2>Welke app',niet('stil'),'kiezen hoe je monteert'),
(7,'<h2>Welke app','id="scherm"','verhaal','welke app'),
(7,'id="scherm"','id="formaat"','verhaal stil','je scherm uitgelegd'),
(7,'id="formaat"','id="stappen"','techniek durf tijd','het formaat met vijf filmpjes'),
(7,'id="stappen"','id="eenkeer"','verhaal techniek durf tijd','monteren met je stem achteraf'),
(7,'id="eenkeer"','id="steun"',niet('techniek'),'live vertellen'),
(7,'id="steun"','id="gezin"',niet('durf'),'alleen tekst en geluid'),
(7,'id="gezin"','id="gevorderd"',niet('tijd'),'het gezinsformaat'),
(7,'id="gevorderd"','id="lukt"',niet('stil','verhaal'),'montage voor gevorderden'),
(7,'[[yt:dieuwke','<details class="bronnen">','verhaal durf tijd techniek','alles van CapCut na elkaar'),
(7,'id="tijdlive"','<h2>Zo pruts je geen vier',niet('techniek'),'tijdschema voor live vertellen'),
(7,'<h2>Zo pruts je geen vier','<div class="vel doen">','techniek','tijdschema voor montage met stem achteraf'),
(8,'<h2>Muziek en trending','<h2>Een bio','nooit techniek tijd','trending geluiden'),
(8,'<details><summary>En betalen','id="eerstepost"',niet('stil','verhaal'),'betalen voor bereik'),
(8,'Een echte video: een tip van','<div class="vel vb"><h2>Zo eindig','durf tijd nooit verhaal','een kijkerstip wordt een aflevering'),
(9,'id="videocoach"','<div class="vel vb">','nooit','een AI laten meekijken'),
(9,'<details><summary>Voor wie verder is','id="dag30"',niet('stil'),'proefreels'),
(10,'id="koper"','id="regels"','nooit tijd','verkopen, prijzen, offertes en mails. Kom hier terug als je drie video’s hebt waar je trots op bent'),
(10,'<div class="vel doen">','[[yt:celine','nooit tijd','de opdracht'),
]
for a_ in DELEN: deel(*a_)
for i in range(10,0,-1):
    nx=f'<a class="knop" href="#les-{i+1}">Naar les {i+1}</a>' if i<10 else '<a class="knop" href="#plan">Naar je plan</a>'
    body=body.replace(f'%VERDER{i}%',f'<div class="verder"><button type="button" class="knop licht klaar js-only">Vink deze les af</button>{nx}</div>')
body=body.replace('%PLAY%',play)
KV=[('acc','Welk account, en hoeveel beter dan normaal?'),('beeld','Wat zie ik in de eerste seconde?'),('zin','Wat is de eerste zin of tekst?'),('waarom','Waarom bleef ik kijken, of wie zou ik dit sturen?')]
kijk=''.join(f'<details{" open" if n==1 else ""}><summary>Video {n}</summary><div class="velden">'+''.join(f'<label>{t}<textarea data-v="k{n}-{k}" data-l="Video {n}: {t}"></textarea></label>' for k,t in KV)+'</div></details>' for n in range(1,6))
KR=[('reeks','Hoort bij een reeks met een vaste vraag'),('begin','Na 2 seconden weet je waarover het gaat'),('maar','Er loopt iets anders dan verwacht'),('mening','Je hoort wat ik er echt van vind'),('stuur','Ik kan zeggen wie dit naar wie stuurt, of waarom iemand het bewaart'),('vraag','Er zit een vraag in die je in drie woorden beantwoordt')]
scan='<div class="scan">'+''.join(f'<fieldset><legend class="sr">Video {n}</legend><label class="los">Video {n}<input type="text" data-v="sc{n}" data-l="Videoscan, video {n}" placeholder="'+('Pasta bij Rita, liep goed' if n==1 else '')+f'"></label><details class="cijfers-erbij"><summary>Cijfers erbij</summary><div class="cijf"><label>Nog aan het kijken na 3 s, in %<input type="text" inputmode="decimal" data-k3 data-v="sc{n}-k3" data-l="Videoscan, video {n}: % na 3 s"></label><label>Gemiddeld bekeken, in %<input type="text" inputmode="decimal" data-kt data-v="sc{n}-kt" data-l="Videoscan, video {n}: % bekeken"></label></div></details><div class="vakjes">'+''.join(f'<label><input type="checkbox" id="sc{n}-{k}" data-krit="{k}"><span>{t}</span></label>' for k,t in KR)+'</div></fieldset>' for n in range(1,7))+'</div>'
groepen=[];
for r_ in rd('zinnen.txt').splitlines():
    if r_.startswith('# '): groepen.append([r_[2:],[]])
    elif r_.strip(): groepen[-1][1].append(r_.strip())
zinnen=''.join(f'<div class="zingroep"><h2>{g}</h2><ul class="zinnen">'+''.join('<li'+(f' data-b="Beeld: {H.escape(z.split(" | ")[1])}"' if ' | ' in z else '')+f'>{H.escape(z.split(" | ")[0])}</li>' for z in zz)+'</ul></div>' for g,zz in groepen)
lesv={}
def _yt(m):
    k,t=m[1],m[2]; pre=body[:m.start()]; h=re.findall(r'<h1[^>]*>(.*?)</h1>',pre,re.S); lesv.setdefault(h[-1] if h else 'Start',[]).append((k,t)); return videos.kaart(k,t)
body=re.sub(r'\[\[yt:(\w+)\|(.*?)\]\]',_yt,body,flags=re.S)
def _toon(m):
    a=m[1].split('|'); return videos.toon(a[0],a[1],None if a[2]=='None' else a[2],int(a[3]) if len(a)>3 else 0,a[4] if len(a)>4 else 'Toon mij')
body=re.sub(r'\[\[toon:(.*?)\]\]',_toon,body)
kl=''; gezien=set()
for les,L_ in lesv.items():
    uniek=[(k,t) for k,t in L_ if not (k in gezien or gezien.add(k))]
    if uniek: kl+=f'<h2>{"Start" if les.startswith("Van uitstap") else les}</h2>'+''.join(videos.kaart(k,t) for k,t in uniek)
kl+='<h2>Voor in de auto</h2>'+videos.kaart('wissam','Een Vlaamse content creator over groeien en dicht bij jezelf blijven.')
for k_,v_ in dict(KIJKLIJST=kl,KIJK=kijk,SCAN=scan,SPELER=beelden.speler(),FOUT=beelden.FOUT,GOED=beelden.GOED,KADER1=beelden.KADER1,KADER2=beelden.KADER2,KADER3=beelden.KADER3,HOEKEN=rd('fig_hoeken.html'),VEILIG=rd('fig_veilig.html'),SCHERM=beelden.SCHERM,TIJDBEELD=beelden.TIJDBEELD,PLAN=plan.plan(),ZINNEN=zinnen,AANTAL=str(sum(len(z) for _,z in groepen))).items():
    assert f'%{k_}%' in body,k_; body=body.replace(f'%{k_}%',v_)
body=re.sub(r'<div class="mail" id="(pr\d)" data-prompt>(.*?)</div>',lambda m:f'<div class="mail" id="{m[1]}" data-prompt="{m[2]}">'+re.sub(r'\{\w+\|([^}]*)\}',r'[\1]',m[2])+'</div>',body,flags=re.S) # data-leeg-prompt
assert not re.search(r'%[A-Z]+\d?%',body)
html=f'''<!doctype html>
<html lang="nl-BE">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Van uitstap naar volgers</title>
<meta name="description" content="Cursus in het Nederlands: bouw in 30 dagen een herkenbare reeks over restaurants en uitstapjes voor TikTok en Instagram.">
<meta property="og:type" content="website">
<meta property="og:locale" content="nl_BE">
<meta property="og:title" content="Van uitstap naar volgers">
<meta property="og:description" content="Maak in 30 dagen een herkenbare reeks over restaurants en uitstapjes voor TikTok en Instagram.">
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
      <ul><li><a href="#start"><span>Start</span></a></li><li><a href="#plan"><span>Mijn plan</span></a></li><li><a href="#proef"><span>Oefenen met video</span></a></li><li><a href="#groei"><span>Weinig reacties?</span></a></li></ul>
      <div class="nav-tussen"></div>{nav}<div class="nav-tussen"></div>
      <ul><li class="js-only" data-niet="nooit techniek durf tijd"><a href="#bord"><span>Planbord</span></a></li><li class="js-only"><a href="#draaibon"><span>Draaibon</span></a></li><li><a href="#startzinnen"><span>Startzinnen</span></a></li><li><a href="#sparring"><span>Sparringpartner</span></a></li><li data-niet="verhaal durf tijd"><a href="#kijkmee"><span>Kijk mee met Ella</span></a></li><li data-niet="nooit stil verhaal techniek tijd"><a href="#sam"><span>Kijk mee met Sam</span></a></li><li data-niet="nooit stil techniek durf tijd"><a href="#jonas"><span>Kijk mee met Jonas</span></a></li><li data-niet="nooit stil verhaal techniek durf"><a href="#dries"><span>Kijk mee met Dries</span></a></li><li><a href="#kijklijst"><span>Kijklijst</span></a></li><li><a href="#woorden"><span>Woordenlijst</span></a></li><li class="js-only"><a href="#werkboek"><span>Mijn werkboek</span></a></li><li><a href="#bronnen"><span>Bronnen en extra’s</span></a></li></ul>
    </div>
  </div>
</nav>
<main id="inhoud">
{body}
</main>
<div id="melding" class="melding" role="status" hidden></div>
<script>
{rd('app.js').replace('/* PRAKTIJK */',rd('praktijk.js'))}
</script>
</body>
</html>'''
open(OUT,'w',encoding='utf8').write(html); print(OUT,len(html)//1024,'KB')
