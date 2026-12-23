"""Alle YouTube-fragmenten. (id, start, einde of None, titel, maker, taal, lengte, staand)"""
import html
def sec(t):
    if t is None: return None
    p=[int(x) for x in str(t).split(':')]; return p[0]*60+p[1] if len(p)==2 else p[0]
V={
'uitschieter':('AeZf01wNNks','0:34','5:58','How to use outliers','Viewstats','Engels','5 min',0),
'mosseri':('sxizdQ2hRfk','45:45','47:00','De baas van Instagram over welke cijfers tellen','Colin and Samir','Engels','1 min',0),
'chefs':('9BHUb3WjXvw',0,None,'Where chefs eat','Freddy Eats World','Vlaams','1 min 45',1),
'barouche':('d_QCzlKFB_k',0,None,'Mijn vriendin en ik testen Barouche','Freddy Eats World','Vlaams','59 sec',1),
'massage':('FGbKrzs8NaU',0,None,'Mijn eerste massage ooit','JustJade','Vlaams','60 sec',1),
'alleen':('KcrOl99EUp0',0,None,'The art of dining alone','priscilla tina','Engels','27 sec',1),
'patat':('tkpDEj-c5iM',0,None,'Onze zoektocht naar de beste patat','Lotte, i like it a Lotte','Nederlands','25 sec',1),
'bamba':('-V9MtvqA5x4',0,None,'De beste patat: La Bamba in Zwolle','Lotte, i like it a Lotte','Nederlands','20 sec',1),
'amersfoort':('BjnwtHDN7D8',0,None,'Op zoek naar de lekkerste patatjes van Nederland','Lotte, i like it a Lotte','Nederlands','41 sec',1),
'bouw':('6OT2DsNYUCk',0,None,'De patat van ’t Bouwfrietje in Amsterdam','Lotte, i like it a Lotte','Nederlands','43 sec',1),
'speeltuin':('VMlBEsGBq68',0,None,'Wij gingen naar een superleuke speeltuin','Engeltjes Op Avontuur','Nederlands','52 sec',1),
'solo':('GTWC0E-jt6k',0,None,'Solo café date','Kanishka Sharma','zonder stem','19 sec',1),
'advertentie':('Fm1Gm6apGuw',0,None,'Advertentie: uitstaptip met kinderen','Chloé Vandenbussche','Vlaams','1 min 34',1),
'broodje':('0e0jWpLWO-k',0,None,'I flew all the way to Italy for this sandwich','Freddy Eats World','Vlaamse maker, spreekt Engels','50 sec',1),
'bologna':('9hSLhJA0KFg',0,None,'Bologna, the belly of Italy','Freddy Eats World','geen stem','28 sec',1),
'resolve':('vS9LkUfgOxA',0,None,'DaVinci Resolve: van liggend naar staand','Forty Frames Learning','Engels','58 sec',1),
'pov':('iJvQdET8aVg',0,None,'What Eating Alone at Panda Express is Like','MilosPOV','Engels, tekst in beeld','31 sec',1),
'dagjeuit':('7_5K0uJORSk',0,None,'Is een dagje uit met de kinderen nog wel betaalbaar?','LOVE de LEVE','Nederlands','29 sec',1),
'steaks':('0bWcC-kTTaA',0,None,'Beste steaks in België','Freddy Eats World','Vlaams','1 min 51',1),
'kroket':('tvBvLizBG2M',0,'0:42','De beste garnaalkroket in België','Freddy Eats World','Vlaams','2 min 35',1),
'keith':('kBtZfRqTHJA',0,None,'Fish On The Rocks taste test','Keith Lee','Engels','1 min 36',1),
'quick':('EqcdOyM622c',0,None,'This Belgian fast food is more popular than McDonald’s','Max Klymenko','Engels','60 sec',1),
'loslaten':('iU-NTo-UEUQ','9:49','14:55','Voor het eerst voor de camera: loslaten en opwarmen','de Videomakers','Nederlands','5 min',0),
'hooks':('2byPP_9F0-Q','0:43','6:59','Make your hooks impossible to skip','Kallaway','Engels','6 min',0),
'maardaardoor':('t5Z-Q1bg1tU','0:24','3:27','Maar en daardoor, volgens de makers van South Park','Kallaway','Engels','3 min',0),
'ted':('ZmNpeXTj2c4',0,None,'Tell a great story in less than 60 seconds','Jenny Hoyos, TED','Engels','4 min',0),
'iphone':('SNqbTHBsOMU',0,None,'De beste camera-instellingen op je iPhone','iPhoned','Nederlands','53 sec',1),
'raster':('fdCcpuQFXaE',0,None,'Het raster aanzetten op je iPhone','Fotografie Beginner','Nederlands','40 sec',0),
'licht':('rTooBhfcfhQ','8:34','11:32','Belichting vastzetten op je iPhone','de Videomakers','Nederlands','3 min',0),
'eten':('iOF03Wxt7pQ',0,'2:55','Drie hoeken en licht voor eten','PowerDirector','Engels','3 min',0),
'donker':('C6NZco9j5IQ',0,None,'Een avondrestaurant in Antwerpen','Marilena Poot','Nederlands','55 sec',1),
'drieshots':('CiwUx476Guw','4:45','6:30','Breed, half en dichtbij','Vanessa Lau','Engels','2 min',0),
'editskort':('vypsOKAg4EU',0,None,'Gratis monteren in Edits, van begin tot einde','Geertje Algera','Nederlands','2 min 45',1),
'dieuwke':('Vobj_oBh3mk','2:09',None,'Reels maken met CapCut op je telefoon','Dieuwke','Nederlands','10 min',0),
'stil':('J2ZCNXqXbSA','2:46','10:17','Making of silent vlogs: filmen, beeld en geluid','thisisMy’s','Engels ondertiteld, geen stem','7 min',0),
'tiktokpost':('PDbBAgT1N0U',0,None,'Je eerste TikTok posten, voor wie dat nog nooit deed','Simply Social','Engels','2 min 28',1),
'proef':('126mYrylMNw',0,None,'Het laatste scherm voor je een Reel plaatst, met proefreels','An Siebens','Vlaams','47 sec',1),
'bio':('AyezMbsBtsg',0,None,'De drie onderdelen van een Instagram-bio','Femke de Coninck','Nederlands','10 min',0),
'planpc':('wqulF3Kfjzc',0,None,'Reels inplannen op je computer','Fix Finity','Engels','2 min',0),
'plantiktok':('zaDQnC5F8ho',0,None,'TikTok inplannen met de app TikTok Studio','Nomi Rajpoot','Engels','2 min',0),
'cijfers':('t4NpCk4rImQ',0,None,'Waar vind je je cijfers op TikTok?','One Stop Solution','Engels','39 sec',1),
'proef75':('ijGh9LtBJ7U','11:40','17:45','75 proefreels in 15 dagen: wat hielp?','Modern Millie','Engels','6 min',0),
'ugcshots':('nme9oMXmq24',0,None,'Vijf shots voor elke zaak','Grow with Dinesurf','Engels, enkel tekst','14 sec',1),
'ugcportfolio':('jwfISaYL9BQ','5:55','9:24','UGC: je portfolio maken','Janna Bo','Nederlands','3 min',0),
'ugcpitch':('jwfISaYL9BQ','12:28','16:04','UGC: mailen, onderhandelen en contracten','Janna Bo','Nederlands','4 min',0),
'celine':('dtmfF-WPl8g',0,None,'Hoe verdien je écht geld als influencer?','BrandBabes met Céline Schraepen','Vlaams','54 min',0),
'wissam':('IAoYtPntmiE',0,None,'Authenticiteit als groeistrategie','BrandBabes met Wissam','Vlaams','61 min',0),
}
# hoe liep de video, afgelezen op YouTube op 23 december 2026
LOOP={
'alleen':'39.000 weergaven. Haar andere korte video’s halen meestal 500 tot 2.000. Een echte uitschieter dus.',
'barouche':'2.100 weergaven, gewoon voor dit account. Kijk naar het samenspel, niet naar het cijfer.',
'massage':'1.800 weergaven in negen dagen, gewoon voor dit account. We kozen hem om de manier van vertellen.',
'donker':'11.600 weergaven, gewoon tot iets beter dan gewoon voor dit account.',
'keith':'108.000 weergaven. Dit is een heel grote maker: leer van het ritueel, niet van het aantal.',
'speeltuin':'9.000 weergaven, gewoon voor dit account.',
'steaks':'35.000 weergaven in drie dagen.',
'kroket':'1.600 weergaven in twee maanden, gewoon voor dit account.',
'broodje':'44.600 weergaven, meer dan tien keer zijn gewone video’s.',
'pov':'215.000 weergaven, gewoon voor deze grote maker. Zijn hele kanaal draait op handen en tekst, zonder gezicht.',
'dagjeuit':'2.900 weergaven, gewoon voor dit kleine kanaal.',
'bologna':'1.750 weergaven, gewoon voor dit account.',
}
# korte Nederlandse samenvatting bij Engelstalige fragmenten
NL={
'mosseri':'Hij zegt: let als nieuwe maker op drie dingen. Hoeveel kijkers je video doorsturen, hoeveel er liken en hoelang ze kijken. Doorsturen telt vooral om mensen te bereiken die je nog niet volgen.',
'uitschieter':'Zoek bij andere makers niet hun meest bekeken video, maar de video die véél beter liep dan hun gewone video’s. Kijk wat er in idee en begin anders was. Neem dat idee over naar jouw onderwerp, niet de video zelf.',
'hooks':'Een begin moet twee dingen doen: zeggen waarover het gaat en nieuwsgierig maken. Fout één: je onderwerp komt te laat. Fout twee: je zin is verwarrend. Gebruik minder en eenvoudigere woorden.',
'maardaardoor':'De makers van South Park zetten tussen twee scènes nooit “en toen”, maar “maar” of “daardoor”. Zo volgt elk stuk uit het vorige.',
'ted':'Begin met een vraag. Laat zien dat je dichter bij het antwoord komt. Zorg dat er iets misgaat. Geef dan pas het antwoord, en stop meteen.',
'drieshots':'Film elk moment drie keer: breed zodat je de plek ziet, half alsof je erbij zit, en dichtbij voor het detail.',
'tiktokpost':'Open je profiel, tik op de plus, neem op of kies een video, tik op volgende, schrijf een bijschrift en plaats.',
'stil':'Ze maakt eerst een lijstje van beelden, zet haar camera op statief, filmt langer dan nodig, knipt op rustige momenten en neemt geluiden apart op.',
'proef75':'Heel veel proefreels posten hielp niet vanzelf. Video’s die al goed liepen, licht aangepast opnieuw plaatsen, werkte het best.',
}
P='<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="16.5" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M14.5 11.5v13l10.5-6.5z" fill="currentColor"/></svg>'
def url(i,s): return f'https://www.youtube.com/watch?v={i}'+(f'&amp;t={s}s' if s else '')
def attrs(i,s,e,st): return f'data-yt="{i}"'+(f' data-s="{s}"' if s else '')+(f' data-e="{e}"' if e else '')+(' data-st' if st else '')
def kaart(k,tekst):
    i,s,e,t,m,ta,l,st=V[k]; s,e=sec(s),sec(e)
    van=f', van {s//60}:{s%60:02d}'+(f' tot {e//60}:{e%60:02d}' if e else '') if s else (f', tot {e//60}:{e%60:02d}' if e else '')
    return f'<div class="kijk"><a class="speel" href="{url(i,s)}" target="_blank" rel="noopener" {attrs(i,s,e,st)}>{P}<span>{html.escape(t)}</span></a><p class="meta">{html.escape(m)}, {ta}, {l}{van}</p><p>{tekst}</p>'+(f'<p class="meta loopt"><strong>Zo liep hij:</strong> {LOOP[k]}</p>' if k in LOOP else '')+(f'<details class="nl"><summary>Geen Engels? Dit wordt er gezegd</summary><p>{NL[k]}</p></details>' if k in NL else '')+'</div>'
def toon(i,a,b=None,st=0,label='Toon mij'):
    a,b=sec(a),sec(b); return f'<a class="toon" href="{url(i,a)}" target="_blank" rel="noopener" {attrs(i,a,b,st)}>{P}{label}</a>'
