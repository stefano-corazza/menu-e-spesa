/* Organizzazione copia Beta 1.5: Food / No Food / Altre spese / Lista */
(function(){
function vai(v){vista=v;render()}
function altreSpese(){
  const s=spazio();if(!s)return;
  s.altreSpese=s.altreSpese||[];s.budgetAltre=s.budgetAltre||'';
  const tot=s.altreSpese.reduce((a,x)=>a+(+x.tot||0),0);
  const app=document.querySelector('#app');
  app.innerHTML=`<button class="btn small sec" id="asBack">← Organizzazione</button>
  <h2 style="margin-top:8px">Altre spese — ${esc(s.nome)}</h2>
  <p class="mut">Spese varie, non supermercato: budget e totale propri, separati da Food e No Food.</p>
  <div class="card"><h3>Riepilogo</h3>
  <div class="kv"><span>Totale Altre spese</span><b>${eur(tot)}</b></div>
  ${s.budgetAltre?`<div class="kv"><span>Budget mensile</span><b>${eur(+s.budgetAltre)}</b></div><div class="kv"><span>Restano</span><b>${eur(+s.budgetAltre-tot)}</b></div>`:''}
  <label>Budget mensile (€)</label><input id="asBudget" type="number" min="0" value="${esc(s.budgetAltre)}" placeholder="Es. 200">
  <button class="btn sec" id="asSalvaBudget">Salva budget</button></div>
  <div class="card"><h3>Aggiungi spesa</h3>
  <label>Descrizione *</label><input id="asDesc" placeholder="Es. Benzina, farmacia, abbonamento">
  <label>Categoria</label><select id="asCat">${['Casa','Trasporti','Salute','Svago','Abbonamenti','Altro'].map(c=>`<option>${c}</option>`).join('')}</select>
  <label>Importo (€) *</label><input id="asTot" type="number" min="0" step="0.01" placeholder="0,00">
  <label>Chi ha pagato</label><select id="asPag">${s.partecipanti.map(p=>`<option ${p.nome===utente?'selected':''}>${esc(p.nome)}</option>`).join('')}</select>
  <label>Data</label><input id="asData" type="date" value="${oggi()}">
  <button class="btn" id="asAdd">＋ Aggiungi spesa</button></div>
  <div class="card"><h3>Elenco</h3>
  ${s.altreSpese.length?s.altreSpese.slice().reverse().map(x=>`<div class="listitem"><div class="grow"><b>${esc(x.desc)}</b><br><span class="mut">${esc(x.cat)} · ${esc(x.data)} · pagato da ${esc(x.pagante)}</span></div><b>${eur(x.tot)}</b><button class="btn small sec" data-asdel="${x.id}">🗑️</button></div>`).join(''):'<p class="mut">Nessuna altra spesa ancora.</p>'}
  </div>`;
  document.querySelector('#asBack').onclick=()=>vai('organizza');
  document.querySelector('#asSalvaBudget').onclick=()=>{s.budgetAltre=document.querySelector('#asBudget').value;salva();altreSpese()};
  document.querySelector('#asAdd').onclick=()=>{
    const desc=document.querySelector('#asDesc').value.trim();
    const tot2=parseFloat(document.querySelector('#asTot').value);
    if(!desc||!(tot2>0)){alert('Descrizione e importo sono obbligatori.');return}
    const e={id:DB.seq++,desc,cat:document.querySelector('#asCat').value,tot:Math.round(tot2*100)/100,pagante:document.querySelector('#asPag').value,data:document.querySelector('#asData').value||oggi(),ambito:'altre'};
    s.altreSpese.push(e);
    s.spese=s.spese||[];s.spese.push({id:e.id,desc:'Altre spese: '+desc,tot:e.tot,pagante:e.pagante,tra:s.partecipanti.map(p=>p.nome),ambito:'altre',data:e.data});
    DB.saldi.push({desc:s.nome+': '+desc,tot:e.tot,pagante:e.pagante,tra:s.partecipanti.map(p=>p.nome),data:e.data});
    salva();altreSpese();
  };
  document.querySelectorAll('[data-asdel]').forEach(b=>b.onclick=()=>{
    conferma('Eliminare la spesa?','Viene tolta da Altre spese. Dispensa e altre spese non si toccano.',()=>{
      s.altreSpese=s.altreSpese.filter(x=>x.id!==+b.dataset.asdel);salva();altreSpese();
    });
  });
}
window.vOrganizza=function(){
  if(serveSpazio())return'';const s=spazio();
  const lista=s.lista||[];
  const food=lista.filter(x=>x.ambito!=='nofood');
  const nf=lista.filter(x=>x.ambito==='nofood');
  const totFood=food.reduce((a,x)=>a+(+x.prezzo||0)*(+x.qta||1),0);
  const totNF=nf.reduce((a,x)=>a+(+x.prezzo||0)*(+x.qta||1),0);
  const budget=(typeof org!=='undefined'&&org&&org.budget)?+org.budget:0;
  const pend=s.pastiDaConfermare||[];
  const oggiPiatti=s.piattiOggi||[];
  const dataOggi=new Date().toLocaleDateString('it-IT',{weekday:'long',day:'numeric',month:'long'});
  return `<h2>${esc(s.nome)}</h2>
  <p class="mut">${esc(s.tipo||'Routine')} · tutto qui dentro è solo di questo spazio · Organizzatori: ${s.partecipanti.map(p=>esc(p.nome)).join(', ')} · sei organizzatore</p>
  <p><b>Organizzazione solo di ${esc(s.nome)}: scegli Food o No Food</b></p>
  <h2 style="font-size:34px;margin:14px 0 2px">Oggi, ${esc(utente)}</h2>
  <p class="mut">${esc(s.nome)} · ${dataOggi}</p>
  <h3>⌂ Organizzazione</h3><h3>Spesa</h3>
  ${pend.length?`<div class="card" style="border:2px solid #ff7a00"><h3>Cosa si è consumato? (${pend.length} pasti da confermare)</h3>
  <p>La data di questi pasti è passata: conferma le quantità reali per tenere aggiornata la dispensa. Finché non confermi, gli ingredienti restano prenotati e non risultano liberi per gli altri giorni. Si scala solo la dispensa di riferimento dello spazio del pasto; le dispense collegate restano separate.</p>
  ${pend.map((m,i)=>`<div class="card"><p class="mut">${esc(m.giorno||'')} · ${esc(m.pasto||'')} · ${esc(s.nome)}</p><h3>${esc(m.titolo||'Pasto')}</h3><p class="mut">${esc(m.dettaglio||'')}</p><p class="mut">Da ricetta: ${esc(m.ingredienti||'')}</p><button class="btn" data-consumo="${i}">Conferma consumo</button> <button class="btn sec" data-noncucinato="${i}">Non cucinato</button></div>`).join('')}</div>`:''}
  <div class="grid2">
    <div class="tile" id="oFood" style="min-height:108px;text-align:left;align-items:flex-start"><span class="ic" style="color:#ff2fb3">🍴</span><span>Food</span><b>${eur(totFood)}</b><span class="mut" style="display:block">alla cassa${budget?' · budget '+eur(budget):''}</span></div>
    <div class="tile" id="oNF" style="min-height:108px;text-align:left;align-items:flex-start"><span class="ic" style="color:#ff2fb3">🧺</span><span>No Food</span><b>${eur(totNF)}</b><span class="mut" style="display:block">in lista · ${nf.filter(x=>!x.preso).length} prodotti</span></div>
  </div>
  <div id="oFoodScelte" style="display:none"><div class="grid2">
    <div class="tile" id="oAuto"><span class="ic">🤖</span><span>Automatico</span></div>
    <div class="tile" id="oMan"><span class="ic">✍️</span><span>Manuale</span></div>
  </div></div>
  <h3>Piatti di oggi</h3>
  ${oggiPiatti.length?`<div style="display:flex;gap:10px;overflow-x:auto">${oggiPiatti.map(m=>`<div class="card" style="min-width:78%"><p class="mut">${esc((m.pasto||'').toUpperCase())} · ${esc((m.portata||'').toUpperCase())} · ${esc(m.persone||1)} PERSONE</p><h3>🍴 ${esc(m.titolo||'Piatto')} ›</h3></div>`).join('')}</div><p class="mut">Scorri i piatti col dito: un tocco seleziona, un secondo tocco apre.</p>`:'<p class="mut">Nessun piatto di oggi ancora.</p>'}
  <h3>☑ Sondaggi</h3>
  <div class="card" id="oSondaggi"><h3 style="color:#ff2fb3">☑ Sondaggi <span style="float:right">›</span></h3><p class="mut">Solo organizzatori: crea sondaggi per questo spazio e vedi i risultati.</p></div>
  <div class="card"><p>Sei in ${esc(s.nome)}: Spesa (Food, No Food e Altro), Budget, Calendario, Menù, Lista spesa, Spesa fatta, Conti e Dispensa sono solo di questa sezione.</p></div>`;
};
window.bindOrganizza=function(){
  document.querySelectorAll('[data-torna]').forEach(b=>b.onclick=()=>vai(b.dataset.torna));
  const on=(id,fn)=>{const e=document.querySelector(id);if(e)e.onclick=fn};
  on('#oAuto',()=>{if(!org||org.tipo!=='auto')org={tipo:'auto',passo:0,giorni:{},budget:'',commensali:spazio().partecipanti.map(p=>p.nome),pref:'nessuna',menuGen:null};vai('auto')});
  on('#oMan',()=>{if(!org||org.tipo!=='man')org={tipo:'man',passo:0,commensali:spazio().partecipanti.map(p=>p.nome),scelte:{}};vai('manuale')});
  on('#oFood',()=>{const e=document.querySelector('#oFoodScelte');e.style.display=e.style.display==='none'?'block':'none'});on('#oNF',()=>vai('nofood'));
  on('#oLista',()=>vai('lista'));
  on('#oGestisci',()=>vai('gestisci'));
  on('#oAltre',altreSpese);on('#oSondaggi',()=>alert('Sondaggi: da collegare database vero.'));document.querySelectorAll('[data-consumo],[data-noncucinato]').forEach(b=>b.onclick=()=>{const i=+(b.dataset.consumo??b.dataset.noncucinato);spazio().pastiDaConfermare.splice(i,1);salva();render()});
};
if(typeof vista!=='undefined'&&vista==='organizza')render();
})();
/* Ritorno Organizzazione da Lista spesa */
setInterval(function(){
  try{
    if(typeof vista==='undefined'||vista!=='lista')return;
    if(document.querySelector('#orgBackLista'))return;
    var app=document.querySelector('#app');if(!app)return;
    var b=document.createElement('button');b.id='orgBackLista';b.className='btn small sec';b.textContent='← Organizzazione';
    b.onclick=function(){vista='organizza';render()};
    app.prepend(b);
  }catch(e){}
},400);
/* Menù basso solo in Organizzazione */
(function(){
  var st=document.createElement('style');
  st.textContent='body.orgMenu nav.bar{display:flex!important;overflow-x:hidden!important}body.orgMenu nav.bar button{flex:1 1 0!important;min-width:0!important;font-size:9.5px!important;padding:5px 1px!important}body.orgMenu nav.bar button .ic{font-size:18px!important}';
  document.head.appendChild(st);
  setInterval(function(){
    try{document.body.classList.toggle('orgMenu',typeof vista!=='undefined'&&vista==='organizza'&&!!utente);}catch(e){}
  },300);
})();

/* Etichette menù basso Beta 1.5 */
try{BAR[0][2]='Tuoi spazi';BAR[2][2]='Lista spesa';BAR[6]=['chat','💬','Chat'];if(typeof vista!=='undefined'&&vista==='organizza')render();}catch(e){}
