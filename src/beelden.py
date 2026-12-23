B='#2334c4';D='#18258f';G='#ffe45e';R='#ffc9d9';I='#171b46';W='#fff'
L=f'fill="none" stroke="{B}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"'
def svg(vb,inh,label,extra=''): return f'<svg viewBox="{vb}" role="img" aria-label="{label}"{extra}>{inh}</svg>'
def rooster(x,y,w,h): return ''.join(f'<path d="M{x+w*i/3} {y}V{y+h}M{x} {y+h*i/3}H{x+w}" stroke="{B}" stroke-width="1" opacity=".35"/>' for i in(1,2))
def tel(inh,label,bg=W): return svg('0 0 180 320',f'<rect x="2" y="2" width="176" height="316" rx="16" fill="{bg}" stroke="{B}" stroke-width="3"/>{inh}',label)
def bord(cx,cy,r=52): return f'<ellipse cx="{cx}" cy="{cy}" rx="{r}" ry="{r*.36}" fill="{W}" stroke="{B}" stroke-width="3"/><path d="M{cx-r*.5} {cy-4}h{r}v-{r*.34}h-{r}z" fill="{G}" stroke="{B}" stroke-width="3" stroke-linejoin="round"/>'
def hoofd(cx,cy,r,mond='lach',kleur=G):
    m={'lach':f'M{cx-r*.4} {cy+r*.3}q{r*.4} {r*.35} {r*.8} 0','stil':f'M{cx-r*.35} {cy+r*.4}h{r*.7}','o':f'M{cx} {cy+r*.28}a{r*.16} {r*.2} 0 1 0 .1 0z'}[mond]
    return f'<g {L}><path d="M{cx-r*1.5} {cy+r*2.3}q0-{r*1.1} {r*1.5}-{r*1.1}t{r*1.5} {r*1.1}" fill="{R if kleur==G else G}"/><circle cx="{cx}" cy="{cy}" r="{r}" fill="{kleur}"/><path d="{m}"/></g><circle cx="{cx-r*.35}" cy="{cy-r*.12}" r="{r*.08}" fill="{B}"/><circle cx="{cx+r*.35}" cy="{cy-r*.12}" r="{r*.08}" fill="{B}"/>'
def vork(x,y): return f'<g {L}><path d="M{x} {y}v34q0 12 10 12t10-12V{y}M{x+10} {y}v110"/></g>'
FOUT=svg('0 0 220 260',f'<g transform="translate(55 10)"><rect width="110" height="195" rx="10" fill="{W}" stroke="{B}" stroke-width="3"/>{rooster(0,0,110,195)}<clipPath id="k1"><rect x="2" y="2" width="106" height="191" rx="8"/></clipPath><g clip-path="url(#k1)"><g transform="rotate(-14 55 120)"><path d="M-30 130H150V260H-30z" fill="{R}"/><path d="M-30 130H150" stroke="{B}" stroke-width="3"/>{bord(104,146,44)}</g></g></g><path d="M92 226l36 26M128 226l-36 26" stroke="#c8102e" stroke-width="5" stroke-linecap="round"/>','Scheef beeld: de tafelrand loopt schuin en het bord valt half uit beeld')
GOED=svg('0 0 220 260',f'<g transform="translate(55 10)"><rect width="110" height="195" rx="10" fill="{W}" stroke="{B}" stroke-width="3"/><clipPath id="k2"><rect x="2" y="2" width="106" height="191" rx="8"/></clipPath><g clip-path="url(#k2)"><path d="M0 130H110V200H0z" fill="{R}"/><path d="M0 130H110" stroke="{B}" stroke-width="3"/>{bord(55,142,42)}</g>{rooster(0,0,110,195)}</g><path d="M90 240l14 12 28-28" fill="none" stroke="{B}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>','Recht beeld: de tafelrand valt samen met een rasterlijn en het bord staat in het midden')
tk=lambda x,y,w=90:f'<rect x="{x}" y="{y}" width="{w}" height="24" rx="4" fill="{B}"/><path d="M{x+10} {y+12}h{w-20}" stroke="{W}" stroke-width="4" stroke-linecap="round"/>'
KADER1=tel(rooster(2,2,176,316)+hoofd(84,110,40)+tk(36,214),'Je hoofd staat groot in beeld met de ogen op een derde. De tekst staat onder je kin.')
KADER2=tel(f'<path d="M4 200H176V302q0 14-14 14H18q-14 0-14-14z" fill="{R}"/>{bord(88,190,58)}<clipPath id="k3"><rect x="16" y="44" width="62" height="84" rx="10"/></clipPath><rect x="16" y="44" width="62" height="84" rx="10" fill="{W}"/><g clip-path="url(#k3)">{hoofd(47,82,19)}</g><rect x="16" y="44" width="62" height="84" rx="10" fill="none" stroke="{B}" stroke-width="3"/>','Het bord vult het scherm. Jij staat klein in een kader linksboven.')
KADER3=tel(f'<path d="M4 160H176V302q0 14-14 14H18q-14 0-14-14z" fill="{R}"/><path d="M3 160H177" stroke="{B}" stroke-width="3"/>{bord(90,100,56)}<clipPath id="k4"><rect x="4" y="161" width="172" height="155" rx="14"/></clipPath><g clip-path="url(#k4)">{hoofd(90,218,32,"o",G)}</g>','Het scherm is in twee. Boven het bord, onder jij die proeft.')
def nr(x,y,n): return f'<circle cx="{x}" cy="{y}" r="11" fill="{I}"/><text x="{x}" y="{y+5}" text-anchor="middle" font-family="Sofia Sans,sans-serif" font-weight="700" font-size="14" fill="{W}">{n}</text>'
kn=lambda x,t:f'<rect x="{x}" y="372" width="52" height="40" rx="5" fill="{W}" stroke="{B}" stroke-width="2"/><text x="{x+26}" y="396" text-anchor="middle" font-family="Sofia Sans,sans-serif" font-size="11.5" fill="{D}">{t}</text>'
SCHERM=svg('0 0 260 430',f'<rect x="2" y="2" width="256" height="426" rx="20" fill="#eef0ff" stroke="{B}" stroke-width="3"/><rect x="82" y="40" width="96" height="170" rx="6" fill="{R}" stroke="{B}" stroke-width="2.5"/>{bord(130,150,34)}{tk(92,64,76)}<rect x="186" y="14" width="60" height="22" rx="5" fill="{B}"/><text x="216" y="29.500" text-anchor="middle" font-family="Sofia Sans,sans-serif" font-size="11.5" fill="{W}">Exporteer</text>'
 +''.join(f'<rect x="{14+i*46}" y="232" width="44" height="36" rx="4" fill="{[G,W,R,W,G][i]}" stroke="{B}" stroke-width="2"/>' for i in range(5))
 +f'<path d="M106 222V354" stroke="#c8102e" stroke-width="3"/><rect x="14" y="276" width="228" height="20" rx="4" fill="{B}"/><path d="M22 286h6l3-6 4 12 4-9 3 3h10l3-6 4 12 4-9 3 3h14l3-6 4 12 4-9 3 3h20l3-6 4 12 4-9 3 3h14l3-6 4 12 4-9 3 3h26" fill="none" stroke="{W}" stroke-width="1.6"/><rect x="14" y="303" width="66" height="18" rx="4" fill="{G}" stroke="{B}" stroke-width="2"/><rect x="14" y="328" width="228" height="18" rx="4" fill="{W}" stroke="{B}" stroke-width="2" stroke-dasharray="26 3"/>'
 +kn(14,'Splitsen')+kn(72,'Spraak')+kn(130,'Tekst')+kn(188,'Bijschr.')
 +nr(26,232,1)+nr(72,268,2)+nr(98,412,3)+nr(196,232,4)+nr(150,268,5)+nr(156,412,6)+nr(214,412,7)+nr(180,26,8),
 'Schets van een montagescherm met cijfers. Bovenaan je video en de knop exporteren, in het midden de tijdlijn met vijf beelden, je stem, tekst en ondertitels, onderaan de knoppen Splitsen, Spraak, Tekst en Bijschriften.',' class="scherm"')
# scenes 180x320
def sc(inh,bg): return f'<svg viewBox="0 0 180 320" aria-hidden="true"><rect width="180" height="320" fill="{bg}"/>{inh}</svg>'
gevel=f'<path d="M0 250H180V320H0z" fill="{W}"/><g {L}><path d="M24 110H156V250H24z" fill="{W}"/><path d="M16 110H164L152 82H28z" fill="{G}"/><path d="M44 250V170H82V250" fill="{R}"/><rect x="98" y="150" width="42" height="48" fill="#eef0ff"/><path d="M0 250H180"/></g>'
tafel=f'<path d="M0 215H180V320H0z" fill="{W}"/><path d="M0 215H180" stroke="{B}" stroke-width="3"/>'
pizza=f'<g {L}><circle cx="90" cy="196" r="56" fill="{G}"/><circle cx="90" cy="196" r="44"/></g>'+''.join(f'<circle cx="{x}" cy="{y}" r="7" fill="#c8102e"/>' for x,y in((72,180),(104,176),(92,204),(68,210),(114,206)))
def lijst(r): return f'<g {L}><rect x="22" y="80" width="136" height="150" rx="4" fill="{D}"/></g>'+''.join(f'<text x="36" y="{114+i*32}" font-family="Kalam,cursive" font-size="17" fill="{c}">{t}</text>' for i,(t,c) in enumerate(r))
kaart=f'<g {L}><rect x="42" y="80" width="96" height="140" rx="4" fill="{W}"/><path d="M58 108h64M58 128h50M58 148h64M58 168h44M58 188h58"/></g>'
damp=f'<path d="M66 140q-10-14 0-28t0-28M92 134q-10-14 0-28t0-28M118 140q-10-14 0-28t0-28" {L} opacity=".6"/>'
STERK=[(3,sc(tafel+bord(90,226,66)+damp+vork(120,96),G),'€19 voor lasagne, Mechelen','“€19 voor lasagne. Oké, we zullen zien.”','Er gebeurt meteen iets. Je kent het onderwerp, de prijs, de stad en haar twijfel. Eén vraag blijft open: is ze het waard?'),
(5,sc(lijst([('1. Rita, €12',W),('2. De Klok',W),('3. Nonna',W),('4. ?',G)]),R),'Te kloppen: Rita','“Op mijn krijtbord staat de lasagne van Rita al een jaar op één. Die kost twaalf euro.”','De inzet: er valt iets te winnen. Wie nieuw is, ziet meteen dat dit een reeks is.'),
(6,sc(tafel+f'<g transform="translate(90 226) scale(1.7) translate(-90 -226)">{bord(90,226,62)}</g>',R),'Luister','(alleen het kraken van de korst)','Eén keer niets zeggen. Het echte geluid doet meer dan het woord “krokant”.'),
(6,sc(hoofd(90,140,50,'stil'),W),'…','“Oké. Sorry, Rita.”','Eerst de reactie, dan pas de mening. Ze zegt niet “lekker”, je ziet het.'),
(8,sc(f'<path d="M0 230H180V320H0z" fill="{W}"/><path d="M0 230H180" stroke="{B}" stroke-width="3"/><g {L}><path d="M58 88q-14-34 16-34 16-18 32 0 30 0 16 34z" fill="{W}"/></g>'+hoofd(90,130,40,'lach',R),G),'De kok','“Maar toen kwam de kok uit de keuken. Het was de broer van Rita.”','De wending, met het woord “maar”. Wie wou doorscrollen, blijft nu.'),
(6,sc(lijst([('1. Rita, €12',G),('1. Haar broer, €19',G),('2. De Klok',W),('3. Nonna',W)]),W),'Zelfde recept','“Zelfde recept van dezelfde oma. Alleen zeven euro duurder. Rita weet nog van niets.”','Het bord verandert, en er is iets om door te sturen: iedereen kent wel een Rita.'),
(4,sc(gevel+hoofd(132,206,22,'lach'),R),'Wie maakt jouw beste?','“Ga ik terug? Ja. Naar Rita. Wie maakt jouw beste lasagne?”','Eén vraag die je in drie woorden beantwoordt. De kijker wordt de volgende aflevering.')]
ZWAK=[(5,sc(gevel,R),'Vlog 12','“Hey allemaal, vandaag zijn we nog eens gaan eten.”','Vijf seconden weg en je weet nog niets. Veel kijkers zijn al verder.'),
(6,sc(kaart,G),'','“Het is hier heel gezellig, echt een aanrader.”','Het oordeel komt vóór het bewijs. Waarom zou je nu nog kijken?'),
(7,sc(tafel+bord(90,226,60),R),'','“Ik nam de lasagne en Tom nam de pizza.”','En toen, en toen. Het bord staat stil en er staat niets op het spel.'),
(7,sc(tafel+f'<ellipse cx="90" cy="226" rx="60" ry="21" fill="{W}" stroke="{B}" stroke-width="3"/>',G),'','“Alles was superlekker.”','Er verandert niets tussen het begin en het einde. Je kan dit op elke video plakken.'),
(5,sc(hoofd(90,150,46,'lach'),R),'Volg voor meer!','“Volg mij voor meer!”','Meer wat? Er is geen reden om terug te komen en niets om op te antwoorden.')]
def speler():
    o='<div class="speler" id="speler"><div class="filters js-only" role="group" aria-label="Kies een versie" style="margin-top:0"><button type="button" data-versie="zwak">Het verslag</button><button type="button" data-versie="sterk">Het verhaal</button></div>'
    for k,naam,S in(('zwak','Het verslag, 30 seconden',ZWAK),('sterk','Het verhaal, 38 seconden',STERK)):
        o+=f'<h3>{naam}</h3><ol class="scenes" data-versie="{k}">'; t=0
        for d,s,txt,stem,w in S:
            o+=f'<li data-d="{d}"><div class="frame">{s}'+(f'<b>{txt}</b>' if txt else '')+f'<span>{stem}</span></div><div class="uitleg"><p class="s">{t}–{t+d} s</p><p class="stem">{stem}</p><p>{w}</p></div></li>'; t+=d
        o+='</ol>'
    return o+'<div class="bediening js-only"><div class="balkje" aria-hidden="true"></div><div class="knoppen"><button type="button" class="knop" id="sp-speel">Speel af</button><button type="button" class="knop licht" id="sp-terug">Vorige</button><button type="button" class="knop licht" id="sp-verder">Volgende</button></div></div></div>'

def _tl():
    X=78; o=''; ty=lambda x,y,t,w=400,a='start',c=I:f'<text x="{x}" y="{y}" font-family="Sofia Sans,sans-serif" font-weight="{w}" font-size="13" fill="{c}" text-anchor="{a}">{t}</text>'
    K=[G,W,R,W,G]
    def rij(y,br,h=26):
        x=X;u=''
        for i,b in enumerate(br): u+=f'<rect x="{x}" y="{y}" width="{b-2}" height="{h}" rx="3" fill="{K[i]}" stroke="{B}" stroke-width="2"/>'+ty(x+b/2-1,y+18,str(i+1),700,'middle'); x+=b
        return u
    def stem(y,br):
        x=X;u=''
        for i,b in enumerate(br): u+=f'<rect x="{x}" y="{y}" width="{b-6}" height="16" rx="3" fill="{B}"/>'+ty(x+b/2-3,y+12.5,f'zin {i+1}',400,'middle',W); x+=b
        return u
    v=[46,60,66,66,56]
    o+=ty(0,22,'Stap 1',700)+rij(6,[64]*5)
    o+=ty(0,72,'Stap 2',700)+rij(56,[56,62,68,68,58])
    o+=ty(0,122,'Stap 3',700)+rij(106,[56,62,68,68,58])+stem(136,v)
    o+=ty(0,184,'Stap 4',700)+rij(168,v)+stem(198,v)
    o+=ty(0,246,'Stap 6, 7',700)+rij(230,v)+stem(260,v)+f'<rect x="{X}" y="282" width="44" height="16" rx="3" fill="{G}" stroke="{B}" stroke-width="2"/>'+ty(X+22,294.5,'tekst',400,'middle')+f'<rect x="{X}" y="304" width="292" height="16" rx="3" fill="{W}" stroke="{B}" stroke-width="2" stroke-dasharray="20 3"/>'+ty(X+146,316.5,'ondertitels',400,'middle')
    x=X
    for b in v[:-1]:
        x+=b; o+=f'<path d="M{x-2} 164V220" stroke="#c8102e" stroke-width="1.5" stroke-dasharray="3 3"/>'
    return svg('0 0 402 326',o,'Vijf tekeningen van je tijdlijn onder elkaar. Na stap 1 staan er vijf even lange filmpjes. Na stap 2 zijn ze korter. Na stap 3 ligt je stem eronder, maar de filmpjes eindigen op andere plaatsen dan je zinnen. Na stap 4 eindigt elk filmpje precies waar een zin eindigt. Na stap 7 komen er tekst en ondertitels bij.',' class="tijdbeeld"')
TIJDBEELD=_tl()
