(function(){
  var d=document,root=d.documentElement;root.classList.add('js');
  var $=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||d).querySelectorAll(s))};
  var SL='uitstap-volgers-v1',S={},opslag=true;
  try{S=JSON.parse(localStorage.getItem(SL)||'{}')||{};localStorage.setItem(SL+'-t','1');localStorage.removeItem(SL+'-t')}catch(e){opslag=false;S={}}
  function normaal(o){o=o&&typeof o==='object'&&!Array.isArray(o)?o:{};['v','c','af'].forEach(function(k){if(!o[k]||typeof o[k]!=='object'||Array.isArray(o[k]))o[k]={}});Object.keys(o.v).forEach(function(k){o.v[k]=o.v[k]==null?'':String(o.v[k])});['cijfers','bonnen'].forEach(function(k){o[k]=Array.isArray(o[k])?o[k].filter(function(x){return x&&typeof x==='object'}):[]});o.bonnen.forEach(function(b){Object.keys(b).forEach(function(k){b[k]=String(b[k])})});o.cijfers.forEach(function(c){c.naam=String(c.naam||'Video');['views','kijk','stuur','react','volg'].forEach(function(k){var x=typeof c[k]==='number'&&isFinite(c[k])&&c[k]>=0;c[k]=x?c[k]:null})});return o}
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
    bladen.forEach(function(x){x.classList.toggle('open',x===b)});
    $$('.nav-lijst a').forEach(function(a){if(a.getAttribute('href')==='#'+b.id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    nav.classList.remove('open');mk.setAttribute('aria-expanded','false');
    var h=$('h1,h2',b);d.title=(b===bladen[0]?'':h.textContent+' | ')+'Van uitstap naar volgers';
    if(focus){if(doel&&doel!==b)doel.scrollIntoView();else{window.scrollTo({top:0,behavior:'instant'});h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}
  }
  $('.sla').addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var h=$('.blad.open h1');h.setAttribute('tabindex','-1');h.focus()});
  function doel(){var h=location.hash.slice(1);return h&&d.getElementById(h)?h:''}
  addEventListener('hashchange',function(){var h=doel();if(h||!location.hash)toon(h,true)});
  d.addEventListener('click',function(e){var a=e.target.closest('a[href^="#"]');if(a&&!a.classList.contains('sla')&&a.getAttribute('href')===location.hash){e.preventDefault();toon(location.hash.slice(1),true)}});
  mk.addEventListener('click',function(){var o=nav.classList.toggle('open');mk.setAttribute('aria-expanded',o)});
  d.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');mk.setAttribute('aria-expanded','false');mk.focus()}});

  /* bewaarde velden */
  var velden=$$('[data-v]'),vinkjes=$$('.vinklijst input:not([data-geen])');
  vinkjes.forEach(function(c,i){if(!c.id)c.id='vk'+i;c.dataset.c=c.dataset.c||c.id});
  function vul(){velden.forEach(function(f){f.value=S.v[f.dataset.v]!=null?S.v[f.dataset.v]:(f.tagName==='SELECT'?f.options[0].value:'')});vinkjes.forEach(function(c){c.checked=!!S.c[c.dataset.c]})}
  velden.forEach(function(f){f.addEventListener('input',function(){S.v[f.dataset.v]=f.value;bewaar();ververs()})});
  vinkjes.forEach(function(c){c.addEventListener('change',function(){if(c.checked)S.c[c.dataset.c]=1;else delete S.c[c.dataset.c];bewaar();stand()})});

  /* voortgang */
  var lessen=$$('.blad[data-les]');
  lessen.forEach(function(l){var k=$('.klaar',l);k.addEventListener('click',function(){if(S.af[l.id])delete S.af[l.id];else S.af[l.id]=1;bewaar();stand();if(S.af[l.id])meld('Les afgevinkt')})});
  function stand(){
    var n=0;lessen.forEach(function(l){var af=!!S.af[l.id];if(af)n++;var k=$('.klaar',l);k.textContent=af?'Afgevinkt (maak ongedaan)':'Vink deze les af';k.setAttribute('aria-pressed',af);
      var a=$('.nav-lijst a[href="#'+l.id+'"]');a.classList.toggle('af',af);$('.sr',a).textContent=af?' (afgevinkt)':''});
    $('#stand').textContent=n+' van '+lessen.length+' lessen afgevinkt';
    var licht=$('#tempo').checked,dg=$$('#plan .week li').filter(function(x){return!(licht&&x.classList.contains('extra'))});
    $('#planstand').textContent=dg.filter(function(x){return $('input',x).checked}).length+' van '+dg.length+' taken gedaan';
  }
  $('#tempo').addEventListener('change',function(){S.licht=this.checked;tempo();bewaar();stand()});
  function tempo(){$('#tempo').checked=!!S.licht;$('#plan').classList.toggle('licht-tempo',!!S.licht)}

  /* hookbank */
  $$('.hooks li').forEach(function(li){var t=li.textContent.trim();li.innerHTML='';var s=d.createElement('span');s.textContent=t;var b=d.createElement('button');b.type='button';b.className='kopie';b.textContent='Kopieer';b.setAttribute('aria-label','Kopieer: '+t);b.onclick=function(){kopieer(t)};li.append(s,b)});
  var hf=$$('#hookfilter button');
  function filter(f){hf.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.f===f)});$$('.hooks li').forEach(function(li){li.hidden=(' '+li.dataset.t+' ').indexOf(' '+f+' ')<0})}
  hf.forEach(function(b){b.onclick=function(){filter(b.dataset.f)}});filter('top');
  $$('[data-kopieer]').forEach(function(b){b.onclick=function(){kopieer(d.getElementById(b.dataset.kopieer).innerText.trim())}});

  $$('[data-leeg]').forEach(function(b){b.onclick=function(){$$('.vinklijst input',b.closest('.vel')).forEach(function(c){c.checked=false;delete S.c[c.dataset.c]});bewaar();meld('Lijst leeggemaakt')}});

  /* mijn reeks */
  function v(k){return(S.v[k]||'').trim()}
  function reeks(){
    var naam=v('r-naam'),wie=v('r-wie'),st=v('r-streek'),vr=v('r-vraag'),re=v('r-regels'),ei=v('r-einde'),t='';
    if(naam||vr||wie){
      t='Mijn belofte\nIk maak '+(naam?'“'+naam+'”':'een reeks')+(wie?' voor '+wie:'')+(st?' in '+st:'')+'.'+(vr?' In elke aflevering beantwoord ik dezelfde vraag: '+vr:'')+(re?'\nVaste regels: '+re:'')+(ei?'\nZo eindigt elke aflevering: '+ei:'');
      t+='\n\nVoor je bio\n'+(st?'Restaurants en uitstapjes in '+st:'Restaurants en uitstapjes, eerlijk getest')+'\n'+(naam?'Reeks: '+naam:'Elke week een nieuwe aflevering')+'\nJij kiest de volgende plek, zet ze in de reacties';
    }
    $('#reeks-uit').textContent=t||'Vul hierboven minstens een naam of een vraag in. Je belofte en een voorstel voor je bio verschijnen hier.';
    $('#reeks-kopie').hidden=!t;
  }
  $('#reeks-kopie').onclick=function(){kopieer($('#reeks-uit').textContent)};

  /* sparringpartner */
  var SP=$$('[data-prompt]');SP.forEach(function(p){p._t=p.dataset.prompt});
  function sparring(){
    var g={naam:v('r-naam'),wie:v('r-wie'),streek:v('r-streek'),vraag:v('r-vraag'),regels:v('r-regels'),einde:v('r-einde'),afleveringen:v('r-twaalf'),bon:BV.some(function(p){return v(p[0])})?BV.map(function(p){return p[1]+': '+(v(p[0])||'-')}).join('\n'):'',
      cijfers:S.cijfers.map(function(o){var m=maten(o);return o.kanaal+', '+o.naam+': '+o.views+' weergaven, '+fmt(m.kijk)+'% kijkers na 3 s, per 1.000 weergaven: '+fmt(m.stuur)+' keer doorgestuurd, '+fmt(m.react)+' reacties, '+fmt(m.volg)+' nieuwe volgers'}).join('\n')};
    SP.forEach(function(p){p.textContent=p._t.replace(/\{(\w+)\|([^}]*)\}/g,function(_,k,leeg){return g[k]||'['+leeg+']'})});
  }

  /* draaibon */
  var BV=[['b-reeks','Reeks'],['b-plek','Plek'],['b-beeld','Eerste beeld'],['b-hook','Eerste zin'],['b-tekst','Tekst in beeld'],['b-momenten','Drie momenten'],['b-wending','Wending'],['b-oordeel','Oordeel'],['b-vraag','Reactievraag'],['b-stuur','Wie stuurt dit naar wie?']];
  function bon(){
    $('#bon-nr').textContent='Nr. '+(v('b-nr')||'1');
    var dl=$('#bon-dl');dl.innerHTML='';
    BV.forEach(function(p){var r=d.createElement('div');r.className='r';var a=d.createElement('dt'),b=d.createElement('dd');a.textContent=p[1];b.textContent=v(p[0])||(p[0]==='b-reeks'?v('r-naam'):'');r.append(a,b);dl.append(r)});
  }
  function bontekst(){return'DRAAIBON '+$('#bon-nr').textContent+'\n'+BV.map(function(p){return p[1]+': '+(v(p[0])||(p[0]==='b-reeks'?v('r-naam'):'')||'-')}).join('\n')}
  $('#bon-kopie').onclick=function(){kopieer(bontekst())};
  $('#bon-print').onclick=function(){root.classList.add('print-bon');print()};
  addEventListener('afterprint',function(){root.classList.remove('print-bon')});
  $('#bon-bewaar').onclick=function(){
    if(!BV.some(function(p){return v(p[0])})){meld('De bon is nog leeg');return}
    var o={nr:v('b-nr')||'1'};BV.forEach(function(p){o[p[0]]=v(p[0])});S.bonnen.push(o);
    var volgend=(parseInt(o.nr,10)||0)+1,rk=v('b-reeks');BV.forEach(function(p){delete S.v[p[0]]});S.v['b-nr']=String(volgend);if(rk)S.v['b-reeks']=rk;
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
  var CM=[['kijk','Kijkt nog na 3 s (%)'],['stuur','Doorgestuurd per 1.000'],['react','Reacties per 1.000'],['volg','Nieuwe volgers per 1.000']];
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
  function maten(o){return{kijk:o.kijk,stuur:o.stuur==null?null:o.stuur/o.views*1000,react:o.react==null?null:o.react/o.views*1000,volg:o.volg==null?null:o.volg/o.views*1000}}
  $('#cijferform').addEventListener('submit',function(e){
    e.preventDefault();var f=e.target,o={naam:f.naam.value.trim(),kanaal:f.kanaal.value,views:lees(f.views.value),kijk:lees(f.kijk.value,1),stuur:lees(f.stuur.value),react:lees(f.react.value),volg:lees(f.volg.value)},err=$('#cijferfout');
    ['views','kijk','stuur','react','volg'].forEach(function(k){f[k].removeAttribute('aria-invalid')});
    var mis=['views','kijk','stuur','react','volg'].filter(function(k){return o[k]!==null&&isNaN(o[k])})[0];
    if(mis){err.textContent='“'+f[mis].value.trim()+'” is geen getal dat we kunnen lezen. Schrijf bijvoorbeeld 1500, 1.500 of 12,3K.';err.hidden=false;f[mis].setAttribute('aria-invalid','true');f[mis].focus();return}
    if(!o.views){err.textContent='Vul het aantal weergaven in, een getal groter dan 0.';err.hidden=false;f.views.setAttribute('aria-invalid','true');f.views.focus();return}
    if(o.kijk!=null&&o.kijk>100){err.textContent='Kijkers na 3 seconden is een percentage: vul een getal van 0 tot 100 in.';err.hidden=false;f.kijk.focus();return}
    err.hidden=true;f.views.removeAttribute('aria-invalid');if(!o.naam)o.naam='Video '+(S.cijfers.length+1);
    S.cijfers.push(o);bewaar();sparring();var kan=o.kanaal;f.reset();f.kanaal.value=kan;cijfers();meld('Video toegevoegd');f.naam.focus();
  });
  function cijfers(){
    var u=$('#cijferuit');u.innerHTML='';
    if(!S.cijfers.length){var p=d.createElement('p');p.className='leeg';p.textContent='Nog geen video’s. Voeg er minstens vier toe van hetzelfde platform, dan zie je wat bij jou normaal is.';u.append(p);return}
    ['TikTok','Instagram'].forEach(function(k){
      var L=S.cijfers.filter(function(o){return o.kanaal===k&&num(o.views)});if(!L.length)return;
      var h=d.createElement('h3');h.textContent=k;u.append(h);
      var w=d.createElement('div');w.className='tabel';w.tabIndex=0;w.setAttribute('role','region');w.setAttribute('aria-label','Cijfers '+k);
      var t=d.createElement('table');t.className='cijfers';var tr=t.createTHead().insertRow();
      ['Video','Weergaven'].concat(CM.map(function(m){return m[1]}),['']).forEach(function(x){var c=d.createElement('th');c.scope='col';if(x)c.textContent=x;else{c.innerHTML='<span class="sr">Actie</span>'}tr.append(c)});
      var b=t.createTBody();L.forEach(function(o){var r=b.insertRow(),m=maten(o);[o.naam,fmt(num(o.views))].concat(CM.map(function(x){return fmt(m[x[0]])})).forEach(function(x){r.insertCell().textContent=x});
        var q=d.createElement('button');q.type='button';q.className='kopie';q.textContent='Wis';q.setAttribute('aria-label','Wis '+o.naam);q.onclick=function(){S.cijfers.splice(S.cijfers.indexOf(o),1);bewaar();cijfers();sparring();$('#cijferform').naam.focus()};r.insertCell().append(q)});
      var M={views:med(L.map(function(o){return num(o.views)}))};CM.forEach(function(x){M[x[0]]=med(L.map(function(o){return maten(o)[x[0]]}))});
      var fr=t.createTFoot().insertRow();['Jouw middelste video',fmt(M.views)].concat(CM.map(function(x){return fmt(M[x[0]])}),['']).forEach(function(x){var c=d.createElement('th');c.textContent=x;fr.append(c)});
      w.append(t);u.append(w);
      var p=d.createElement('p');
      if(L.length<4)p.textContent='Nog '+(4-L.length)+' te gaan. Met minder dan vier video’s zegt een vergelijking weinig.';
      else{
        var l=L[L.length-1],m=maten(l),R=L.slice(0,-1),B={};CM.forEach(function(x){B[x[0]]=med(R.map(function(o){return maten(o)[x[0]]}))});
        var tips={kijk:'Weinig kijkers bleven na 3 seconden. Verander volgende keer alleen je eerste beeld en eerste zin (les 3).',stuur:'Hij werd weinig doorgestuurd. Kies een idee waarbij je kijker meteen aan één vriend denkt (les 1 en 2).',react:'Er kwamen weinig reacties. Stel een vraag die je in drie woorden kan beantwoorden (les 7).',volg:'Weinig kijkers gingen volgen. Zeg in de video wat er volgende keer komt en kijk je profiel na (les 2).'},laag=null,ld=.8,hoog=null,hd=1.25;
        CM.forEach(function(x){if(m[x[0]]==null||!B[x[0]])return;var q=m[x[0]]/B[x[0]];if(q<ld){ld=q;laag=x[0]}if(q>hd){hd=q;hoog=x[0]}});
        var goed={kijk:'je begin hield mensen vast',stuur:'hij werd vaker doorgestuurd',react:'hij kreeg meer reacties',volg:'hij bracht meer volgers op'};
        p.textContent='“'+l.naam+'” tegenover je vorige video’s: '+(hoog?goed[hoog]+' dan normaal. Maak hier een variant op. ':'geen duidelijke uitschieter naar boven. ')+(laag?tips[laag]:'Geen duidelijk zwak punt. Hou je aanpak aan.');
      }
      u.append(p);
    });
  }

  /* notities naar bestand */
  $('#uitvoer').onclick=function(){var u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'})),a=d.createElement('a');a.href=u;a.download='mijn-cursusnotities.json';d.body.append(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(u)},2000)};
  $('#invoer').addEventListener('change',function(){var f=this.files[0],el=this;if(!f)return;f.text().then(function(t){var o=JSON.parse(t);if(!o||typeof o.v!=='object'||typeof o.c!=='object'||!o.v||!o.c)throw 0;S=normaal(o);bewaar();alles();meld('Notities geladen')}).catch(function(){meld('Dit bestand bevat geen notities van deze cursus. Kies het bestand mijn-cursusnotities.json.')}).then(function(){el.value=''})});
  $('#wis').onclick=function(){if(this.dataset.zeker){S=normaal({});bewaar();delete this.dataset.zeker;this.textContent='Wis alles';alles();meld('Alles gewist')}else zeker(this,'Wis alles')};

  function ververs(){reeks();bon();sparring()}
  function alles(){vul();tempo();ververs();bonnen();cijfers();stand()}
  var _b=$('#bon-bewaar').onclick;$('#bon-bewaar').onclick=function(){_b();bonnen()};
  alles();toon(doel(),!!doel());
})();
