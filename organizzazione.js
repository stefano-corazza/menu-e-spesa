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
  const nLista=(s.lista||[]).filter(x=>!x.preso).length;
  const totAltre=(s.altreSpese||[]).reduce((a,x)=>a+(+x.tot||0),0);
  return `<button class="btn small sec" data-torna="home">← I tuoi spazi</button>
  <h2 style="margin-top:8px">Organizzazione</h2>
  <p class="mut">${esc(s.nome)} · ${esc(s.tipo||'')} · 👥 ${s.partecipanti.map(p=>esc(p.nome)).join(', ')}</p>
  <details class="card"><summary><b>Come funziona</b></summary>
  <p class="mut" style="margin-top:8px">Food organizza menù e spesa alimentare. No Food gestisce scorte e prodotti non alimentari. Altre spese registra spese varie con budget proprio. Lista spesa raccoglie Food e No Food da comprare.</p></details>
  <div class="card"><h3>🍝 Food</h3><p class="mut">Menù, partecipanti, calendario, carrello e conti.</p>
  <div class="grid2">
    <div class="tile" id="oAuto"><span class="ic">🤖</span><span>Automatico</span></div>
    <div class="tile" id="oMan"><span class="ic">✍️</span><span>Manuale</span></div>
  </div></div>
  <div class="grid2">
    <div class="tile" id="oNF"><span class="ic">🧴</span><span>No Food</span></div>
    <div class="tile" id="oAltre"><span class="ic">🧾</span><span>Altre spese${totAltre?' · '+eur(totAltre):''}</span></div>
    <div class="tile" id="oLista"><span class="ic">🛒</span><span>Lista spesa${nLista?' · '+nLista:''}</span></div>
    <div class="tile" id="oGestisci"><span class="ic">🗂️</span><span>Gestisci spazio</span></div>
  </div>`;
};
window.bindOrganizza=function(){
  document.querySelectorAll('[data-torna]').forEach(b=>b.onclick=()=>vai(b.dataset.torna));
  const on=(id,fn)=>{const e=document.querySelector(id);if(e)e.onclick=fn};
  on('#oAuto',()=>{if(!org||org.tipo!=='auto')org={tipo:'auto',passo:0,giorni:{},budget:'',commensali:spazio().partecipanti.map(p=>p.nome),pref:'nessuna',menuGen:null};vai('auto')});
  on('#oMan',()=>{if(!org||org.tipo!=='man')org={tipo:'man',passo:0,commensali:spazio().partecipanti.map(p=>p.nome),scelte:{}};vai('manuale')});
  on('#oNF',()=>vai('nofood'));
  on('#oLista',()=>vai('lista'));
  on('#oGestisci',()=>vai('gestisci'));
  on('#oAltre',altreSpese);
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
