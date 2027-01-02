/* Mattoncino 2: profilo e spazi + correzioni passi/errore visibile */
(function(){
const css=document.createElement('style');
css.textContent=`.m2err{position:sticky;top:8px;z-index:80;background:#ff2ea6;color:#fff;font-weight:700;border:2px solid #fff;border-radius:14px;padding:14px 16px;margin:10px 0;box-shadow:0 8px 30px rgba(0,0,0,.5)}
.m2bad{outline:3px solid #ff2ea6!important;border-color:#ff2ea6!important}
.m2row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.m2row button{flex:1 1 30%}
.m2spazio{border-top:1px solid var(--bord);padding:12px 0}.m2spazio:first-of-type{border-top:0}`;
document.head.appendChild(css);

function fixPassi(root){
  const walker=document.createTreeWalker(root||document.body,NodeFilter.SHOW_TEXT);
  let n;while(n=walker.nextNode()){
    if(/di 4|Quattro passi|4 passi/.test(n.nodeValue)){
      n.nodeValue=n.nodeValue.replace(/Passo (\d) di 4/g,'Passo $1 di 3').replace(/Quattro passi/g,'Tre passi').replace(/4 passi/g,'3 passi');
    }
  }
}
fixPassi();
new MutationObserver(()=>fixPassi()).observe(document.body,{childList:true,subtree:true});

function mostraErrore(msg){
  document.querySelectorAll('.m2err').forEach(e=>e.remove());
  const d=document.createElement('div');d.className='m2err';d.setAttribute('role','alert');
  d.textContent='⚠️ '+msg;
  const app=document.querySelector('#app');if(app)app.prepend(d);
  d.scrollIntoView({behavior:'smooth',block:'start'});
  setTimeout(()=>d.remove(),7000);
}
const alertOrig=window.alert.bind(window);
window.alert=function(msg){mostraErrore(String(msg||'Controlla i campi obbligatori.'));};
document.addEventListener('click',function(e){
  const b=e.target.closest('button');if(!b)return;
  if(!/Avanti|Crea spazio|Crea ed entra/.test(b.textContent))return;
  setTimeout(()=>{
    document.querySelectorAll('#app input,#app select').forEach(f=>{
      const vuoto=!String(f.value||'').trim();
      const obbligatorio=/\*|obbligatori/i.test((f.closest('div')||{}).textContent||'')||f.required;
      f.classList.toggle('m2bad',vuoto&&obbligatorio);
    });
  },50);
},true);

/* Profilo completo */
const profiloOrig=window.apriProfilo;
window.apriProfilo=function(){
  if(typeof utente==='undefined'||!utente||!prof())return;
  const p=prof();p.allergie=p.allergie||[];p.colori=p.colori||{};
  dlg(`<h3>Il tuo profilo — ${esc(utente)}</h3>
  <p class="mut">Dati salvati su questo dispositivo.</p>
  <label>Email</label><input id="m2Email" type="email" value="${esc(p.email||'')}" placeholder="nome@esempio.it">
  <label>Cellulare</label><input id="m2Cell" type="tel" value="${esc(p.cellulare||'')}" placeholder="333 0000000">
  <label>Preferenze alimentari</label><input id="m2Pref" value="${esc(p.preferenze||'')}" placeholder="Es. onnivoro, vegetariano…">
  <label>Tema</label><select id="m2Tema">${[['notte-pop','Notte Pop'],['giorno','Giorno chiaro'],['mare','Mare'],['bosco','Bosco']].map(t=>`<option value="${t[0]}" ${p.tema===t[0]?'selected':''}>${t[1]}</option>`).join('')}</select>
  <div class="row"><div><label>Colore principale</label><input type="color" id="m2C1" value="${esc(p.colori.acc||'#ff2ea6')}"></div>
  <div><label>Colore secondario</label><input type="color" id="m2C2" value="${esc(p.colori.acc2||'#ff7a00')}"></div></div>
  <label>Allergie / intolleranze</label>
  <div>${DATA.allergens.map(a=>`<label style="display:inline-block;margin:3px 6px 3px 0;color:var(--txt);font-size:14px"><input type="checkbox" class="m2Alg" value="${esc(algId(a))}" ${p.allergie.includes(algId(a))?'checked':''} style="width:17px;height:17px;vertical-align:-3px"> ${esc(a)}</label>`).join('')}</div>
  <button class="btn" id="m2SalvaProfilo">Salva profilo</button>
  <button class="btn sec" id="m2Esci">Esci (logout)</button>
  <button class="btn sec" onclick="chiudiDlg()">Chiudi</button>`);
  document.querySelector('#m2SalvaProfilo').onclick=()=>{
    p.email=document.querySelector('#m2Email').value.trim();
    p.cellulare=document.querySelector('#m2Cell').value.trim();
    p.preferenze=document.querySelector('#m2Pref').value.trim();
    p.tema=document.querySelector('#m2Tema').value;
    p.colori={acc:document.querySelector('#m2C1').value,acc2:document.querySelector('#m2C2').value};
    p.allergie=[...document.querySelectorAll('.m2Alg:checked')].map(x=>x.value);
    salva();chiudiDlg();render();mostraErrore('Profilo salvato ✓');
  };
  document.querySelector('#m2Esci').onclick=()=>{chiudiDlg();conferma('Vuoi uscire?','Torni alla scelta del profilo. I dati restano salvati su questo dispositivo.',()=>{utente=null;spazioId=null;vista='home';render()})};
};
const chip=document.querySelector('#chipUtente'),gear=document.querySelector('#gear');
if(chip)chip.onclick=()=>window.apriProfilo();
if(gear)gear.onclick=()=>window.apriProfilo();

/* Gestione spazi in Home */
function schedaSpazi(){
  if(typeof utente==='undefined'||!utente||vista!=='home')return;
  if(document.querySelector('#m2Spazi'))return;
  const app=document.querySelector('#app');if(!app)return;
  const card=document.createElement('div');card.className='card';card.id='m2Spazi';
  const lista=DB.spazi||[];
  card.innerHTML=`<h3>Gestisci i tuoi spazi</h3>`+(lista.length?lista.map(s=>`
    <div class="m2spazio"><b>${esc(s.nome)}</b> <span class="mut">${esc(s.tipo||'')}${s.dal?' · '+esc(s.dal)+(s.al&&s.al!==s.dal?' → '+esc(s.al):''):''}${s.archiviato?' · archiviato':''}</span>
    <div class="mut">👥 ${(s.partecipanti||[]).map(p=>esc(p.nome)).join(', ')||'—'}</div>
    <div class="m2row">
      ${s.archiviato?`<button class="btn small" data-m2="riattiva" data-id="${s.id}">Riattiva</button>`:`<button class="btn small" data-m2="apri" data-id="${s.id}">Apri</button>`}
      <button class="btn small sec" data-m2="modifica" data-id="${s.id}">Modifica</button>
      <button class="btn small sec" data-m2="partecipanti" data-id="${s.id}">Partecipanti</button>
      ${s.archiviato?'':`<button class="btn small sec" data-m2="archivia" data-id="${s.id}">Archivia</button>`}
      <button class="btn small sec" data-m2="elimina" data-id="${s.id}">Elimina</button>
    </div></div>`).join(''):'<p class="mut">Nessuno spazio ancora: creane uno con Nuovo Spazio.</p>');
  app.appendChild(card);
  card.querySelectorAll('[data-m2]').forEach(b=>b.onclick=()=>azioneSpazio(b.dataset.m2,+b.dataset.id));
}
function trova(id){return DB.spazi.find(s=>s.id===id)}
function azioneSpazio(azione,id){
  const s=trova(id);if(!s)return;
  if(azione==='apri'){spazioId=id;vista='organizza';render();return}
  if(azione==='riattiva'){s.archiviato=false;salva();render();return}
  if(azione==='archivia'){conferma('Archiviare lo spazio?','Resta salvato e lo riattivi dalla Home. Dispensa e Saldi non si toccano.',()=>{s.archiviato=true;if(spazioId===id)spazioId=null;salva();vista='home';render()});return}
  if(azione==='elimina'){conferma('Eliminare lo spazio?','Lo spazio sparisce del tutto. Dispensa, Saldi e gli altri spazi NON si toccano.',()=>{DB.spazi=DB.spazi.filter(x=>x.id!==id);if(spazioId===id)spazioId=null;salva();vista='home';render()});return}
  if(azione==='modifica'){
    dlg(`<h3>Modifica spazio</h3>
    <label>Nome *</label><input id="m2Nome" value="${esc(s.nome)}">
    <label>Tipo</label><select id="m2Tipo">${['Routine','Evento','Vacanza','Festa'].map(t=>`<option ${s.tipo===t?'selected':''}>${t}</option>`).join('')}</select>
    <label>Data inizio *</label><input id="m2Dal" type="date" value="${esc(s.dal||'')}">
    <label>Data fine</label><input id="m2Al" type="date" value="${esc(s.al||'')}">
    <button class="btn" id="m2SalvaSpazio">Salva modifiche</button>
    <button class="btn sec" onclick="chiudiDlg()">Annulla</button>`);
    document.querySelector('#m2SalvaSpazio').onclick=()=>{
      const nome=document.querySelector('#m2Nome').value.trim(),dal=document.querySelector('#m2Dal').value;
      if(!nome||!dal){mostraErrore('Nome e data inizio sono obbligatori.');return}
      s.nome=nome;s.tipo=document.querySelector('#m2Tipo').value;s.dal=dal;
      s.al=document.querySelector('#m2Al').value||dal;
      if(s.al<s.dal){mostraErrore('La data fine non può essere prima della data inizio.');return}
      salva();chiudiDlg();render();
    };return;
  }
  if(azione==='partecipanti'){
    s.partecipanti=s.partecipanti||[];
    dlg(`<h3>Partecipanti — ${esc(s.nome)}</h3>
    ${s.partecipanti.map((p,i)=>`<div class="listitem"><div class="grow">👤 ${esc(p.nome)}${p.nota?' · '+esc(p.nota):''}</div>${p.nome!==utente?`<button class="btn small sec" data-m2rp="${i}">Rimuovi</button>`:''}</div>`).join('')}
    <label>Aggiungi partecipante</label><input id="m2NuovoPart" placeholder="Nome">
    <button class="btn" id="m2AddPart">Aggiungi</button>
    <button class="btn sec" onclick="chiudiDlg()">Chiudi</button>`);
    document.querySelectorAll('[data-m2rp]').forEach(b=>b.onclick=()=>{s.partecipanti.splice(+b.dataset.m2rp,1);salva();chiudiDlg();render()});
    document.querySelector('#m2AddPart').onclick=()=>{
      const n=document.querySelector('#m2NuovoPart').value.trim();
      if(!n){mostraErrore('Scrivi il nome del partecipante.');return}
      if(s.partecipanti.some(p=>p.nome.toLowerCase()===n.toLowerCase())){mostraErrore('Partecipante già presente.');return}
      s.partecipanti.push({nome:n,nota:''});salva();chiudiDlg();render();
    };
  }
}
const renderOrig=window.render;
if(typeof renderOrig==='function'){
  window.render=function(){renderOrig();fixPassi();schedaSpazi();};
}
schedaSpazi();
})();
