  // Oefening met een eigen bestand. Alleen de korte tekstnotities gaan in S.
  const film=$('#filmbeeld'), schuif=$('#schuif'), titel=$('#titelbeeld'), statusFilm=$('#filmstatus');
  let bestandURL='', frame, keuzeProef=-1;
  const proeven=$$('[data-proef]');
  function kiesProef(i){
    keuzeProef=i;
    proeven.forEach((p,n)=>{p.hidden=i!==n;$('#proefkeuze').children[n].setAttribute('aria-pressed',i===n)});
    const oud=$('#proeven .scherm-yt');
    if(oud){oud._bron.setAttribute('aria-expanded','false');oud.remove()}
  }
  proeven.forEach((p,i)=>{
    const b=d.createElement('button');b.type='button';b.textContent=p.dataset.proef;
    b.onclick=()=>kiesProef(i);$('#proefkeuze').append(b)
  });
  function stopProef(){
    cancelAnimationFrame(frame);film.pause();titel.hidden=true
  }
  function sluitFilm(tekst){
    stopProef();$('#montage').hidden=true;
    film.removeAttribute('src');film.load();
    if(bestandURL)URL.revokeObjectURL(bestandURL);
    bestandURL='';statusFilm.textContent=tekst;
  }
  $('#sluitfilm').onclick=()=>sluitFilm('Bestand gesloten. Je antwoorden blijven staan.');
  $('#film').onchange=function(){
    const f=this.files[0];if(!f)return;
    this.value='';sluitFilm('Even laden…');
    bestandURL=URL.createObjectURL(f);film.src=bestandURL;
  };
  film.onerror=()=>{if(bestandURL)sluitFilm('Dit formaat speelt hier niet af. Probeer een MP4 met H.264 of doe de oefening in je foto-app.')};
  film.onloadedmetadata=()=>{
    if(!isFinite(film.duration)||film.duration<=3){sluitFilm('Kies een opname van meer dan drie seconden.');return}
    $('#montage').hidden=false;schuif.max=Math.floor((film.duration-3)*10)/10;
    schuif.value=Math.min(+schuif.max,Math.round(film.duration/2));
    statusFilm.textContent='Schuif naar een ander begin voor B. Vergelijk daarna de twee knoppen. De tekst die je hieronder invult verschijnt bij de proef.';
    schuif.oninput()
  };
  schuif.oninput=()=>{stopProef();film.currentTime=+schuif.value;$('#tijdstip').textContent=fmt(+schuif.value)+' s'};
  function probeer(versie){
    stopProef();const start=versie==='a'?0:+schuif.value;
    film.muted=true;film.currentTime=start;titel.textContent=v('p'+versie);titel.hidden=!titel.textContent;
    function kijk(){
      if(film.ended||film.currentTime>=start+3){stopProef();return}
      frame=requestAnimationFrame(kijk)
    }
    film.play().then(kijk).catch(e=>{if(e.name!=='AbortError')statusFilm.textContent='Druk op afspelen in de speler of gebruik je foto-app.'});
  }
  film.onpause=()=>{cancelAnimationFrame(frame);titel.hidden=true};
  $('#speelA').onclick=()=>probeer('a');$('#speelB').onclick=()=>probeer('b');
  function terugkoppeling(){
    const woorden=v('pb')?v('pb').split(/\s+/).length:0;
    $('#leesproef').textContent=!woorden?'Mik voor B op één korte zin.':woorden+' woorden in B. '+(woorden>8?'Onderstreep in gedachten het ene detail dat verrast. Laat de aanloop weg en lees opnieuw.':'Kan je B rustig uitlezen vóór het beeld stopt?');
    const advies=[
      'Kies hierboven wat je zag. Dan krijg je één aanpassing om te proberen.',
      'Zet het onderwerp in het eerste beeld. Van “Is dit normaal?” naar “€8 voor vier garnalen?” Laat de vier garnalen zien. Test opnieuw zonder geluid.',
      'Bewaar je conclusie. Vervang “De lekkerste frieten van Gent” door “Ik fietste drie frituren voorbij voor deze.” Wat maakt die omweg de moeite?',
      'Begin bij je antwoord en werk terug. Toon je enkel de portie? Vraag dan “Genoeg voor twee?” in plaats van “De beste zaak van Gent?”',
      'Hou dit begin. Knip nu alle uitleg tussen de vraag en je eerste bewijs weg. Begrijpt je kijker het nog? Laat dan alleen weg wat je niet mist.'
    ];
    const i=$('[data-v=pm]').selectedIndex;
    $('#terugkoppeling').textContent=(v('pp')&&v('po')?'“'+v('pp')+'” → '+v('po')+'\n\n':'')+(advies[i]||advies[0])
  }
  $('#bewaarproef').onclick=()=>{
    if(!v('pb')){meld('Schrijf eerst je nieuwe zin bij B');$('[data-v=pb]').focus();return}
    const nr=Math.max(0,+v('b-nr')||0,...S.bonnen.map(b=>parseInt(b.nr,10)||0))+1;
    const start=bestandURL?'Vanaf '+fmt(+schuif.value)+' s · ':'';
    S.bonnen.push({nr:String(nr),'b-reeks':v('r-naam'),'b-beeld':start+proeven[keuzeProef].dataset.proef+' · proef B','b-hook':v('pb'),'b-inzet':v('pp'),'b-momenten':v('po'),'b-tekst':v('pb')});
    bewaar();bonnen();meld('Bon '+nr+' staat bij je bewaarde bonnen.')
  };

  // Alle tempo’s gebruiken dezelfde mijlpalen, met een eigen volgorde per route.
  const link=(id,t)=>'<a href="#'+id+'">'+t+'</a>';
  const opgave=link('proef','oefenronde'),controle=link('eindcontrole','eindcontrole'), meten=link('cijfercheck','Cijfercheck');
  const wegen={
    nooit:[0,'Maak de '+link('versie-a','oefenvideo A')+' over je koffie. Alleen voor jezelf. Geen account? Gebruik je gewone camera.','Kies iets dat je wekelijks doet. Bedenk twee vragen, bijvoorbeeld “Opnieuw bestellen?” en “Genoeg voor twee?”','Vijf filmpjes, met de shotlijst uit les 6.','stappen','In Edits, één stap tegelijk','Lees je tekst morgen nog eens met een fris hoofd.'],
    stil:[0,'Doe de '+link('scan','videoscan')+' met drie oude posts van hetzelfde platform. Pak de zwakste en probeer meteen een nieuw begin in de '+opgave+'. Bewaar beide versies.','Neem je best bekeken onderwerp en bedenk twee vragen voor dezelfde kijker. Vul meteen je bio in.','Film per vraag het bewijs voor je oordeel. Neem van je eerste beeld twee versies op.','gevorderd','knip één uitlegzin weg','Toon je eerste drie seconden aan een buitenstaander. Vraag wat die nu wil weten. Noteer de letterlijke woorden in de '+link('snijtafel','proef')+'.'],
    verhaal:[5,'Kies één oude trip. Zoek een mooi beeld en spreek in wat je de thuisblijvers niet vertelde. Doe de '+opgave+' met dat fragment.','Kies twee vragen voor je archief. Welke vraag past ook bij twee andere reizen?','Zoek per verhaal vijf beelden. Spreek de ontbrekende schakel in.','gevorderd','monteer in je eigen app zoals Jonas','Laat iemand de bekentenis navertellen. Mist die de kern? Schrap de mooiste maar overbodige scène.'],
    techniek:[1,'Maak '+link('versie-a','oefenvideo A')+'. Vertel in één keer wat het kostte, wat je verbaasde en of je teruggaat.','Spreek twee vaste vragen uit. Kies woorden die je ook aan tafel gebruikt.','Gebruik je '+link('opnamekaart','opnamekaart')+' per vraag. Vier keer praten en één stil detail.','live','knip met je oren','Luister zonder te kijken. Versta je de eerste zin en je oordeel niet, neem hem dan opnieuw op.'],
    durf:[3,'Lees '+link('durven','hoe je klein begint')+'. Film '+link('versie-c','oefenvideo C')+' thuis. Alleen je handen. Hou het bestand bij jou.','Kies twee vragen die je met voorwerpen kan beantwoorden. Geef je reeks een vaste kleur of beweging.','Film vijf details per vraag. Controleer reflecties en herkenbare stemmen.','stil','één geluid en één korte tekst per beeld','Doe zelf de '+link('kijkerstest','kijkerstest')+' met het geluid uit. Dek herkenbare details af. Je hoeft niets door te sturen.'],
    tijd:[4,'Film je '+link('ontbijt','ontbijt in drie beelden')+'. Al gepost? Gebruik de '+link('scan','videoscan')+' met drie oude posts. Stop na een halfuur.','Kies twee vragen die geen extra uitstap kosten. Bijvoorbeeld “Gaan we terug?” en “Wat betaalden we met vier?”','Volg de '+link('gezinskaart','gezinskaart')+'. Drie beelden per vraag. Geen tijd voor een tweede verhaal? Maak dat thuis met het bonnetje en de brooddoos.','gezin','drie beelden en drie zinnen','Begrijp je de stemming zonder uitleg? Controleer of niemand herkenbaar in beeld komt die dat niet wil.']
  };
  const fases={
    rustig:'1:init 2:mini 4:zoek 6:reeks 7:stem 8:zin 10:bon 12:film12 14:begin 15:pas 16:ijk 17:klaar 19:post1 21:maak2 22:post2 24:film3 26:maak3 27:post3 30:slot',
    gewoon:'1:init 2:zoek 3:reeks 4:stem 5:zin 6:bon 7:film12 8:maak1 9:post1 11:maak2 12:post2 14:film34 15:maak3 16:post3 17:meet 18:maak4 19:post4 21:kies 22:film56 23:samen5 25:samen6 27:top7 29:zaak 30:slot',
    stevig:'1:init 2:zoek 3:reeks 4:stem 5:zin 6:bon 7:film12 8:maak1 9:post1 10:maak2 11:dubbel 13:samen3 14:meet 15:samen4 17:kies 18:film56 19:samen5 20:duo 21:samen6 22:film78 23:samen7 25:samen8 27:top9 29:zaak 30:slot'
  };
  const taken=$$('.tempo li[data-dag]');
  taken.forEach(li=>{li.basis=$('.taak',li).innerHTML});
  function dagTaak(li){
    const r=S.route,a=wegen[r],tempo=li.closest('.tempo').dataset.tempo,kal=Object.fromEntries(fases[tempo].split(' ').map(x=>x.split(':')));
    if(!Array.isArray(a))return li.basis;
    const rust=tempo==='rustig',arch=r==='verhaal',t=kal[li.dataset.dag];
    const taak=arch?({reeks:'stem',stem:'reeks'}[t]||t):t;
    const nr=taak.slice(-1),eerste=r==='nooit',gezin=r==='tijd',stil=r==='durf',live=r==='techniek';
    const mon=link(a[4],'Les 7 · '+a[5]);
    const samen=link('nakijk','meekijker')+' of '+link('kijkerstest','test alleen');
    const feedback='Controleer met je '+samen+'. '+a[6];
    const toets=experimenten[v('g-keuze')];
    const proef=typeof toets==='string'?toets:'Herhaal één verbetering. '+link('werkpunt','Kies je proef')+'.';
    const start=+li.dataset.dag;
    const bezoek=r==='stil'?' '+link('bezoek','Ga tien minuten op bezoek')+' bij vijf kleine accounts.':'';
    const post=n=>'Doe de '+controle+'. '+(r==='durf'?'Kies zelf wie mag kijken. ':'')+'Post aflevering '+n+'. '+(['','Stel één keuzevraag. Noteer de eerste echte reactie.','Antwoord gericht. Geen reacties? '+link('nulreacties','Probeer dit')+'.','Gebruik één vraag van een kijker of je eigen twijfel voor het vervolg.','Verwijs naar de vorige test.','Zeg welke plek hierna komt.','Vraag wat je volgende keer moet vergelijken.','Nodig een kijker uit om de volgende plek te kiezen.','Noem de volgende test.'][n]||'Vraag welke plek nog ontbreekt.')+bezoek;
    function filmTaak(nn){
      const wat={12:'1 (A) en 2 (B)',34:'3 (B) en 4 (A)',56:'5 en 6 met je gekozen vraag',78:'7 en 8 met dezelfde vraag',3:'3 met de vraag die vlotter ging'}[nn];
      if(eerste&&nn==='12')return 'Film alleen voor vraag A. Vijf keer acht seconden, met de '+link('shots','shotlijst')+': 1 blikvanger, 2 inzet, 3 moment, 4 wending, 5 oordeel. Voor B gebruik je thuis dezelfde beelden met een andere vraag.';
      if(live&&nn==='12')return 'Neem aflevering 1 (A) en 2 (B) op, elk '+link('eenkeer','in één keer')+'. Hou je aan drie steekwoorden.';
      if(live)return 'Neem je '+link('opnamekaart','opnamekaart')+' mee en film '+wat+'. Vier korte stukjes per aflevering.';
      if(gezin&&nn==='3')return 'Film aflevering 3 in drie beelden. Neem de vraag die vlotter ging. '+link('gezinskaart','Bekijk de kaart')+'.';
      if(stil)return 'Film '+wat+'. '+link('steun','Zet je telefoon stabiel')+' en controleer je kader. '+a[3];
      return (arch?'Kies volgens het '+link('archiefplan','archiefplan')+' materiaal voor ':'Film ')+wat+'. '+a[3]+(+nn>=56?' Gebruik een kijkerstip of een vraag uit je eigen omgeving.':'')
    }
    const les=n=>link('les-'+n,'Les '+n);
    const takenlijst={
      init:(eerste?'':link('nulmeting','Noteer je startcijfers')+'. ')+a[1]+(!rust&&r==='nooit'?' '+link('installeren','Installeer Edits.'):''),
      app:eerste?link('account','Maak je TikTok-profiel')+' als dat nog nodig is. '+link('installeren','Installeer Instagram en Edits')+'. Controleer op je profiel of je oefenvideo privé staat.':arch?'Zet je gekozen beelden in één map.':r==='stil'?'Bewaar je oude versie en noteer de kijktijd.':link('installeren','Installeer je montage-app')+'. Al klaar? Open een proefproject.',
      ijk:link('ijken','IJk je oog')+' op drie echte video’s. Bekijk, geef punten, vergelijk. Kan in de zetel.',
      mini:live?'Kijk je oefenvideo terug. '+link('zelffilmen','Zet je recht')+' en neem hem één keer opnieuw op. Dat is meteen je eerste afgewerkte video. '+link('installeren','Installeer daarna Edits')+', voor je ondertitels.':
        arch?'Zet vijf archiefbeelden achter elkaar, tien seconden samen, en exporteer staand. Je gekozen beelden zet je in één map.':
        r==='stil'?'Maak de herwerkte versie van je zwakste video af. Zelfde beelden, nieuwe volgorde. Exporteer.':
        link('installeren','Installeer Edits')+' en maak je '+link('mini','eerste montage van tien seconden')+'.'+(stil?' Alleen handen in beeld, en je post niets.':''),
      begin:live?link('eenkeer','Les 7 · zonder montage')+'. Kijk je opnames terug en kies per vraag de levendigste. Is er geen goede bij, neem er dan nu één opnieuw op.':
        arch?'Spreek aflevering 1 in. Leg je stem op een lege tijdlijn, zonder beeld. Hoor je al een verhaal?':
        mon+'. Alleen '+(gezin?'stap 1 en 2':stil?'stap 1 tot 3':'stap 1 tot 3')+(gezin?': je drie filmpjes in volgorde, wiebelen eraf.':stil?': filmpjes in volgorde, knippen, per filmpje één geluid.':': filmpjes in volgorde van hun nummer, grof knippen, inspreken. Rommelig mag.')+' Stop dan.',
      pas:live?'Zet in Edits je eerste zin en ondertitels op aflevering 1. '+link('eenkeer','Vier stappen, met beeld')+'.':
        arch?'Leg je beelden onder je stem. Schrap het mooiste beeld dat niets vertelt.':
        mon+'. '+(gezin?'Stap 3: spreek je drie zinnen in, als het stil is in huis.':stil?'Stap 4 en 5: één zin per filmpje, altijd op dezelfde plaats.':'Alleen stap 4. Leg je scherm naast de tekening van de tijdlijn. Klopt het bij drie van de vijf zinnen, dan is het goed genoeg.'),
      klaar:(live?'Lees je ondertitels nog één keer na en exporteer. ':arch?'Haal de muziek weg vóór je laatste zin. Exporteer. ':mon+'. '+(gezin?'Stap 4 en 5':stil?'Stap 6 en 7':'Stap 5, 6 en 8')+', dan is hij af. ')+feedback,
      zoek:rust?link('lokaal','Les 1 · kies je plek')+'. Bekijk één voorbeeld. Noteer voor wie die plek nu interessant is.':link('lokaal','Les 1 · kies je plek')+'. Doe het '+link('kijkonderzoek','kijkonderzoek')+' met drie lokale video’s. Bewaar één onbeantwoorde vraag.',
      reeks:link('belofte','Les 2 · je reeks')+' · '+a[2],
      stem:link(arch?'draad':'interview','Les 3 · je stem')+' · '+(arch?'Zoek de '+link('draad','draad in je archief')+'. Schrijf de bekentenis letterlijk op.':r==='durf'?'Schrijf de zin die je naar een vriend zou sturen. Gebruik hem als tekst.':'Vertel wat je tegenviel. Bewaar één zin die je nergens anders hoort.'),
      zin:link('beginzin','Les 4 · je begin')+' · '+(r==='stil'?'Herlees je proef B. Schrijf nu twee openingen voor je nieuwe video.':'Doe de '+opgave+'. Bewaar je sterkste begin.')+' Test zonder geluid.'+(rust?'':' '+link('ijken','IJk daarna je oog')+' op drie echte video’s.'),
      bon:link('bouwstenen','Les 5 · opbouw')+' · Maak twee '+link('draaibon','draaibonnen')+' voor dezelfde plek, één per vraag. '+(r==='techniek'?'Drie vakjes volstaan.':r==='tijd'?'Noteer per bon drie beelden.':'Eindig elk verhaal met je eigen oordeel.'),
      af:link('ijken','IJk eerst je oog')+' op drie echte video’s. '+(live?'Kies je beste opname voor aflevering 1. ':'Werk aflevering 1 af en exporteer. ')+feedback,
      dubbel:post(2)+' '+filmTaak('34'),
      meet:link('cijfercheck','Les 9 · meet na 48 uur')+'. Vul nu aflevering 1 en 2 in. Noteer ook je profielbezoeken deze week. Wacht met beslissen.',
      kies:meten+' · Vul 3 en 4 na 48 uur aan. Kies A of B. Bij weinig gegevens kies je wat het vlotst ging. '+link('werkpunt','Kies je proef voor 5, 6 en 7')+'.',
      duo:'Vraag een kleine maker uit de buurt om dezelfde plek te testen. Geen antwoord? Vergelijk zelf twee bezoeken.',
      zaak:['nooit','tijd'].includes(r)?'Bewaar je drie beste voorbeelden in een map. Bekijk de '+link('regels','regels voor reclame')+'.':les(10)+' · Vul je '+link('deal','prijsvoorstel')+' in. Plan de drie taken apart. Mail pas na drie keer minstens 8/12 en één externe beoordeling.',
      slot:'Laat je '+samen+' nog eens oordelen. '+meten+' · '+(rust?'Vergelijk je eerste drie openbare video’s zodra ze elk 48 uur online staan. Kies één volgende proef. ':link('resultaten','Bespreek je drie tests')+'. ')+'Leg je eerste en laatste montage naast elkaar. '+link('dag30','Kies je volgende stap')+'.'
    };
    if(taak==='film56')return filmTaak('56')+' '+proef;
    if(taak==='film78')return filmTaak('78')+' Hou voor 7 nog dezelfde proef.';
    if(taak.startsWith('film'))return (taak==='film12'&&!arch?les(6)+' · ':'')+filmTaak(taak.slice(4));
    if(taak.startsWith('maak')||taak.startsWith('samen')){
      const vaardigheid=[
        '',gezin?'Zet de drie beelden in de goede volgorde. Stop na stap 2.':stil?'Kies vijf geluiden en typ vijf korte zinnen.':rust?'Volg stap 1 en 2. Bewaar je project.':'Laat je eerste beeld beginnen op je eerste woord.',
        eerste?'Maak een nieuw project met dezelfde beelden. Beantwoord nu vraag B.':gezin?'Laat het bonnetje het antwoord geven.':stil?'Zet elke zin op dezelfde hoogte.':'Laat de knip precies op het volgende woord vallen.',
        gezin?'Maak de stemming ook zonder geluid duidelijk.':'Haal één herhaling weg. Laat het echte geluid even alleen horen.',
        'Test een tel stilte vóór je oordeel.',proef,proef+' '+link('resultaten','Meet ook 5 na 48 uur')+'.',proef+' '+link('resultaten','Meet 6 na 48 uur')+'.','Maak een vervolg op de bruikbaarste vraag.'
      ];
      const werk=live&&+nr>2?'Aflevering '+nr+'. '+link('live','Les 7 · vier stukjes aan elkaar')+'. Knip met je oren. '+(nr==='3'?'De eerste keer, dus neem je tijd.':vaardigheid[nr]):live?link('eenkeer','Les 7 · zonder montage')+' · Kijk opname '+nr+' terug. '+(['','Begint je eerste zin meteen?','Is je oordeel helder?','Lees je de tekst zonder geluid?'][nr]||vaardigheid[nr]):'Aflevering '+nr+'. '+mon+'. '+vaardigheid[nr];
      return werk+' '+(nr==='3'||(nr==='1'&&!rust)?feedback+' ':'')+(taak.startsWith('samen')?post(nr):'')
    }
    if(taak.startsWith('post'))return (nr==='1'?link('plaatsen','Les 8 · zo post je')+'. ':'')+post(nr)+(nr==='1'?' '+link('eerstepost','Lees wat je nu mag verwachten')+'.':'');
    if(taak.startsWith('top'))return (nr==='7'?'Maak een variant op je beste video, met beelden die je al hebt. ':'Maak je tussenstand met oude beelden. ')+(nr==='7'?proef+' '+link('resultaten','Meet 6 na 48 uur')+'. ':'')+'Doe de '+controle+'. Post aflevering '+nr+' en kondig de volgende test aan.';
    return takenlijst[taak]||li.basis
  }
  function zetTaken(wissel=true){
    taken.forEach(li=>{$('.taak',li).innerHTML=dagTaak(li)});
    if(wissel)kiesProef(Array.isArray(wegen[S.route])?wegen[S.route][0]:0);
  }
  $('[data-v=g-keuze]').addEventListener('change',()=>{zetTaken(false);nu()});
  function nu(){
    const items=$$('.tempo.aan li[data-dag]'),volgende=items.find(li=>!$('input',li).checked);
    const klaar=items.filter(li=>$('input',li).checked).length;
    const titel=$('.routes .route.aan h3');
    const inhoud=volgende?'<p class="meta">'+$('.dag',volgende).textContent+' · '+$('.meta',volgende).textContent+'</p><p>'+$('.taak',volgende).innerHTML+'</p>':'<p>Je plan is af. '+link('maand2','Ga naar maand twee')+'.</p>';
    $$('.nu-taak').forEach(box=>{
      box.hidden=box.id!=='vandaag'&&!titel;
      box.innerHTML='<h2>'+(titel?titel.textContent:'Mijn volgende taak')+'</h2><progress aria-label="Afgewerkte taken" value="'+klaar+'" max="'+items.length+'"></progress>'+inhoud;
      const kn=d.createElement('div');kn.className='knoppen';
      if(box.id!=='vandaag')kn.innerHTML='<a class="knop klein" href="#vandaag">Open mijn dagplan</a>';
      else if(volgende){
        const knop=d.createElement('button');knop.className='knop klein';knop.textContent='Dag '+volgende.dataset.dag+' klaar';
        knop.onclick=()=>{$('input',volgende).click();$('#vandaag').focus();meld('Afgevinkt. Je kan dit in het weekoverzicht ongedaan maken.')};
        kn.append(knop)
      }
      box.append(kn)
    })
  }

  function voorstel(){
    const get=(k,standaard)=>v('dl-'+k)?lees(v('dl-'+k),true):standaard;
    const n=get('n',2),uren=get('u',4),tarief=get('pr',30),kosten=get('k',0);
    const ok=Number.isSafeInteger(n)&&n>0&&uren>0&&tarief>0&&kosten>=0&&Number.isFinite(uren*tarief+kosten)&&!['n','u','pr','k'].some(k=>v('dl-'+k).includes('%'));
    $('#kopieprijs').hidden=!ok;
    if(!ok){$('#prijs').textContent='Gebruik een positief geheel aantal filmpjes, uren en uurprijs boven nul en kosten vanaf nul.';return}
    const werk=Math.round(Math.max(50*n,uren*tarief)*100),gebruik=15*Math.min(n,2)+10*Math.max(0,n-2);
    const euro=x=>'€'+x.toLocaleString('nl-BE',{maximumFractionDigits:2});
    const totaal=werk+gebruik*100+Math.round(kosten*100);
    $('#prijs').textContent=[
      'Voorstel voor '+(v('dl-zaak')||'[zaak]')+' · '+(v('dl-idee')||'[doel en idee]'),
      n+' afgewerkte '+(n===1?'video':'video’s')+' van 15–20 seconden, één correctieronde. Levering op '+(v('dl-datum')||'[datum]')+'.',
      'Productie '+euro(werk/100)+' · kosten '+euro(kosten)+' · gebruik '+euro(gebruik)+'.',
      'Totaal '+euro(totaal/100)+' [btw-vermelding].',
      'Zes maanden vanaf levering op jullie eigen '+(v('dl-platform')||'Instagram')+', alleen gewone posts. Daarna offline tenzij schriftelijk verlengd. Betaalde advertenties, ruwe beelden, exclusiviteit en publicatie via mijn account zijn niet inbegrepen.'
    ].join('\n')
  }

  const experimenten={
    zicht:'Zet de lokale aanleiding vooraan. Noteer waar kijkers vandaan komen.',
    begin:'Begin met actie. Noteer het percentage na drie seconden.',
    midden:'Knip één uitlegzin weg. Noteer het bekeken deel.',
    bewaar:'Toon de totaalprijs. Tel deelacties en bewaaracties.',
    reactie:'Laat twee keuzes zien. Tel de kijkers die echt antwoorden.',
    profiel:'Toon de volgende test. Noteer je profielbezoeken.',
    volg:'Hou je nieuwe bioregel vast. Volg bezoeken en nieuwe volgers.'
  };
  function groeiproef(){
    const keuze=v('g-keuze');
    $$('[data-probeer]').forEach(p=>p.hidden=!!keuze&&p.dataset.probeer!==keuze);
    $('#proefbevestiging').textContent=keuze?'Je keuze staat bij de testdagen in Mijn plan. In het rustige tempo test je dit in maand twee.':'';
    const drie=k=>/^\d+\s*,\s*\d+\s*,\s*\d+$/.test(v(k))?v(k).split(',').map(Number):null;
    const a=drie('g-voor'),b=drie('g-na'),som=x=>x.reduce((s,n)=>s+n,0);
    $('#uitslag').textContent=a&&b?'Eerst '+som(a)+' antwoorden, nu '+som(b)+', verdeeld over '+b.filter(Boolean).length+' van de drie posts. '+(!som(b)?'Doe de test met twee mensen hieronder.':b.filter(Boolean).length===1?'Herhaal die ene keuze met een ander voorbeeld.':som(b)>som(a)?'Probeer dezelfde aanpak nog drie keer.':'Geen toename in totaal. Kijk welke vraag een bruikbaar antwoord kreeg en werk daarmee verder.'):'Vul voor beide periodes drie aantallen in met komma’s ertussen. Laat onbekende resultaten leeg tot je ze hebt.';
  }
