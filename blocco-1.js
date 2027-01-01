/* Blocco unico modifiche 1 — Stefano 1 gennaio 2027, Elia */
(function(){
var css=`nav.bar{overflow-x:hidden!important}nav.bar button{flex:1 1 0!important;min-width:0!important;font-size:9.5px!important;padding:5px 1px!important}nav.bar button .ic{font-size:18px!important}.b1win{position:fixed;inset:0;background:rgba(0,0,0,.72);z-index:60;display:flex;align-items:flex-end;justify-content:center}.b1sheet{background:#101018;color:#fff;width:100%;max-width:640px;max-height:92vh;overflow:auto;border-radius:22px 22px 0 0;padding:20px 18px 28px;border:1px solid #34344a}.b1sheet h3{font-size:24px;margin:4px 0 14px}.b1sheet label{display:block;margin:12px 0 6px;color:#c9c9d4}.b1sheet input,.b1sheet select{width:100%;box-sizing:border-box;background:#1a1a28;color:#fff;border:1px solid #34344a;border-radius:12px;padding:13px;font-size:16px}.b1row{display:flex;gap:10px;margin-top:16px}.b1row button{flex:1}`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function addDays(d,n){var x=new Date(d+'T12:00');x.setDate(x.getDate()+n);return x.toISOString().slice(0,10)}
function dateFields(w){
 if(w.tipo==='Routine')return '<label>Data inizio *</label><input type="date" id="wDal" value="'+(w.dal||'')+'">';
 if(w.tipo==='Festa')return '<label>Giorno *</label><input type="date" id="wDal" value="'+(w.dal||'')+'">';
 if(w.tipo==='Vacanza')return '<div class="row"><div><label>Data inizio *</label><input type="date" id="wDal" value="'+(w.dal||'')+'"></div><div><label>Quanti giorni *</label><input type="number" min="1" max="31" id="wGiorni" value="'+(w.giorni||'')+'" placeholder="Es. 7"></div></div>';
 return '<div class="row"><div><label>Dal *</label><input type="date" id="wDal" value="'+(w.dal||'')+'"></div><div><label>Al *</label><input type="date" id="wAl" value="'+(w.al||'')+'"></div></div>';
}
window.vCrea=function(){var w=wiz;if(!w)return '';
 var h='<h2>Crea evento / Nuovo Spazio</h2><div class="steps"><span class="'+(w.passo===0?'on':'')+'">1 · Tipo e nome</span><span class="'+(w.passo===1?'on':'')+'">2 · Partecipanti</span></div>';
 if(w.passo===0)h+='<div class="card"><label>Tipo</label><select id="wTipo">'+['Routine','Evento','Vacanza','Festa'].map(function(t){return '<option '+(w.tipo===t?'selected':'')+'>'+t+'</option>'}).join('')+'</select><label>Nome *</label><input id="wNome" value="'+esc(w.nome)+'" placeholder="Es. Settimana a casa">'+dateFields(w)+'<div class="row"><button class="btn sec" id="wEsci">Esci</button><button class="btn" id="wAvanti">Avanti →</button></div></div>';
 if(w.passo===1)h+='<div class="card"><h3>Partecipanti</h3>'+w.partecipanti.map(function(p,i){return '<div class="listitem"><div class="grow">👤 '+esc(p.nome)+(p.nota?' <span class="tag bad">'+esc(p.nota)+'</span>':'')+'</div><button class="btn small sec" data-del="'+i+'">✕</button></div>'}).join('')+'<button class="btn sec" id="wNuovoP">＋ Nuovo partecipante</button><div id="boxNP"></div><div class="row"><button class="btn sec" id="wEsci">Esci</button><button class="btn sec" id="wIndietro">← Indietro</button><button class="btn" id="wCrea">Crea spazio</button></div></div>';
 return h};
function sheet(html){closeSheet();var d=document.createElement('div');d.className='b1win';d.id='b1win';d.innerHTML='<div class="b1sheet">'+html+'</div>';document.body.appendChild(d);return d}
function closeSheet(){var d=document.getElementById('b1win');if(d)d.remove()}
var ALL=['Glutine','Crostacei','Uova','Pesce','Arachidi','Soia','Latte / lattosio','Frutta a guscio','Sedano','Senape','Sesamo','Solfiti','Lupini','Molluschi'];
var ESC=['Carne','Maiale','Aglio','Cipolla','Piccante'];
function selAll(n){return '<label>'+n+'</label><select data-all="'+n+'"><option>Nessuna</option><option>Allergia</option><option>Intolleranza</option><option>Non gradito</option></select>'}
window.bindCrea=function(){var w=wiz;if(!w)return;
 var es=document.getElementById('wEsci');if(es)es.onclick=function(){wiz=null;vista='home';render()};
 if(w.passo===0){
  document.getElementById('wTipo').onchange=function(){w.tipo=this.value;w.nome=document.getElementById('wNome').value;var d=document.getElementById('wDal');if(d)w.dal=d.value;render()};
  document.getElementById('wAvanti').onclick=function(){
   w.tipo=document.getElementById('wTipo').value;w.nome=document.getElementById('wNome').value.trim();w.dal=document.getElementById('wDal').value;
   if(!w.nome)return alert('Nome obbligatorio.');
   if(!w.dal)return alert('Data obbligatoria.');
   if(w.tipo==='Routine'||w.tipo==='Festa'){w.al=w.dal}
   else if(w.tipo==='Vacanza'){w.giorni=+document.getElementById('wGiorni').value;if(!w.giorni||w.giorni<1)return alert('Inserisci quanti giorni.');w.al=addDays(w.dal,w.giorni-1)}
   else{w.al=document.getElementById('wAl').value;if(!w.al)return alert('Data fine obbligatoria.');if(w.al<w.dal)return alert('La data fine è prima dell’inizio.')}
   w.passo=1;render()};}
 if(w.passo===1){
  document.querySelectorAll('[data-del]').forEach(function(b){b.onclick=function(){w.partecipanti.splice(+b.dataset.del,1);render()}});
  document.getElementById('wIndietro').onclick=function(){w.passo=0;render()};
  document.getElementById('wCrea').onclick=function(){
   var s={id:DB.seq++,nome:w.nome,tipo:w.tipo,dal:w.dal,al:w.al,giorni:w.giorni||null,partecipanti:w.partecipanti,impostazioni:{lista:true,saldi:true,chat:true},menu:{},lista:[],spese:[],chat:[],archiviato:false};
   DB.spazi.push(s);spazioId=s.id;salva();wiz=null;vista='organizza';render()};
  document.getElementById('wNuovoP').onclick=function(){
   sheet('<h3>Nuovo partecipante</h3><button class="btn sec" id="npMan">✍️ Inserisci tu i dati</button><button class="btn sec" id="npMail">✉️ Invita via email</button><div class="b1row"><button class="btn sec" id="npChiudi">Esci</button></div>');
   document.getElementById('npChiudi').onclick=closeSheet;
   document.getElementById('npMail').onclick=function(){
    sheet('<h3>Invita via email</h3><label>Email da invitare</label><input id="npEmail" inputmode="email" placeholder="nome@esempio.it"><p class="mut">Conferma apre la mail di invito pronta da inviare.</p><div class="b1row"><button class="btn sec" id="npInd">Indietro</button><button class="btn" id="npConf">Conferma</button></div>');
    document.getElementById('npInd').onclick=function(){closeSheet();document.getElementById('wNuovoP').click()};
    document.getElementById('npConf').onclick=function(){var m=document.getElementById('npEmail').value.trim();if(!m||m.indexOf('@')<0)return alert('Scrivi una email valida.');
     w.partecipanti.push({nome:m,nota:'invito email'});closeSheet();render();
     location.href='mailto:'+encodeURIComponent(m)+'?subject='+encodeURIComponent('Invito in Menù e spesa')+'&body='+encodeURIComponent('Ti invito in Menù e spesa: apri https://stefano-corazza.github.io/menu-e-spesa/ e crea il tuo profilo con il tuo nome.');};};
   document.getElementById('npMan').onclick=function(){datiPersonali({})};
  };
 }
 function datiPersonali(p){
  sheet('<h3>Dati personali</h3><label>Nome *</label><input id="pNome" value="'+esc(p.nome||'')+'" placeholder="Nome"><label>Mail (mai mostrata agli altri)</label><input id="pMail" inputmode="email" value="'+esc(p.email||'')+'" placeholder="es. nome@esempio.it"><label>Telefono (nascosto di base)</label><input id="pTel" inputmode="tel" value="'+esc(p.telefono||'')+'" placeholder="es. +39 333 1234567"><label>Chi può vedere il mio telefono?</label><select id="pPriv"><option>Nessuno: telefono nascosto</option><option>Solo partecipanti dello spazio</option><option>Tutti</option></select><div class="b1row"><button class="btn sec" id="pEsci">Esci</button><button class="btn" id="pConf">Conferma</button></div>');
  document.getElementById('pEsci').onclick=closeSheet;
  document.getElementById('pConf').onclick=function(){p.nome=document.getElementById('pNome').value.trim();if(!p.nome)return alert('Nome obbligatorio.');
   p.email=document.getElementById('pMail').value.trim();p.telefono=document.getElementById('pTel').value.trim();p.privacyTelefono=document.getElementById('pPriv').value;allergie(p)};}
 function allergie(p){
  sheet('<h3>Allergie e intolleranze</h3><p class="mut">14 allergeni UE</p>'+ALL.map(selAll).join('')+'<h3 style="margin-top:22px">Esclusioni personali</h3>'+ESC.map(selAll).join('')+'<div class="b1row"><button class="btn sec" id="aInd">Indietro</button><button class="btn" id="aConf">Conferma</button></div>');
  document.getElementById('aInd').onclick=function(){datiPersonali(p)};
  document.getElementById('aConf').onclick=function(){var note=[];document.querySelectorAll('[data-all]').forEach(function(s){if(s.value!=='Nessuna')note.push(s.dataset.all+': '+s.value)});p.nota=note.join(', ');p.allergie=note;preferenze(p)};}
 function preferenze(p){
  sheet('<h3>Preferenze alimentari</h3><label>Preferenze</label><input id="pPref" placeholder="es. pasta il lunedì, poco piccante"><label>Stile alimentare</label><select id="pStile"><option>Onnivoro</option><option>Vegetariano</option><option>Vegano</option><option>Pescetariano</option><option>Altro</option></select><div class="b1row"><button class="btn sec" id="prInd">Indietro</button><button class="btn" id="prSalva">✓ Salva e torna a Partecipanti</button></div>');
  document.getElementById('prInd').onclick=function(){allergie(p)};
  document.getElementById('prSalva').onclick=function(){p.preferenze=document.getElementById('pPref').value.trim();p.stile=document.getElementById('pStile').value;w.partecipanti.push(p);closeSheet();render()};}
};
if(window.vista==='crea')render();
})();
