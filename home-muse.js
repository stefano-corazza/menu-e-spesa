/* Home uguale Beta 1.5 Muse — mattoncino 1, Elia per Stefano */
(function(){
  var css = `
  body{padding-bottom:24px;background:#050508}
  header{display:none!important}
  main{max-width:640px;padding:18px 16px 40px}
  .mh-top{display:flex;align-items:center;gap:10px;margin:2px 0 18px}
  .mh-title{color:#ff2ea6;font-weight:800;font-size:17px;flex:1}
  .mh-round{width:52px;height:52px;border-radius:50%;border:1px solid #3a3a4d;background:#15151f;color:#fff;font-size:15px;font-weight:700;cursor:pointer;flex:0 0 auto}
  .mh-gear{color:#ff2ea6;font-size:24px}
  .mh-hello{font-size:34px;line-height:1.15;font-weight:800;margin:8px 0 10px}
  .mh-sub{color:#c9c9d4;font-size:16px;line-height:1.45;margin-bottom:18px}
  .mh-spaces{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .mh-space{background:#101018;border:1px solid #34344a;border-radius:18px;padding:16px;min-height:168px;cursor:pointer;text-align:left;color:#fff;width:100%}
  .mh-ico{width:54px;height:54px;border-radius:16px;background:#ff2ea6;display:flex;align-items:center;justify-content:center;font-size:27px;margin-bottom:12px;box-shadow:0 0 22px rgba(255,46,166,.55)}
  .mh-space h3{font-size:23px;margin:0 0 8px}
  .mh-pill{display:inline-block;background:#2a2a3d;color:#d8d8e6;border-radius:999px;padding:4px 10px;font-size:12px;margin-bottom:10px}
  .mh-meta{color:#c9c9d4;font-size:14px;line-height:1.4}
  .mh-hint{color:#c9c9d4;font-size:14px;line-height:1.45;margin:16px 2px 22px}
  .mh-menu{font-size:24px;font-weight:800;margin:10px 0 18px}
  .mh-sec{font-size:22px;font-weight:800;margin:24px 0 12px}
  .mh-sec span{border-bottom:3px solid #ff2ea6;padding-bottom:3px}
  .mh-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
  .mh-tile{background:#101018;border:1px solid #34344a;border-radius:18px;padding:16px;min-height:142px;cursor:pointer;text-align:left;color:#fff;position:relative;width:100%}
  .mh-tile .mh-ico{border-radius:50%;width:52px;height:52px;font-size:24px}
  .mh-tile h3{font-size:20px;line-height:1.2;margin:0 0 6px}
  .mh-tile p{color:#c9c9d4;font-size:13px;line-height:1.35}
  .mh-arrow{position:absolute;right:14px;top:14px;color:#fff;font-size:20px}
  .mh-wide{grid-column:1/-1;min-height:96px;display:flex;align-items:center;gap:16px;background:linear-gradient(90deg,#ff2ea6,#ff7a00);border:none}
  .mh-wide .mh-ico{background:rgba(0,0,0,.22);box-shadow:none;margin:0;border-radius:50%}
  .mh-wide h3{font-size:24px}.mh-wide p{color:#fff}
  .mh-new{grid-column:1/-1;min-height:96px;display:flex;align-items:center;gap:16px;border:2px dashed #ff2ea6;background:#120812}
  .mh-new .mh-ico{background:transparent;border:2px dashed #ff2ea6;box-shadow:none;margin:0;border-radius:50%;color:#ff2ea6}
  .mh-new h3{color:#ff2ea6;font-size:24px}
  .mh-empty{grid-column:1/-1;background:#101018;border:1px dashed #34344a;border-radius:18px;padding:18px;color:#c9c9d4}
  @media(max-width:380px){.mh-hello{font-size:30px}.mh-space h3{font-size:20px}.mh-tile h3{font-size:18px}}
  `;
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  function fmtData(d){ if(!d) return ''; var p=d.split('-'); if(p.length!==3) return d;
    var mesi=['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'];
    var gg=['dom','lun','mar','mer','gio','ven','sab'];
    var dt=new Date(+p[0],+p[1]-1,+p[2]);
    return gg[dt.getDay()]+' '+p[2].replace(/^0/,'')+' '+mesi[+p[1]-1]; }
  function tipoLabel(s){ return s.tipo==='Routine' ? 'Routine' : (s.tipo==='Evento' ? 'Evento Temporaneo' : s.tipo); }
  function iconaSpazio(s){ return s.tipo==='Routine' ? '🏠' : '🎉'; }

  window.vHome = function(){
    var miei = DB.spazi.filter(function(s){return !s.archiviato;});
    var spazi = miei.length ? miei.map(function(s){
      var date = (s.dal||s.al) ? '<div class="mh-meta">'+esc(fmtData(s.dal))+(s.al&&s.al!==s.dal?' – '+esc(fmtData(s.al)):'')+'</div>' : '';
      return '<button class="mh-space" data-apri="'+s.id+'"><div class="mh-ico">'+iconaSpazio(s)+'</div><h3>'+esc(s.nome)+'</h3><span class="mh-pill">'+esc(tipoLabel(s))+'</span>'+date+'<div class="mh-meta">'+s.partecipanti.length+' partecipanti: '+s.partecipanti.map(function(p){return esc(p.nome);}).join(', ')+'</div></button>';
    }).join('') : '<div class="mh-empty">Nessuno spazio ancora. Crea il primo con Nuovo Spazio qui sotto.</div>';

    return ''+
    '<div class="mh-top"><div class="mh-title">I tuoi spazi · Beta 1.5</div>'+
    '<button class="mh-round" id="mhCerca" title="Cerca">⌕</button>'+
    '<button class="mh-round" id="mhProfilo">'+esc(utente)+'</button>'+
    '<button class="mh-round mh-gear" id="mhGear" title="Impostazioni">⚙</button></div>'+
    '<div class="mh-hello">Ciao '+esc(utente)+',<br>cosa organizziamo?</div>'+
    '<p class="mh-sub">Base, Eventi o weekend con amici: organizza menù, spesa, dispensa e conti.</p>'+
    '<div class="mh-spaces">'+spazi+'</div>'+
    '<p class="mh-hint">Scorri gli spazi col dito: un tocco seleziona, un secondo tocco apre. Tieni premuta l\'icona per cambiare icona o nome.</p>'+
    '<div class="mh-menu">Menù ⌄</div>'+
    '<div class="mh-sec"><span>Spesa</span></div><div class="mh-grid">'+
      tile('lista','☰','Crea lista spesa veloce','Scrivi o detta')+
      tile('saldi','🧾','Inserisci pagamenti','A mano o scontrino')+
      tile('dispensa','▦','Codice a barre','Allergeni a semaforo')+
      '<button class="mh-tile mh-wide" data-go="lista"><div class="mh-ico">🛒</div><div><h3>Lista della spesa</h3><p>Food, No Food e Altro</p></div><span class="mh-arrow">›</span></button>'+
      tile('dispensa','⏰','In scadenza','Cosa scade e ricette')+
      tile('ricette','👨‍🍳','Cucina','Ricette veloci')+
    '</div>'+
    '<div class="mh-sec"><span>Insieme e conti</span></div><div class="mh-grid">'+
      tile('sondaggi','🗳️','Sondaggi attivi','Vota e gestisci')+
      tile('chat','💬','Chat','Chat di ogni evento')+
      '<button class="mh-tile mh-wide" data-go="saldi" style="background:#101018;border:1px solid #34344a"><div class="mh-ico">💰</div><div><h3>Conti</h3><p>Conti e saldi · conto rapido</p></div><span class="mh-arrow">›</span></button>'+
    '</div>'+
    '<div class="mh-sec"><span>Cucina e idee</span></div><div class="mh-grid">'+
      '<button class="mh-tile mh-wide" data-go="ricette"><div class="mh-ico">👨‍🍳</div><div><h3>Cucina</h3><p>Dolci, Cena gourmet e ricette</p></div><span class="mh-arrow">›</span></button>'+
      tile('viaggi','✈️','Viaggi e Feste','Giorni via e cenoni')+
      '<button class="mh-tile mh-new" id="mhNuovo"><div class="mh-ico">＋</div><div><h3>Nuovo Spazio</h3><p>Routine o Evento Temporaneo</p></div><span class="mh-arrow">›</span></button>'+
      tile('invito','🔑','Invito','Entra con codice invito')+
      tile('genera','✉️','Genera invito','Invita nei tuoi eventi: invito personale e QR')+
    '</div>';
    function tile(go,ico,titolo,sub){ return '<button class="mh-tile" data-go="'+go+'"><span class="mh-arrow">›</span><div class="mh-ico">'+ico+'</div><h3>'+titolo+'</h3><p>'+sub+'</p></button>'; }
  };

  window.bindHome = function(){
    var bar=document.getElementById('bar'); if(bar) bar.style.display='none';
    document.getElementById('mhProfilo').onclick=function(){apriProfilo();};
    document.getElementById('mhGear').onclick=function(){apriProfilo();};
    document.getElementById('mhCerca').onclick=function(){vista='ricette';render();};
    document.getElementById('mhNuovo').onclick=function(){wiz={passo:0,tipo:'Routine',nome:'',dal:'',al:'',partecipanti:[{nome:utente,nota:''}]};vista='crea';render();};
    document.querySelectorAll('[data-apri]').forEach(function(x){x.onclick=function(){spazioId=+x.dataset.apri;vista='organizza';render();};});
    document.querySelectorAll('[data-go]').forEach(function(x){x.onclick=function(){
      var go=x.dataset.go;
      if(go==='sondaggi'){dlg('<h3>Sondaggi attivi</h3><p class="mut">Mattoncino in arrivo: sondaggi per evento, senza dati finti.</p><button class="btn sec" onclick="chiudiDlg()">Chiudi</button>');return;}
      if(go==='invito'){dlg('<h3>Invito</h3><p class="mut">Entra con codice invito: funzione da collegare al database vero, così il codice funziona tra telefoni diversi.</p><input placeholder="Codice invito"><button class="btn sec" onclick="chiudiDlg()">Chiudi</button>');return;}
      if(go==='genera'){var link=location.origin+location.pathname;dlg('<h3>Genera invito</h3><p class="mut">Invita nei tuoi eventi con questo link. Invito personale e QR arrivano col database vero.</p><input readonly value="'+link+'"><button class="btn sec" onclick="chiudiDlg()">Chiudi</button>');return;}
      if(go==='viaggi'){wiz={passo:0,tipo:'Vacanza',nome:'',dal:'',al:'',partecipanti:[{nome:utente,nota:''}]};vista='crea';render();return;}
      vista=go;render();
    };});
  };

  var oldRender = window.render;
  window.render = function(){ oldRender(); if(window.utente && window.vista==='home'){ var bar=document.getElementById('bar'); if(bar) bar.style.display='none'; } };
  if(window.utente){ window.vista='home'; window.render(); }
})();
