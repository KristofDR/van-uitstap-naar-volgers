(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var $=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var SL='uitstap-volgers-v1',S={},opslag=true;
  try{S=JSON.parse(localStorage.getItem(SL)||'{}')||{};localStorage.setItem(SL+'-t','1');localStorage.removeItem(SL+'-t')}catch(e){opslag=false;S={}}
  function normaal(o){o=o&&typeof o==='object'&&!Array.isArray(o)?o:{};['v','c','af'].forEach(function(k){if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}});Object.keys(o.v).forEach(function(k){o.v[k]=o.v[k]==null?'':String(o.v[k])});['cijfers','bonnen','bord'].forEach(function(k){o[k]=Array.isArray(o[k])?o[k].filter(function(x){return x&&typeof x==='object'}):[]});o.bonnen.forEach(function(b){Object.keys(b).forEach(function(k){b[k]=String(b[k])})});o.cijfers.forEach(function(c){c.naam=String(c.naam||'Video');['views','kijk','tijd','duur','stuur','bewaard','react','volg'].forEach(function(k){var x=typeof c[k]==='number'&&isFinite(c[k])&&c[k]>=0;c[k]=x?c[k]:null})});o.bord=o.bord.map(function(b){return{t:String(b.t||''),s:Math.min(4,Math.max(0,parseInt(b.s,10)||0))}}).filter(function(b){return b.t});['route','tempo','start','app'].forEach(function(k){if(typeof o[k]!=='string')delete o[k]});if(o.licht){o.tempo=o.tempo||'rustig';delete o.licht}return o}
  S=normaal(S);
  function bewaar(){if(!opslag)return;try{localStorage.setItem(SL,JSON.stringify(S))}catch(e){opslag=false;$('#geen-opslag').hidden=false}}
  if(!opslag)$('#geen-opslag').hidden=false;

  /* melding */
  var mt;function meld(t){var m=$('#melding');m.textContent=t;m.hidden=false;clearTimeout(mt);mt=setTimeout(function(){m.hidden=true},2600)}
  function kopieer(t){
    function oud(){var a=d.createElement('textarea');a.value=t;a.style.position='fixed';a.style.opacity='0';d.body.appendChild(a);a.select();var ok=false;try{ok=d.execCommand('copy')}catch(e){}a.remove();meld(ok?'Gekopieerd':'Kopiëren lukt niet in deze browser. Selecteer de tekst zelf.')}
    if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(t).then(function(){meld('Gekopieerd')},oud);else oud();
  }

  function zeker(b,t){b.dataset.zeker=1;b.textContent='Zeker? Tik nog eens';setTimeout(function(){delete b.dataset.zeker;b.textContent=t},5000)}

  /* bladen */
  var bladen=$$('.blad'),nav=$('.nav'),mk=$('.menuknop');
  function toon(id,focus){
    var doel=id&&d.getElementById(id),b=doel&&doel.closest('.blad')||bladen[0];
    var dw=doel&&doel.closest('.deel.weg');if(dw){dw._open=true;delen()}
    for(var o=doel&&doel.parentElement;o&&o!==b;o=o.parentElement)if(o.tagName==='DETAILS')o.open=true;
    if(doel&&doel.tagName==='DETAILS')doel.open=true;
    var du=doel&&doel.closest('[data-alleen].uit');if(du)du.classList.remove('uit');
    bladen.forEach(function(x){x.classList.toggle('open',x===b)});
    $$('.nav-lijst a').forEach(function(a){if(a.getAttribute('href')==='#'+b.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    nav.classList.remove('open');mk.setAttribute('aria-expanded','false');
    var h=$('h1,h2',b);d.title=(b===bladen[0]?'':h.textContent+' | ')+'Van uitstap naar volgers';
    if(b.id==='werkboek')werkboek();
    if(b.id!=='proef')stopProef();
    if(focus){if(doel&&doel!==b)doel.scrollIntoView();else{window.scrollTo({top:0,behavior:'instant'});h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}
  }
  $('.sla').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var h=$('.blad.open h1');h.setAttribute('tabindex','-1');h.focus()});
  function doel(){var h=location.hash.slice(1);return h&&d.getElementById(h)?h:''}
  addEventListener('hashchange',function(){var h=doel();if(h||!location.hash)toon(h,true)});
  d.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(a&&!a.classList.contains('sla')&&a.getAttribute('href')===location.hash){e.preventDefault();toon(location.hash.slice(1),true)}});
  mk.addEventListener('click',function(){var o=nav.classList.toggle('open');mk.setAttribute('aria-expanded',o)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mk.setAttribute('aria-expanded','false');mk.focus()}});

  /* bewaarde velden */
  var velden=$$('[data-v]'),vinkjes=$$('.vinklijst input:not([data-geen]),.scan input[type=checkbox]');
  vinkjes.forEach(function(c,i){if(!c.id)c.id='vk'+i;c.dataset.c=c.dataset.c||c.id});
  function vul(){velden.forEach(function(f){f.value=S.v[f.dataset.v]!=null?S.v[f.dataset.v]:(f.tagName==='SELECT'?f.options[0].value:'')});vinkjes.forEach(function(c){c.checked=!!S.c[c.dataset.c]})}
  velden.forEach(function(f){f.addEventListener('input',function(){S.v[f.dataset.v]=f.value;bewaar();ververs()})});
  vinkjes.forEach(function(c){c.addEventListener('change',function(){if(c.checked)S.c[c.dataset.c]=1;else delete S.c[c.dataset.c];bewaar();stand();scan()})});

  /* voortgang */
  var lessen=$$('.blad[data-les]');
  lessen.forEach(function(l){var k=$('.klaar',l);k.addEventListener('click',function(){if(S.af[l.id])delete S.af[l.id];else S.af[l.id]=1;bewaar();stand();if(S.af[l.id])meld('Les afgevinkt')})});
  function stand(){
    var n=0;lessen.forEach(function(l){var af=!!S.af[l.id];if(af)n++;var k=$('.klaar',l);k.textContent=af?'Afgevinkt (maak ongedaan)':'Vink deze les af';k.setAttribute('aria-pressed',af);
      var a=$('.nav-lijst a[href="#'+l.id+'"]');a.classList.toggle('af',af);$('.sr',a).textContent=af?' (afgevinkt)':''});
    $('#stand').textContent=n+' van '+lessen.length+' lessen afgevinkt';
    nu();var dg=$$('.tempo.aan .vinklijst input');
    $('#planstand').textContent=dg.filter(function(x){return x.checked}).length+' van '+dg.length+' taken gedaan';
  }

  /* route, app en tempo */
  function groep(knoppen,attr,panelen,waarde){$$(knoppen).forEach(function(b){b.setAttribute('aria-pressed',b.dataset[attr]===waarde)});$$(panelen).forEach(function(p){p.classList.toggle('aan',p.dataset[attr]===waarde||p.dataset.tempo===waarde)})}
  $$('.keuze input').forEach(function(x){x.addEventListener('change',function(){S.route=x.value;delete S.v['b-mini'];S.tempo={stil:'gewoon',verhaal:'gewoon'}[x.value]||'rustig';bewaar();toonalles={};$$('.deel').forEach(function(x){x._open=false});route();delen();mini();zroute();plan()})});
  function route(){zetTaken();$$('.keuze input').forEach(function(x){x.checked=x.value===S.route});$$('.route').forEach(function(x){x.classList.toggle('aan',x.dataset.route===S.route)})}
  $$('#appkeuze button').forEach(function(b){b.onclick=function(){S.app=b.dataset.app;bewaar();appk()}});
  function appk(){groep('#appkeuze button','app','.app',S.app||'edits')}
  $$('#tempokeuze button').forEach(function(b){b.onclick=function(){S.tempo=b.dataset.t;bewaar();plan()}});
  function dagdatum(n){var m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(S.start||'');return m?new Date(+m[1],m[2]-1,+m[3]+n-1):null}
  /* wat niet bij je route hoort, klapt weg */
  var toonalles={};
  function delen(){
    $$('.nav li[data-niet]').forEach(function(x){x.hidden=!!S.route&&(' '+x.dataset.niet+' ').indexOf(' '+S.route+' ')>-1});
    $$('[data-alleen]').forEach(function(x){x.classList.toggle('uit',!!S.route&&(' '+x.dataset.alleen+' ').indexOf(' '+S.route+' ')<0)});
    bladen.forEach(function(b){var D=$$('.deel',b);if(!D.length)return;var weg=[];
      D.forEach(function(x){var n=!!S.route&&!toonalles[b.id]&&!x._open&&(' '+x.dataset.niet+' ').indexOf(' '+S.route+' ')>-1;x.classList.toggle('weg',n);if(n&&weg.indexOf(x.dataset.t)<0)weg.push(x.dataset.t)});
      var N=$('.weg-nota',b);if(!N){N=d.createElement('div');N.className='weg-nota';N.innerHTML='<p></p><button type="button" class="knop licht klein"></button>';b.insertBefore(N,$('.verder',b));$('button',N).onclick=function(){toonalles[b.id]=!toonalles[b.id];delen();if(!toonalles[b.id])N.scrollIntoView({block:'center'})}}
      N.hidden=!S.route||(!weg.length&&!toonalles[b.id]);
      $('p',N).textContent=weg.length?'Niet nodig voor jouw startpunt, dus weggeklapt: '+weg.join('; ')+'.':'Je ziet nu alles in deze les.';
      $('button',N).textContent=weg.length?'Toon toch alles':'Toon alleen wat bij mijn startpunt hoort'});
  }
  function plan(){
    var t=/^(rustig|gewoon|stevig)$/.test(S.tempo)?S.tempo:'gewoon';
    $$('#tempokeuze button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.t===t)});
    $$('.tempo').forEach(function(p){p.classList.toggle('aan',p.dataset.tempo===t)});
    $('#startdatum').value=S.start||'';
    $$('.week li[data-dag]').forEach(function(li){var n=+li.dataset.dag,x=dagdatum(n),e=$('.dag',li);e.classList.toggle('datum',!!x);e.textContent='Dag '+n+(x?', '+x.toLocaleDateString('nl-BE',{weekday:'short',day:'numeric',month:'short'}):'')});
    stand();
  }
  $('#startdatum').addEventListener('change',function(){S.start=this.value;bewaar();plan()});
  function bestand(inhoud,type,naam){var u=URL.createObjectURL(inhoud instanceof Blob?inhoud:new Blob([inhoud],{type:type})),a=d.createElement('a');a.href=u;a.download=naam;d.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},4000)}
  $('#agenda').onclick=function(){
    if(!dagdatum(1)){meld('Kies eerst de dag waarop je begint');$('#startdatum').focus();return}
    function f(x){return x.getFullYear()+('0'+(x.getMonth()+1)).slice(-2)+('0'+x.getDate()).slice(-2)}
    function esc(t){return t.replace(/\\/g,'\\\\').replace(/([,;])/g,'\\$1').replace(/\s+/g,' ')}
    function vouw(r){var o='',l=0;Array.from(r).forEach(function(c){var n=unescape(encodeURIComponent(c)).length;if(l+n>73){o+='\r\n ';l=1}o+=c;l+=n});return o}
    var nu=new Date().toISOString().replace(/[-:]|\.\d+/g,''),r=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Van uitstap naar volgers//NL','CALSCALE:GREGORIAN'];
    $$('.tempo.aan .week li[data-dag]').forEach(function(li){var n=+li.dataset.dag;r.push('BEGIN:VEVENT','UID:uitstap-'+(S.tempo||'gewoon')+'-'+n+'-'+S.start+'@van-uitstap-naar-volgers','DTSTAMP:'+nu,'DTSTART;VALUE=DATE:'+f(dagdatum(n)),'DTEND;VALUE=DATE:'+f(dagdatum(n+1)),vouw('SUMMARY:'+esc('Dag '+n+': '+$('.taak',li).textContent)),'TRANSP:TRANSPARENT','END:VEVENT')});
    r.push('END:VCALENDAR');bestand(r.join('\r\n')+'\r\n','text/calendar','mijn-30-dagen.ics');meld('Agendabestand gemaakt');
  };

  /* videoscan */
  var SC=[['reeks','Hoort bij een reeks','les-2','les 2'],['begin','Duidelijk begin','les-4','les 4'],['maar','Er loopt iets anders','les-5','les 5'],['mening','Echte mening','les-3','les 3'],['stuur','Voor iemand in het bijzonder','les-1','les 1'],['vraag','Goede vraag','les-8','les 8']];
  function scan(){
    var u=$('#scan-uit'),rij=$$('.scan fieldset').filter(function(f){return $('input[type=text]',f).value.trim()||$('input:checked',f)});
    if(rij.length<3){u.textContent='Vul minstens drie video’s in. Dan zie je hier met welke les je best begint.';return}
    var t=SC.map(function(c,i){return{c:c,i:i,n:rij.filter(function(f){return $('[data-krit='+c[0]+']',f).checked}).length}});
    var laag=t.slice().sort(function(a,b){return a.n-b.n||[1,2,0,3,4,5].indexOf(a.i)-[1,2,0,3,4,5].indexOf(b.i)})[0];
    u.innerHTML='';var p=d.createElement('p');
    if(laag.n===rij.length)p.textContent='Alles aangevinkt. Doe de kijkerstest in les 9 met iemand die streng durft te zijn, want je eigen oog is mild.';
    else{var a=d.createElement('a');a.href='#'+laag.c[2];a.textContent='Begin met '+laag.c[3];p.append('Hier zit je grootste winst: “'+laag.c[1]+'” klopt bij '+(laag.n?laag.n+' van je ':'geen enkele van je ')+rij.length+' video’s. ',a,'.')}
    const getal=(f,k)=>lees($('[data-'+k+']',f).value,true);
    const waarden=rij.map(f=>getal(f,'k3')).filter(x=>x!=null&&x>=0&&x<=100);
    const tijd=rij.map(f=>getal(f,'kt')).filter(x=>x!=null&&Number.isFinite(x));
    const begin=waarden.filter(x=>x<35).length;
    if(begin>=2&&begin>waarden.length/2){
      p.innerHTML='Bij '+begin+' van de '+waarden.length+' ingevulde video’s blijft minder dan 35% na drie seconden. <a href="#proef">Test eerst je opening</a>. Hou de rest gelijk.';
    }else if(tijd.length>=3&&med(tijd)<40){
      p.innerHTML='De middelste kijktijd is '+fmt(med(tijd))+'%. Bij korte video’s is dat een reden om het midden te bekijken. <a href="#cijfercheck">Controleer eerst de lengte in les 9</a> voor je gaat knippen.';
    }
    p.style.fontWeight=700;u.append(p);
    if(waarden.length||tijd.length){
      const q=d.createElement('p');q.textContent='Na 3 s (mediaan): '+fmt(med(waarden))+' %. Gemiddeld bekeken deel (mediaan): '+fmt(med(tijd))+' %. Een streepje betekent onbekend. Heb je al een meetreeks in les 9? Volg die eerst.';u.append(q)
    }
    var l=d.createElement('p');l.style.margin=0;l.textContent=t.map(function(x){return x.c[1]+': '+x.n+' van '+rij.length}).join('\n');u.append(l);
  }

  /* zinnen */
  function kopknop(li,t){var b=d.createElement('button');b.type='button';b.className='kopie';b.textContent='Kopieer';b.setAttribute('aria-label','Kopieer: '+t);b.onclick=function(){kopieer(t)};li.append(b)}
  $$('.hooks li').forEach(function(li){kopknop(li,$('b',li).textContent.trim())});
  $$('.zinnen li').forEach(function(li){var t=li.textContent.trim(),s=d.createElement('span');s.textContent=t;li.textContent='';li.append(s);kopknop(li,t)});
  var zg=$$('.zingroep'),zf=$('#zinfilter'),zsoort='';
  [['','Alles']].concat(zg.map(function(g){var n=$('h2',g).textContent;return[n,n]})).forEach(function(x){var b=d.createElement('button');b.type='button';b.textContent=x[1];b.dataset.z=x[0];b.onclick=function(){zsoort=x[0];zfilter();zkies()};zf.append(b)});
  function zfilter(){$$('button',zf).forEach(function(b){b.setAttribute('aria-pressed',b.dataset.z===zsoort)});zg.forEach(function(g){g.hidden=!!zsoort&&$('h2',g).textContent!==zsoort})}
  function zkies(){var L=$$('.zinnen li span').filter(function(x){return!x.closest('[hidden]')}),u=$('#zinnu'),n;do{n=L[Math.floor(Math.random()*L.length)].textContent}while(n===u.textContent&&L.length>1);u.textContent=n}
  function zroute(){var zoek={durf:/Zonder gezicht/,tijd:/Met kinderen/}[S.route],g=zoek?zg.filter(function(x){return zoek.test($('h2',x).textContent)})[0]:zg[0];zsoort=g?$('h2',g).textContent:'';zfilter();zkies()}
  $('#zinkies').onclick=zkies;
  $('#zinbon').onclick=function(){S.v['b-hook']=$('#zinnu').textContent;bewaar();vul();ververs();location.hash='draaibon';meld('Staat op je draaibon, bij zin 1')};
  $$('[data-kopieer]').forEach(function(b){b.onclick=function(){kopieer(d.getElementById(b.dataset.kopieer).innerText.trim())}});

  $$('[data-leeg]').forEach(function(b){b.onclick=function(){$$('.vinklijst input',b.closest('.vel')).forEach(function(c){c.checked=false;delete S.c[c.dataset.c]});$$('[data-punt]',b.closest('.vel')).forEach(function(c){c.value='';delete S.v[c.dataset.v]});bewaar();ververs();meld('Lijst leeggemaakt')}});

  /* mijn reeks */
  function v(k){return(S.v[k]||'').trim()}
  function reeks(){
    var naam=v('r-naam'),wie=v('r-wie'),st=v('r-streek'),vr=v('r-vraag'),re=v('r-regels'),ei=v('r-einde'),t='';
    if(naam||vr||wie){
      t='Mijn belofte\nIk maak '+(naam?'“'+naam+'”':'een reeks')+(wie?' voor '+wie:'')+(st?' in '+st:'')+'.'+(vr?' In elke aflevering beantwoord ik dezelfde vraag: '+vr:'')+(re?'\nVaste regels: '+re:'')+(v('r-eigen')?'\nAlleen bij mij: '+v('r-eigen'):'')+(ei?'\nZo eindigt elke aflevering: '+ei:'');
      t+='\n\nVoor je bio\n'+(st?'Restaurants en uitstapjes in '+st:'Restaurants en uitstapjes, eerlijk getest')+'\n'+(naam?'Reeks: '+naam:'Elke week een nieuwe aflevering')+'\nJij kiest de volgende plek, zet ze in de reacties';
    }
    $('#reeks-uit').textContent=t||'Vul hierboven minstens een naam of een vraag in. Je belofte en een voorstel voor je bio verschijnen hier.';
    $('#reeks-kopie').hidden=!t;
  }
  $('#reeks-kopie').onclick=function(){kopieer($('#reeks-uit').textContent)};

  /* sparringpartner */
  var SP=$$('[data-prompt]');SP.forEach(function(p){p._t=p.dataset.prompt});
  function sparring(){
    var g={eigen:v('r-eigen'),mening:v('s-mening'),manier:v('s-manier'),overal:v('k-overal'),niemand:v('k-niemand'),naam:v('r-naam'),wie:v('r-wie'),streek:v('r-streek'),vraag:v('r-vraag'),regels:v('r-regels'),einde:v('r-einde'),afleveringen:v('r-twaalf'),bon:BV.some(function(p){return v(p[0])})?BV.map(function(p){return p[1]+': '+(v(p[0])||'-')}).join('\n'):'',
      cijfers:S.cijfers.map(function(o){var m=maten(o);return o.kanaal+', '+o.naam+': '+o.views+' weergaven, '+fmt(m.kijk)+'% kijkers na 3 s, '+fmt(m.tijd)+'% bekeken, per 1.000 weergaven: '+fmt(m.stuur)+' keer doorgestuurd, '+fmt(m.bewaard)+' bewaard, '+fmt(m.react)+' reacties, '+fmt(m.volg)+' nieuwe volgers'}).join('\n')};
    SP.forEach(function(p){p.textContent=p._t.replace(/\{(\w+)\|([^}]*)\}/g,function(_,k,leeg){return g[k]||'['+leeg+']'})});
  }

  /* draaibon */
var BV=[['b-reeks','Reeks'],['b-plek','Plek'],['b-beeld','Eerste beeld'],['b-hook','1. Blikvanger'],['b-inzet','2. Inzet'],['b-momenten','3. Moment'],['b-wending','4. Wending'],['b-oordeel','5. Oordeel'],['b-mening','Echt'],['b-tekst','Tekst in beeld'],['b-vraag','Reactievraag'],['b-stuur','Wie stuurt dit naar wie?']];
  function bon(){
    $('#bon-nr').textContent='Nr. '+(v('b-nr')||'1');
    var dl=$('#bon-dl');dl.innerHTML='';
    BV.forEach(function(p){var r=d.createElement('div');r.className='r';var a=d.createElement('dt'),b=d.createElement('dd');a.textContent=p[1];b.textContent=v(p[0])||(p[0]==='b-reeks'?v('r-naam'):'');r.append(a,b);dl.append(r)});
  }
  var bm=$('#bon-mini');
  function mini(){var m=S.v['b-mini']?S.v['b-mini']==='1':S.route==='techniek'||S.route==='tijd';$('#bonform').classList.toggle('drie',m);$('#bonform').classList.toggle('gezin',S.route==='tijd');bm.setAttribute('aria-pressed',m);bm.textContent=m?'Toon alle vakjes':'Toon alleen drie vakjes';return m}
  bm.onclick=function(){S.v['b-mini']=mini()?'0':'1';bewaar();mini()};
  function bontekst(){return'DRAAIBON '+$('#bon-nr').textContent+'\n'+BV.map(function(p){return p[1]+': '+(v(p[0])||(p[0]==='b-reeks'?v('r-naam'):'')||'-')}).join('\n')}
  $('#bon-kopie').onclick=function(){kopieer(bontekst())};
  $('#bon-print').onclick=function(){root.classList.add('print-bon');print()};
  addEventListener('afterprint',function(){root.classList.remove('print-bon','print-wb')});
  $('#bon-bewaar').onclick=function(){
    if(!BV.some(function(p){return v(p[0])})){meld('De bon is nog leeg');return}
    var o={nr:v('b-nr')||'1'};BV.forEach(function(p){o[p[0]]=v(p[0])});S.bonnen.push(o);
    var volgend=Math.max(parseInt(o.nr,10)||0,...S.bonnen.map(b=>parseInt(b.nr,10)||0))+1,rk=v('b-reeks');BV.forEach(function(p){delete S.v[p[0]]});S.v['b-nr']=String(volgend);if(rk)S.v['b-reeks']=rk;
    bewaar();vul();ververs();meld('Bon bewaard. Nummer '+volgend+' ligt klaar.');
  };
  function bonnen(){
    var ul=$('#bonnenlijst');ul.innerHTML='';$('#bewaard').hidden=!S.bonnen.length;
    S.bonnen.forEach(function(o,i){
      var li=d.createElement('li'),p=d.createElement('p');p.textContent='Nr. '+o.nr+': '+(o['b-plek']||o['b-hook']||'zonder titel');
      var w=d.createElement('div');w.className='knoppen';w.style.margin='.5rem 0 0';
      [['Open',function(){
        var leeg=!BV.some(function(p){return p[0]!=='b-reeks'&&v(p[0])});
        if(!leeg){var h={nr:v('b-nr')||'1'};BV.forEach(function(p){h[p[0]]=v(p[0])});S.bonnen.push(h)}
        S.bonnen.splice(S.bonnen.indexOf(o),1);S.v['b-nr']=o.nr;BV.forEach(function(p){S.v[p[0]]=o[p[0]]||''});bewaar();vul();ververs();bonnen();$('#draaibon .planner').scrollIntoView();meld(leeg?'Bon '+o.nr+' geopend':'Bon '+o.nr+' geopend. Je vorige bon staat bij de bewaarde bonnen.')}],
       ['Verwijder',function(e){var b=e.currentTarget;if(b.dataset.zeker){S.bonnen.splice(S.bonnen.indexOf(o),1);bewaar();bonnen();meld('Bon verwijderd');var n=$('#bonnenlijst button')||$('#bon-bewaar');n.focus()}else zeker(b,'Verwijder')}]
      ].forEach(function(x){var b=d.createElement('button');b.type='button';b.className='knop licht klein';b.textContent=x[0];b.onclick=x[1];w.append(b)});
      li.append(p,w);ul.append(li)});
  }

  /* cijfercheck */
  var CM=[['kijk','Kijkt nog na 3 s (%)'],['tijd','Bekeken deel (%)'],['stuur','Doorgestuurd per 1.000'],['bewaard','Bewaard per 1.000'],['react','Reacties per 1.000'],['volg','Volgers per 1.000']];
  function num(x){return typeof x==='number'&&isFinite(x)&&x>=0?x:null}
  /* leest 1500, 1.500, 1 500, 12,3K en 1,2M; NaN = onleesbaar, null = leeg */
  function lees(t,pct){
    t=t.toLowerCase().replace(/\s|\u00a0/g,'');if(!t)return null;var m;
    if(pct)return(m=/^(\d+(?:[.,]\d+)?)%?$/.exec(t))?parseFloat(m[1].replace(',','.')):NaN;
    if(/^\d+$/.test(t))return+t;
    if(/^\d{1,3}([.,]\d{3})+$/.test(t))return+t.replace(/[.,]/g,'');
    if(m=/^(\d+(?:[.,]\d+)?)(k|m|mln)$/.exec(t))return Math.round(parseFloat(m[1].replace(',','.'))*(m[2]==='k'?1e3:1e6));
    return NaN}
  function med(a){a=a.filter(function(x){return x!=null}).sort(function(x,y){return x-y});if(!a.length)return null;var m=a.length>>1;return a.length%2?a[m]:(a[m-1]+a[m])/2}
  function fmt(x){return x==null?'–':x.toLocaleString('nl-BE',{maximumFractionDigits:1})}
  function maten(o){function p(k){return o[k]==null?null:o[k]/o.views*1000}return{kijk:o.kijk,tijd:o.tijd!=null&&o.duur?o.tijd/o.duur*100:null,stuur:p('stuur'),bewaard:p('bewaard'),react:p('react'),volg:p('volg')}}
  $('#cijferform').addEventListener('submit',function(e){
    e.preventDefault();var f=e.target,o={naam:f.naam.value.trim(),kanaal:f.kanaal.value,views:lees(f.views.value),kijk:lees(f.kijk.value,1),tijd:lees(f.tijd.value,1),duur:lees(f.duur.value,1),bewaard:lees(f.bewaard.value),stuur:lees(f.stuur.value),react:lees(f.react.value),volg:lees(f.volg.value)},err=$('#cijferfout');
    ['views','kijk','tijd','duur','stuur','bewaard','react','volg'].forEach(function(k){f[k].removeAttribute('aria-invalid')});
    var mis=['views','kijk','tijd','duur','stuur','bewaard','react','volg'].filter(function(k){return o[k]!==null&&!Number.isFinite(o[k])})[0];
    if(mis){err.textContent='“'+f[mis].value.trim()+'” is geen getal dat we kunnen lezen. Schrijf bijvoorbeeld 1500, 1.500 of 12,3K.';err.hidden=false;f[mis].setAttribute('aria-invalid','true');f[mis].focus();return}
    if(!o.views){err.textContent='Vul het aantal weergaven in, een getal groter dan 0.';err.hidden=false;f.views.setAttribute('aria-invalid','true');f.views.focus();return}
    if(o.duur===0){err.textContent='De lengte moet groter zijn dan nul.';err.hidden=false;f.duur.focus();return}
    if((o.tijd!=null)!==(o.duur!=null)){err.textContent='Vul zowel de kijktijd als de lengte van je video in, of laat beide leeg.';err.hidden=false;f[o.tijd==null?'tijd':'duur'].focus();return}
    if(o.kijk!=null&&o.kijk>100){err.textContent='Kijkers na 3 seconden is een percentage: vul een getal van 0 tot 100 in.';err.hidden=false;f.kijk.focus();return}
    err.hidden=true;f.views.removeAttribute('aria-invalid');if(!o.naam)o.naam='Video '+(S.cijfers.length+1);
    S.cijfers.push(o);bewaar();sparring();var kan=o.kanaal;f.reset();f.kanaal.value=kan;cijfers();meld('Video toegevoegd');f.naam.focus();
  });
  function cijfers(){
    var u=$('#cijferuit');u.innerHTML='';
    if(!S.cijfers.length){var p=d.createElement('p');p.className='leeg';p.textContent='Nog geen video’s. Voeg er minstens drie toe van hetzelfde platform. Dat is je nulmeting.';u.append(p);return}
    ['TikTok','Instagram'].forEach(function(k){
      var L=S.cijfers.filter(function(o){return o.kanaal===k&&num(o.views)});if(!L.length)return;
      var h=d.createElement('h3');h.textContent=k;u.append(h);
      var w=d.createElement('div');w.className='tabel';w.tabIndex=0;w.setAttribute('role','region');w.setAttribute('aria-label','Cijfers '+k);
      var t=d.createElement('table');t.className='cijfers';var tr=t.createTHead().insertRow();
      ['Video','Weergaven'].concat(CM.map(function(m){return m[1]}),['']).forEach(function(x){var c=d.createElement('th');c.scope='col';if(x)c.textContent=x;else{c.innerHTML='<span class="sr">Actie</span>'}tr.append(c)});
      var b=t.createTBody();L.forEach(function(o){var r=b.insertRow(),m=maten(o);[o.naam,fmt(num(o.views))].concat(CM.map(function(x){return fmt(m[x[0]])})).forEach(function(x){r.insertCell().textContent=x});
        var q=d.createElement('button');q.type='button';q.className='kopie';q.textContent='Wis';q.setAttribute('aria-label','Wis '+o.naam);q.onclick=function(){S.cijfers.splice(S.cijfers.indexOf(o),1);bewaar();cijfers();sparring();$('#cijferform').naam.focus()};r.insertCell().append(q)});
      var M={views:med(L.map(function(o){return num(o.views)}))};CM.forEach(function(x){M[x[0]]=med(L.map(function(o){return maten(o)[x[0]]}))});
      var fr=t.createTFoot().insertRow();['Mediaan per kolom',fmt(M.views)].concat(CM.map(function(x){return fmt(M[x[0]])}),['']).forEach(function(x){var c=d.createElement('th');c.textContent=x;fr.append(c)});
      w.append(t);u.append(w);
      var p=d.createElement('p');
      const laatste=L[L.length-1],drie=L.slice(-3),samen=drie.reduce((n,o)=>n+o.views,0),klein=samen<1500;
      const tel=k=>drie.some(o=>o[k]==null)?null:drie.reduce((n,o)=>n+o[k],0)/samen*1000;
      const meting=o=>{
        const m=maten(o);
        return [m.kijk,m.tijd,m.stuur==null||m.bewaard==null?null:m.stuur+m.bewaard,m.react,m.volg]
      };
      const w5=meting(laatste),dv=tel('stuur'),bw=tel('bewaard');
      const waarden=[w5[0],w5[1],dv==null||bw==null?null:dv+bw,tel('react'),tel('volg')],oud=L.slice(0,-1);
      const namen=['je begin','je midden','doorsturen en bewaren','reacties','volgers'];
      const ingreep=['Begin met je sterkste beeld. Test twee versies zonder geluid.','Verplaats de wending naar het midden. Haal de uitleg ervoor weg.','Voeg één bruikbaar detail toe, zoals de totaalprijs voor twee.','Vervang “Wat denk jij?” door een echte keuze. Verwerk een antwoord in de volgende video.','Laat in je laatste beeld zien wat je volgende test wordt.'];
      const doelen=['proef','les-5','les-1','nulreacties','les-2'];
      const nul=med(L.slice(0,3).map(o=>o.views));
      const basis=[35,laatste.duur>30?30:40,5,3,2];
      const kleinTekst=klein&&L.length>3?' Je laatste drie video’s haalden samen '+fmt(samen)+' weergaven. Onder 1.500 zeggen reacties en volgers nog niets, dus vraag 3 tot 5 slaan we over.':'';
      const noot=d.createElement('a');noot.href='#klein';noot.textContent='Bekijk het oefenvoorbeeld en leg je test vast.';
      let actie=-1;
      if(L.length<3)p.textContent='Nog '+(3-L.length)+' te gaan voor je nulmeting. Noteer na 48 uur wat je vindt. Ontbreekt een cijfer? Laat het leeg.';
      else{
        p.textContent='Nulmeting (eerste drie): '+fmt(nul)+' weergaven. ';
        if(L.length===3){
          const n=L.filter(o=>o.kijk!=null&&o.kijk<35).length;
          if(n>=2){actie=0;p.textContent+=n+' van de drie zitten onder 35% na drie seconden. '}
          else p.textContent+=L.some(o=>o.kijk==null)?'Je mist kijkcijfers. Doe de proef met een kijker.':'Je ziet nog geen herhaald probleem bij de start. Maak je volgende aflevering.'
        }else{
          const mist=[],bruikbaar=[];
          for(let i=0;i<(klein?2:5);i++){
            const referentie=oud.filter(o=>(i<2||o.views>=500)&&(i!==1||(o.duur>30)===(laatste.duur>30))).map(o=>meting(o)[i]).filter(x=>x!=null);
            const eigen=referentie.length>=8;
            const grens=eigen?med(referentie):basis[i];
            if(waarden[i]==null){mist.push(namen[i]);continue}
            bruikbaar.push(i);
            if(waarden[i]<(eigen?grens*.8:grens)){
              actie=i;const eenheid=i<2?'%':' per 1.000';
              p.textContent+='“'+laatste.naam+'”, vraag '+(i+1)+' · '+namen[i]+': '+fmt(waarden[i])+eenheid+'. '+(eigen?'Ruim onder je eigen mediaan van ':'Onder de oefengrens van ')+fmt(grens)+eenheid+'. ';break
            }
          }
          if(actie<0)p.textContent+=!bruikbaar.length?'Te weinig gegevens voor een advies. Doe de kijkerstest.':'Geen duidelijk knelpunt in de ingevulde cijfers. Blijf je huidige test afwerken.';
          if(mist.length)p.textContent+=' Overgeslagen wegens ontbrekende gegevens: '+mist.join(', ')+'. ';
        }
        if(actie>=0){
          p.append('Volgende proef: '+ingreep[actie]+' ');
          const a=d.createElement('a');a.href='#'+doelen[actie];a.textContent='Zo doe je dat.';p.append(a)
        }
        p.append(kleinTekst+' ',noot);
      }
      u.append(p);
    });
  }

  /* planbord */
  var KOL=['Idee','Script','Gefilmd','Gemonteerd','Gepost'],pijl={terug:'M11 3 5 8l6 5',na:'M5 3l6 5-6 5',weg:'M4 4l8 8M12 4l-8 8'};
  function ikoon(k){return'<svg viewBox="0 0 16 16" aria-hidden="true"><path d="'+pijl[k]+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
  function bord(focus){
    var w=$('#bordkol');w.innerHTML='';
    KOL.forEach(function(k,i){var c=d.createElement('section');c.className='kolom';var h=d.createElement('h2');var L=S.bord.filter(function(b){return b.s===i});h.textContent=k+(L.length?' ('+L.length+')':'');c.append(h);
      if(!L.length){var n=d.createElement('p');n.className='niets';n.textContent=i?'Leeg':'Voeg hierboven je eerste idee toe.';c.append(n)}
      var ul=d.createElement('ul');L.forEach(function(b){var li=d.createElement('li');li.textContent=b.t;var kn=d.createElement('div');kn.className='kn';
        [['terug','Terug naar '+(KOL[i-1]||''),i>0],['na','Verder naar '+(KOL[i+1]||''),i<4],['weg','Verwijder',true]].forEach(function(x){if(!x[2])return;var q=d.createElement('button');q.type='button';q.className=x[0];q.innerHTML=ikoon(x[0]);q.setAttribute('aria-label',x[1]+': '+b.t);q.title=x[1];
          q.onclick=function(){if(x[0]==='weg'){if(!q.dataset.zeker){q.dataset.zeker=1;q.textContent='Zeker?';setTimeout(function(){delete q.dataset.zeker;q.innerHTML=ikoon('weg')},4000);return}S.bord.splice(S.bord.indexOf(b),1);bewaar();bord();$('#bordin').focus()}else{b.s+=x[0]==='na'?1:-1;bewaar();bord(b);meld('Verplaatst naar '+KOL[b.s])}};kn.append(q);if(focus===b&&(x[0]==='na'||(i===4&&x[0]==='terug')))setTimeout(function(){q.focus()},0)});
        li.append(kn);ul.append(li)});c.append(ul);w.append(c)});
  }
  $('#bordform').addEventListener('submit',function(e){e.preventDefault();var f=$('#bordin'),t=f.value.trim();if(!t){meld('Typ eerst een idee');f.focus();return}S.bord.push({t:t,s:0});f.value='';bewaar();bord();f.focus()});
  $('#bordcsv').onclick=function(){if(!S.bord.length){meld('Je bord is nog leeg');return}function q(t){return'"'+(/^[=+\-@]/.test(t)?"'":'')+t.replace(/"/g,'""')+'"'}bestand('\ufeffNaam,Status,Reeks\r\n'+S.bord.map(function(b){return[q(b.t),q(KOL[b.s]),q(v('r-naam'))].join(',')}).join('\r\n')+'\r\n','text/csv;charset=utf-8','mijn-planbord.csv')};

  /* sjablonen */
  $$('[data-sjabloon]').forEach(function(b){b.onclick=function(){
    var c=d.createElement('canvas'),x=c.getContext('2d');c.width=1080;c.height=1920;
    function rr(a,e,w,h,s){x.beginPath();if(x.roundRect)x.roundRect(a,e,w,h,s);else x.rect(a,e,w,h)}
    if(b.dataset.sjabloon==='hulp'){
      x.fillStyle='rgba(200,16,46,.28)';x.fillRect(0,0,1080,230);x.fillRect(0,1440,1080,480);x.fillRect(900,230,180,1210);
      x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=3;[360,720].forEach(function(p){x.beginPath();x.moveTo(p,0);x.lineTo(p,1920);x.stroke()});[640,1280].forEach(function(p){x.beginPath();x.moveTo(0,p);x.lineTo(1080,p);x.stroke()});
      x.strokeStyle='#ffe45e';x.lineWidth=8;x.setLineDash([28,18]);rr(60,250,360,480,48);x.stroke();
      x.setLineDash([]);x.font='700 40px "Sofia Sans",sans-serif';x.fillStyle='#fff';x.shadowColor='rgba(0,0,0,.7)';x.shadowBlur=12;x.fillText('Jij, klein in de hoek',72,785);x.fillText('Ogen ongeveer op deze lijn',470,622);x.fillText('Hier geen tekst: knoppen en bijschrift',72,1520);
    }else{x.strokeStyle='#fff';x.lineWidth=12;rr(60,250,360,480,48);x.stroke()}
    c.toBlob(function(f){bestand(f,'image/png',b.dataset.sjabloon==='hulp'?'hulplijnen.png':'videobel-kader.png')},'image/png')}});

  /* voorbeeldvideo */
  (function(){
    var nu=0,ver='zwak',tm=null,speelt=false,sp=$('#speler'),knop=$('#sp-speel');
    function S_(){return $$('.scenes.aan li',sp)}
    function teken(){var L=S_();L.forEach(function(x,i){x.classList.toggle('nu',i===nu)});$$('.balkje i',sp).forEach(function(b,i){b.className=i<nu?'gedaan':i===nu?(speelt?'loopt':'stil'):''});$('#sp-terug').disabled=nu===0;$('#sp-verder').disabled=nu===L.length-1;knop.textContent=speelt?'Pauzeer':nu===L.length-1?'Speel opnieuw af':'Speel af'}
    function stop(){clearTimeout(tm);speelt=false}
    function loop(){clearTimeout(tm);teken();tm=setTimeout(function(){if(nu<S_().length-1){nu++;loop()}else{stop();teken()}},S_()[nu].dataset.d*1000)}
    function kies(k){stop();ver=k;nu=0;$$('[data-versie]',sp).forEach(function(x){if(x.tagName==='BUTTON')x.setAttribute('aria-pressed',x.dataset.versie===k);else x.classList.toggle('aan',x.dataset.versie===k)});var b=$('.balkje',sp);b.innerHTML='';S_().forEach(function(x){var i=d.createElement('i');i.style.flex=x.dataset.d+' 1 0';i.style.setProperty('--d',x.dataset.d+'s');b.append(i)});teken()}
    $$('button[data-versie]',sp).forEach(function(b){b.onclick=function(){kies(b.dataset.versie)}});
    knop.onclick=function(){if(speelt){stop();teken()}else{if(nu===S_().length-1)nu=0;speelt=true;loop()}};
    $('#sp-terug').onclick=function(){stop();if(nu)nu--;teken()};$('#sp-verder').onclick=function(){stop();if(nu<S_().length-1)nu++;teken()};
    addEventListener('hashchange',function(){stop();teken()});kies('zwak');
  })();

  /* fragmenten: online in de pagina, offline als gewone link */
  d.addEventListener('click',function(e){
    var a=e.target.closest('a[data-yt]');if(!a||!/^https?:$/.test(location.protocol)||e.ctrlKey||e.metaKey||e.shiftKey)return;
    e.preventDefault();
    var open=$('.scherm-yt'),zelfde=open&&open._bron===a;if(open){open._bron.setAttribute('aria-expanded','false');open.remove()}if(zelfde)return;
    var w=d.createElement('div');w.className='scherm-yt'+(a.dataset.st!=null?' staand':'');w._bron=a;
    var f=d.createElement('iframe');f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.yt+'?autoplay=1&rel=0&playsinline=1&hl=nl&cc_load_policy=1&cc_lang_pref=nl'+(a.dataset.s?'&start='+a.dataset.s:'')+(a.dataset.e?'&end='+a.dataset.e:'');
    f.title=a.classList.contains('toon')?'Fragment bij deze stap':a.textContent.trim();f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
    var k=d.createElement('div');k.className='knoppen';var s=d.createElement('button');s.type='button';s.className='knop klein';s.textContent='Sluit video';s.onclick=function(){a.setAttribute('aria-expanded','false');w.remove();a.focus()};
    var l=d.createElement('a');l.className='knop licht klein';l.href=a.href;l.target='_blank';l.rel='noopener';l.textContent='Open op YouTube';k.append(s,l);w.append(f,k);
    var plek=a.closest('.kijk')||a.closest('li')||a.parentNode;if(plek.classList.contains('kijk'))a.after(w);else plek.append(w);a.setAttribute('aria-expanded','true');w.scrollIntoView({block:'nearest'});
  });
  addEventListener('hashchange',function(){var o=$('.scherm-yt');if(o){o._bron.setAttribute('aria-expanded','false');o.remove()}});

  /* werkboek */
  function wbdata(){
    var g=[],per={};
    velden.forEach(function(f){var k=f.dataset.v,w=v(k);if(!w||k.indexOf('b-')===0)return;var b=f.closest('.blad'),t=$('h1',b).textContent,l=f.dataset.l;if(!l){var c=f.closest('label').cloneNode(true);$$('input,textarea,select,.hint',c).forEach(function(x){x.remove()});l=c.textContent.trim()}if(!per[t]){per[t]=[];g.push([t,per[t]])}per[t].push([l,w])});
    if(S.bonnen.length)g.push(['Draaibonnen',S.bonnen.map(function(o){return['Nr. '+o.nr,BV.filter(function(p){return o[p[0]]}).map(function(p){return p[1]+': '+o[p[0]]}).join('\n')]})]);
    if(S.bord.length)g.push(['Planbord',KOL.map(function(k,i){return[k,S.bord.filter(function(b){return b.s===i}).map(function(b){return b.t}).join('\n')]}).filter(function(x){return x[1]})]);
    if(S.cijfers.length)g.push(['Cijfers',S.cijfers.map(function(o){var m=maten(o);return[o.naam+' ('+o.kanaal+')',fmt(num(o.views))+' weergaven, '+CM.map(function(x){return x[1]+': '+fmt(m[x[0]])}).join(', ')]})]);
    return g;
  }
  function werkboek(){var w=$('#wb');w.innerHTML='';var g=wbdata();if(!g.length){var p=d.createElement('p');p.textContent='Nog leeg. Vul iets in bij een les en kom hier terug.';w.append(p);return}g.forEach(function(x){var h=d.createElement('h2');h.textContent=x[0];var l=d.createElement('dl');x[1].forEach(function(y){var a=d.createElement('dt'),b=d.createElement('dd');a.textContent=y[0];b.textContent=y[1];l.append(a,b)});w.append(h,l)})}
  $('#wb-print').onclick=function(){root.classList.add('print-wb');print()};
  $('#wb-kopie').onclick=function(){kopieer(wbdata().map(function(x){return x[0].toUpperCase()+'\n'+x[1].map(function(y){return y[0]+'\n'+y[1]}).join('\n\n')}).join('\n\n\n')||'Nog leeg')};

  /* notities naar bestand */
  $('#uitvoer').onclick=function(){bestand(JSON.stringify(S),'application/json','mijn-cursusnotities.json')};
  $('#invoer').addEventListener('change',function(){var f=this.files[0],el=this;if(!f)return;f.text().then(function(t){var o=JSON.parse(t);if(!o||typeof o.v!=='object'||typeof o.c!=='object'||!o.v||!o.c)throw 0;S=normaal(o);bewaar();alles();meld('Notities geladen')}).catch(function(){meld('Dit bestand bevat geen notities van deze cursus. Kies het bestand mijn-cursusnotities.json.')}).then(function(){el.value=''})});
  $('#wis').onclick=function(){if(this.dataset.zeker){S=normaal({});bewaar();delete this.dataset.zeker;this.textContent='Wis alles';alles();meld('Alles gewist')}else zeker(this,'Wis alles')};

  function eind(){var P=$$('[data-punt]'),V=P.map(function(x){return x.value}),u=$('#ec-uit'),n=V.filter(function(x){return x!==''}).length,t=V.reduce(function(a,b){return a+(+b||0)},0);
    if(n<P.length){u.textContent=n?'Nog '+(P.length-n)+' te gaan.':'Geef zes keer punten. Dan zie je of je kan posten.';return}
    var W=['je eerste beeld en zin (les 4)','je inzet: wat kan er mislukken? (les 5)','je “maar” (les 5)','je mening (les 3)','je geluid en je tekst (les 7)','de situatie of de info waarvoor iemand hem doorstuurt (les 1)'],i=V.indexOf('0');if(i<0)i=V.indexOf('1');
    u.textContent=t+' op 12. '+(t>=10?'Post hem, en schrijf op wat je hier deed. Dit is je recept.':t>=6?'Post hem. Neem dit mee naar je volgende: '+W[i]+'.':'Herwerk hem eerst, met dezelfde beelden. Begin bij '+W[i]+'.')}
  function ververs(){groeiproef();voorstel();terugkoppeling();eind();reeks();bon();mini();sparring();scan()}
  /* PRAKTIJK */
  function alles(){vul();route();delen();zroute();appk();ververs();bonnen();cijfers();bord();plan()}
  var _b=$('#bon-bewaar').onclick;$('#bon-bewaar').onclick=function(){_b();bonnen()};
  alles();toon(doel(),!!doel());
})();
