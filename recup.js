/* Recuperación activa · lógica y estilos. Los bancos están en recup_bancos.js */
(function(){var s=document.createElement("style");s.id="recup-css";s.textContent=".rc-pista{border-left:3px solid #c08a1e;background:rgba(192,138,30,.08);padding:.4em .8em;margin:.6em 0;border-radius:0 6px 6px 0}.rc-pista p{margin:.2em 0}.rc-t{border-collapse:collapse;margin:.4em 0}.rc-t td{border-bottom:1px solid var(--line,#ddd);padding:.25em .6em}.rc-a ul{margin:.3em 0 .5em 1.1em;padding:0}\n.rc h1{margin:0 0 .2em}\n.rc-sub{margin:0 0 .8em;font-weight:600}.rc-sub span{font-weight:400;color:var(--muted);font-size:.92em}\n.rc-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:.6em 0 1em}\n.rc-stats div{background:var(--accent-soft);border-radius:10px;padding:.5em .4em;text-align:center;font-size:.8em;color:var(--muted)}\n.rc-stats b{display:block;font-size:1.6em;color:var(--ink);font-family:var(--f-head)}\n.rc-stats .si{background:var(--ok-soft)}.rc-stats .dude{background:var(--part-soft)}.rc-stats .no{background:var(--rep-soft)}\n.rc-h{font-size:.85em;text-transform:uppercase;letter-spacing:.05em;color:var(--muted);margin:1.2em 0 .5em;display:flex;justify-content:space-between;align-items:center}\n.rc-bls{display:grid;gap:6px}\n.rc-bl{position:relative;overflow:hidden;display:grid;grid-template-columns:2.2em 1fr auto;align-items:center;gap:8px;text-align:left;border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:10px;padding:.55em .7em;font:inherit;cursor:pointer;opacity:.55}\n.rc-bl[aria-pressed=\"true\"]{opacity:1;border-color:var(--accent)}\n.rc-bl i{position:absolute;left:0;bottom:0;height:3px;background:var(--ok)}\n.rc-bn{font-family:var(--f-mono);font-size:.85em;color:var(--accent);font-weight:700}\n.rc-bc{font-size:.78em;color:var(--muted);white-space:nowrap}.rc-bc b{color:var(--rep)}\n.rc-row{display:flex;flex-wrap:wrap;gap:6px;margin:.3em 0}\n.rc-chip{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:.4em .85em;font:inherit;font-size:.9em;cursor:pointer;text-decoration:none;display:inline-flex;flex-direction:column;align-items:flex-start;line-height:1.25}\n.rc-chip small{font-size:.75em;color:var(--muted)}\n.rc-chip[aria-pressed=\"true\"]{background:var(--accent);border-color:var(--accent);color:var(--card)}\n.rc-chip[aria-pressed=\"true\"] small{color:var(--card);opacity:.85}\n.rc-link{background:none;border:0;color:var(--accent);font:inherit;font-size:.95em;cursor:pointer;padding:0;text-transform:none;letter-spacing:0}\n.rc-go{display:block;width:100%;margin:1.2em 0 .4em;padding:.85em;border:0;border-radius:12px;background:var(--accent);color:var(--card);font:inherit;font-weight:700;font-size:1.05em;cursor:pointer}\n.rc-go:disabled{opacity:.45;cursor:default}\n.rc-go small{font-weight:400;opacity:.75;margin-left:.5em;font-size:.75em}\n.rc-help{font-size:.86em;color:var(--muted);margin:.8em 0 0}\n.rc-top{display:flex;justify-content:space-between;align-items:center;font-family:var(--f-mono);font-size:.85em;color:var(--muted)}\n.rc-prog{height:4px;background:var(--line);border-radius:4px;margin:.5em 0 1em;overflow:hidden}.rc-prog i{display:block;height:100%;background:var(--accent)}\n.rc-meta{font-size:.8em;color:var(--muted);margin:0 0 .6em}\n.rc-tag{display:inline-block;font-size:.85em;border-radius:6px;padding:0 6px;margin-left:4px;background:var(--accent-soft);color:var(--accent)}\n.rc-tag.new{background:var(--new-soft);color:var(--new)}.rc-tag.rep{background:var(--rep-soft);color:var(--rep)}\n.rc-q{font-size:1.25em;font-weight:600;line-height:1.4;margin:.2em 0 .8em}\n.rc-think{font-size:.85em;color:var(--muted);font-style:italic;margin:.6em 0 .2em}\n.rc-a{border-left:4px solid var(--ok);background:var(--ok-soft);border-radius:8px;padding:.6em .9em;margin:.6em 0}\n.rc-a p{margin:.2em 0}.rc-al{font-size:.72em;text-transform:uppercase;letter-spacing:.06em;color:var(--ok);font-weight:700}\n.rc-ref{font-size:.85em;color:var(--muted);font-style:italic}\n.rc-art{border:1px solid var(--line);border-radius:10px;padding:.6em .9em;margin:.5em 0;font-size:.9em;max-height:22em;overflow:auto;background:var(--card)}\n.rc-art p{margin:.35em 0}\n.rc-grade{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:.4em 0}\n.rc-grade button{border:0;border-radius:12px;padding:.8em .3em;font:inherit;font-weight:700;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}\n.rc-grade small{font-weight:400;font-size:.72em;opacity:.7;font-family:var(--f-mono)}\n.rc-grade .no{background:var(--rep-soft);color:var(--rep)}.rc-grade .dude{background:var(--part-soft);color:var(--part)}.rc-grade .si{background:var(--ok-soft);color:var(--ok)}\n.rc-mini{font-size:.78em;color:var(--muted);text-align:center;margin:.8em 0 0;font-family:var(--f-mono)}\n@media (max-width:520px){.rc-stats{grid-template-columns:repeat(2,1fr)}.rc-bl{grid-template-columns:2em 1fr}.rc-bc{grid-column:2}}\n";document.head.appendChild(s);})();
/* ---------- Recuperación activa (bancos de preguntas por tema) ---------- */
const RC_INT = [0, 1, 3, 7, 15, 30, 60];   // días por caja (0 = hoy)
const RC_CONS = 4;                           // caja desde la que se considera consolidada
let rcUI = { bank: RECUP.banks[0].id, bloques: [], modo: "hoy", orden: "azar", lim: 20 };
try { const u = JSON.parse(localStorage.getItem("hoy-recup-ui") || "null"); if (u) rcUI = Object.assign(rcUI, u); } catch(e){}
let rcS = null;   // sesión en curso
function rcSaveUI(){ try { localStorage.setItem("hoy-recup-ui", JSON.stringify(rcUI)); } catch(e){} }
function rcBank(){ return RECUP.banks.find(b => b.id === rcUI.bank) || RECUP.banks[0]; }
function rcData(){ if (!state.recup) state.recup = {}; return state.recup; }
function rcToday(){ const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
function rcAdd(days){ const d = new Date(); d.setDate(d.getDate() + days); return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0"); }
function rcEstado(q){ const r = rcData()[q.id]; if (!r) return "nueva"; if (r.b >= RC_CONS) return r.d <= rcToday() ? "repaso" : "consolidada"; return r.d <= rcToday() ? "pendiente" : "programada"; }
function rcSel(){ const bk = rcBank(); const set = rcUI.bloques.length ? rcUI.bloques : bk.bloques.map(b => b.id); return bk.bloques.filter(b => set.includes(b.id)); }
function rcCount(qs){ const c = { total: qs.length, nueva: 0, hoy: 0, cons: 0 }; qs.forEach(q => { const e = rcEstado(q); if (e === "nueva") c.nueva++; if (e === "nueva" || e === "pendiente" || e === "repaso") c.hoy++; if (e === "consolidada" || e === "repaso") c.cons++; }); return c; }
function rcFiltra(qs){
  if (rcUI.modo === "todas") return qs;
  if (rcUI.modo === "nocons") return qs.filter(q => { const r = rcData()[q.id]; return !r || r.b < RC_CONS; });
  const due = qs.filter(q => ["pendiente","repaso"].includes(rcEstado(q)));
  let nuevas = qs.filter(q => rcEstado(q) === "nueva");
  if (rcUI.lim) nuevas = nuevas.slice(0, Math.max(0, rcUI.lim - rcNuevasHoy()));
  return due.concat(nuevas);
}
function rcNuevasHoy(){ const t = rcToday(), D = rcData(); return Object.values(D).filter(r => r && r.f === t).length; }
function rcEsc(s){ return String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }
function rcOrd(n){ n = +n; const U = ["","primera","segunda","tercera","cuarta","quinta","sexta","septima","octava","novena"];
  const SP = {10:"decima",11:"undecima",12:"duodecima",13:"decimotercera",14:"decimocuarta",15:"decimoquinta",16:"decimosexta",17:"decimoseptima",18:"decimoctava",19:"decimonovena"};
  const T = {2:"vigesima",3:"trigesima",4:"cuadragesima",5:"quincuagesima",6:"sexagesima",7:"septuagesima",8:"octogesima",9:"nonagesima"};
  if (n < 10) return U[n]; if (SP[n]) return SP[n]; return T[Math.floor(n/10)] + U[n % 10]; }
function rcBoe(law, art){ const L = RECUP.laws[law]; if (!L) return "#";
  const k = art ? art.slice(0,2) : "";
  const anc = !art ? "" : (k === "DA" || k === "DT") ? "#" + k.toLowerCase() + rcOrd(art.slice(2)) : "#a" + art;
  return "https://www.boe.es/buscar/act.php?id=" + L.boe + anc; }
function rcArtLabel(law, art){ const L = RECUP.laws[law]; const n = L ? L.nombre : law; if (!art) return n;
  const k = art.slice(0,2); if (k === "DA" || k === "DT") return k + " " + art.slice(2) + ".ª " + n;
  return "Art. " + art.replace("bis", " bis") + " " + n; }

function renderRecup(){
  if (rcS) return rcS.fin ? rcRenderFin() : rcRenderCard();
  const bk = rcBank(), sel = rcSel(), all = sel.flatMap(b => b.qs), c = rcCount(all), n = rcFiltra(all).length;
  const banks = RECUP.banks.length > 1 ? `<div class="rc-row">${RECUP.banks.map(b => `<button class="rc-chip" data-rc="bank" data-id="${b.id}" aria-pressed="${b.id===bk.id}">${rcEsc(b.titulo)}</button>`).join("")}</div>` : "";
  const todos = !rcUI.bloques.length;
  const bl = bk.bloques.map(b => { const cc = rcCount(b.qs); const on = todos || rcUI.bloques.includes(b.id);
    return `<button class="rc-bl" data-rc="bloque" data-id="${b.id}" aria-pressed="${on}"><span class="rc-bn">${b.n}</span><span class="rc-bt">${rcEsc(b.nombre)}</span><span class="rc-bc">${cc.hoy ? `<b>${cc.hoy}</b> hoy · ` : ""}${cc.cons}/${cc.total}</span><i style="width:${Math.round(cc.cons/cc.total*100)}%"></i></button>`; }).join("");
  const modo = [["hoy","Para hoy","nuevas y vencidas"],["nocons","No consolidadas","aún no dominadas"],["todas","Todas","el bloque entero"]]
    .map(([k,t,s]) => `<button class="rc-chip" data-rc="modo" data-id="${k}" aria-pressed="${rcUI.modo===k}">${t}<small>${s}</small></button>`).join("");
  const lim = [[10,"10"],[20,"20"],[30,"30"],[0,"Sin límite"]].map(([k,t]) => `<button class="rc-chip" data-rc="lim" data-id="${k}" aria-pressed="${(rcUI.lim||0)===k}">${t}</button>`).join("");
  const orden = [["azar","Al azar"],["orden","En orden"]].map(([k,t]) => `<button class="rc-chip" data-rc="orden" data-id="${k}" aria-pressed="${rcUI.orden===k}">${t}</button>`).join("");
  return `<section class="head rc"><h1>Recuperación activa</h1>
    <p class="rc-sub">${rcEsc(bk.titulo)}<br><span>${rcEsc(bk.sub || "")}</span></p>
    ${banks}
    <div class="rc-stats"><div><b>${c.total}</b>preguntas</div><div><b>${c.nueva}</b>nuevas</div><div><b>${c.hoy}</b>para hoy</div><div><b>${c.cons}</b>consolidadas</div></div>
    <h2 class="rc-h">Bloques <button class="rc-link" data-rc="todos">${todos ? "Quitar todos" : "Todos"}</button></h2>
    <div class="rc-bls">${bl}</div>
    <h2 class="rc-h">Qué practicar</h2><div class="rc-row">${modo}</div>
    <h2 class="rc-h">Nuevas al día <small style="font-weight:400;color:var(--muted)">(en «Para hoy») · hoy llevas ${rcNuevasHoy()}</small></h2><div class="rc-row">${lim}</div>
    <h2 class="rc-h">Orden</h2><div class="rc-row">${orden}</div>
    <button class="rc-go" data-rc="start" ${n ? "" : "disabled"}>${n ? `Empezar · ${n} pregunta${n===1?"":"s"}` : "No hay preguntas para hoy en esta selección"}</button>
    <p class="rc-help">Lee la pregunta y di de memoria las ideas clave (artículo, cifra, requisito) <b>antes</b> de ver la respuesta; si te quedas en blanco, usa la <b>Pista</b>. Después sé honesto: <b>No lo sabía</b> vuelve en esta misma sesión y mañana; <b>Dudé</b>, en pocos días; <b>Lo sabía</b>, cada vez más espaciado (1, 3, 7, 15, 30 y 60 días). Una pregunta está <b>consolidada</b> cuando su siguiente repaso queda a 15 días o más.</p>
  </section>`;
}
function rcStart(){
  const bk = rcBank(), qs = rcFiltra(rcSel().flatMap(b => b.qs)).map(q => q.id);
  if (rcUI.orden === "azar") for (let i = qs.length - 1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [qs[i], qs[j]] = [qs[j], qs[i]]; }
  rcS = { bank: bk.id, cola: qs, i: 0, vista: false, art: false, res: { no: 0, dude: 0, si: 0 }, repetidas: {}, total: qs.length, fin: false };
}
function rcFind(id){ for (const bk of RECUP.banks) for (const b of bk.bloques){ const q = b.qs.find(x => x.id === id); if (q) return { q, b, bk }; } return null; }
function rcRenderCard(){
  const id = rcS.cola[rcS.i], f = rcFind(id); if (!f) { rcS.fin = true; return rcRenderFin(); }
  const { q, b } = f, r = rcData()[q.id], hechas = rcS.res.no + rcS.res.dude + rcS.res.si;
  const rep = rcS.repetidas[id] ? `<span class="rc-tag rep">repetida</span>` : "";
  const est = !r ? `<span class="rc-tag new">nueva</span>` : `<span class="rc-tag">repasada ${r.n} ${r.n===1?"vez":"veces"}</span>`;
  let h = `<section class="head rc rc-card">
    <div class="rc-top"><button class="rc-link" data-rc="salir">← Salir</button><span>${Math.min(rcS.i+1, rcS.cola.length)} / ${rcS.cola.length}</span></div>
    <div class="rc-prog"><i style="width:${Math.round(rcS.i/rcS.cola.length*100)}%"></i></div>
    <p class="rc-meta">Bloque ${b.n} · ${rcEsc(b.nombre)} · nº ${rcEsc(q.n)} ${est}${rep}</p>
    <p class="rc-q">${rcEsc(q.q)}</p>`;
  if (!rcS.vista){
    const pw = String(q.a || "").replace(/<[^>]+>/g, "").split(/\s+/).slice(0, 6).join(" ");
    if (rcS.pista) h += `<div class="rc-pista"><span class="rc-al">Pista</span><p>${rcEsc(q.ref)}</p><p>${rcEsc(pw)}…</p></div>`;
    h += `<p class="rc-think">Di las ideas clave (artículo, cifra, requisito) antes de seguir.</p><div class="rc-row">${rcS.pista ? "" : `<button class="rc-chip" data-rc="pista">Pista <small>P</small></button>`}</div><button class="rc-go" data-rc="ver">Mostrar respuesta <small>espacio</small></button>`;
  } else {
    const arts = q.arts.filter(a => a[1]);
    h += `<div class="rc-a"><span class="rc-al">Respuesta</span>${q.ah ? q.ah : "<p>" + rcEsc(q.a) + "</p>"}<p class="rc-ref">${rcEsc(q.ref)}</p></div>
      <div class="rc-row">${arts.length ? `<button class="rc-chip" data-rc="art" aria-pressed="${rcS.art}">${rcS.art ? "Ocultar" : "Ver"} artículo${arts.length>1?"s":""}</button>` : ""}
      ${(q.arts.length ? q.arts : []).map(([l,a]) => `<a class="rc-chip" href="${rcBoe(l,a)}" target="_blank" rel="noopener">BOE · ${rcEsc(rcArtLabel(l,a))} ↗</a>`).join("")}</div>`;
    if (rcS.art) h += arts.map(([l,a]) => { const t = RECUP.textos[l+"|"+a]; return t ? `<div class="rc-art"><b>${rcEsc(RECUP.laws[l].nombre)} · ${rcEsc(t.t)}</b>${t.h}</div>` : ""; }).join("");
    h += `<p class="rc-think">¿La habías recordado?</p><div class="rc-grade">
      <button data-rc="g" data-id="no" class="no">No lo sabía<small>1</small></button>
      <button data-rc="g" data-id="dude" class="dude">Dudé<small>2</small></button>
      <button data-rc="g" data-id="si" class="si">Lo sabía<small>3</small></button></div>`;
  }
  return h + `<p class="rc-mini">Hechas: ${hechas} · ✗ ${rcS.res.no} · ~ ${rcS.res.dude} · ✓ ${rcS.res.si}</p></section>`;
}
function rcGrade(g){
  const id = rcS.cola[rcS.i], D = rcData(), r = D[id] || { b: 0, d: rcToday(), n: 0, h: [] }, t = rcToday();
  if (!rcS.repetidas[id] || g !== "no"){
    if (g === "no"){ r.b = 0; r.d = rcAdd(1); }
    else if (g === "dude"){ r.b = Math.max(1, Math.min(r.b, 2)); r.d = rcAdd(r.b === 1 ? 1 : 2); }
    else { r.b = Math.min(RC_INT.length - 1, r.b + 1); r.d = rcAdd(RC_INT[r.b]); }
    if (!r.n) r.f = t;
    r.n = (r.n || 0) + 1; r.l = t; r.h = (r.h || []).concat(g === "no" ? 0 : g === "dude" ? 1 : 2).slice(-8);
    D[id] = r; scheduleSave();
  }
  rcS.res[g]++;
  if (g === "no" && !rcS.repetidas[id]){ rcS.repetidas[id] = 1; rcS.cola.push(id); }
  rcS.i++; rcS.vista = false; rcS.art = false; rcS.pista = false;
  if (rcS.i >= rcS.cola.length) rcS.fin = true;
}
function rcRenderFin(){
  const r = rcS.res, tot = r.no + r.dude + r.si;
  return `<section class="head rc"><h1>Sesión terminada</h1>
    <div class="rc-stats"><div><b>${rcS.total}</b>preguntas</div><div class="si"><b>${r.si}</b>lo sabía</div><div class="dude"><b>${r.dude}</b>dudé</div><div class="no"><b>${r.no}</b>no lo sabía</div></div>
    <p class="rc-help">${tot ? `Las que no sabías las has repetido al final y volverán mañana. Las dudosas, en uno o dos días.` : ""}</p>
    <button class="rc-go" data-rc="salir">Volver a los bloques</button></section>`;
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-rc]"); if (!b || typeof view === "undefined" || view !== "recup") return;
  const a = b.dataset.rc, id = b.dataset.id, bk = rcBank();
  if (a === "bank"){ rcUI.bank = id; rcUI.bloques = []; }
  else if (a === "bloque"){ let s = rcUI.bloques.length ? rcUI.bloques.slice() : bk.bloques.map(x => x.id); s = s.includes(id) ? s.filter(x => x !== id) : s.concat(id); rcUI.bloques = s.length === bk.bloques.length ? [] : (s.length ? s : ["__ninguno__"]); }
  else if (a === "todos"){ rcUI.bloques = rcUI.bloques.length ? [] : ["__ninguno__"]; }
  else if (a === "modo"){ rcUI.modo = id; }
  else if (a === "orden"){ rcUI.orden = id; }
  else if (a === "lim"){ rcUI.lim = +id; }
  else if (a === "pista"){ rcS.pista = true; }
  else if (a === "start"){ rcStart(); }
  else if (a === "ver"){ rcS.vista = true; }
  else if (a === "art"){ rcS.art = !rcS.art; }
  else if (a === "g"){ rcGrade(id); }
  else if (a === "salir"){ rcS = null; }
  else return;
  rcSaveUI(); render(); if (["start","g","salir","bank"].includes(a)) window.scrollTo(0,0);
});
document.addEventListener("keydown", e => {
  if (typeof view === "undefined" || view !== "recup" || !rcS || rcS.fin) return;
  if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  if (!rcS.vista && (e.key === "p" || e.key === "P")){ e.preventDefault(); rcS.pista = true; render(); return; }
  if (!rcS.vista && (e.key === " " || e.key === "Enter")){ e.preventDefault(); rcS.vista = true; render(); return; }
  if (rcS.vista && ["1","2","3"].includes(e.key)){ e.preventDefault(); rcGrade({"1":"no","2":"dude","3":"si"}[e.key]); render(); window.scrollTo(0,0); }
});
