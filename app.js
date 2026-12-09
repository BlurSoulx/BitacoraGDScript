const book = window.BOOK;
const $ = s => document.querySelector(s);
let activeView = "lessons", activeChat = -1, answerFilter = "all", query = "";

const concepts = [
 ["_ready()","Godot la ejecuta automáticamente cuando el nodo está listo en el árbol de escenas."],
 ["var / asignación","Declara una variable y guarda un valor. Reasignar cambia el valor; no hace falta volver a escribir var."],
 ["+= / *= / -=","Operadores compuestos para actualizar el valor actual de una variable."],
 ["Funciones","Definir una función describe sus instrucciones; llamarla ejecuta esas instrucciones."],
 ["Parámetros","Los argumentos de cada llamada se reciben en parámetros locales. Dos funciones pueden usar el mismo nombre sin compartir la variable."],
 ["Ámbito (scope)","Una variable declarada fuera de las funciones pertenece al script; un parámetro o variable local solo existe en su ámbito."],
 ["return / -> bool","Una función puede devolver un resultado. bool representa true o false y puede usarse directamente en un if."],
 ["if / elif / else","if comprueba la primera condición; elif prueba alternativas si las anteriores fallaron; else cubre el caso restante."],
 ["if independientes","Cada if se evalúa por separado. Pueden ejecutarse varios bloques en una misma función."],
 ["and / or / not","and exige ambas condiciones; or necesita al menos una; not invierte el valor lógico."],
 ["Prioridad y paréntesis","En las combinaciones vistas, and tiene prioridad sobre or. Los paréntesis agrupan y cambian qué se evalúa primero."],
 ["while","Repite mientras la condición sea verdadera. La condición se comprueba antes de cada vuelta."],
 ["for / range()","for recorre una secuencia. range(inicio, límite, salto) excluye el límite final."],
 ["Array e índices","Colección ordenada. Los índices empiezan en 0; size() devuelve la cantidad, no el último índice."],
 [".append() / .remove_at()","Agrega al final o elimina por índice. Al eliminar, los elementos posteriores cambian de índice."],
 [".erase() / .has()","erase(valor) elimina la primera aparición; has(valor) devuelve true o false."],
 [".is_empty()","Devuelve true si el Array está vacío y false si contiene elementos."],
 ["Recorrer arrays","for elemento in array recorre los valores; for i in range(array.size()) permite usar índices para modificar posiciones."],
 ["break","Termina inmediatamente el bucle actual y continúa con la instrucción posterior al bucle."],
 ["Indentación","Determina qué instrucciones pertenecen al if o al bucle y cuáles se ejecutan después."]
];

const titles = ["Clases y explicaciones","Mis resoluciones","Chats completos","Índice de conceptos","Progreso"];
const descriptions = [
 "Las explicaciones originales, en el orden en que fueron apareciendo.",
 "Tus respuestas, los ejercicios y las correcciones que recibiste.",
 "El recorrido íntegro de usuario y asistente, mensaje por mensaje.",
 "Una referencia rápida de los conceptos que aparecen en los chats.",
 "Lo trabajado hasta el final del chat 3 y el punto para continuar."
];
const labels = ["CLASES","RESOLUCIONES","CHATS COMPLETOS","CONCEPTOS","PROGRESO"];

function setView(view){
 activeView=view;
 ["lessons","answers","chats","concepts","progress"].forEach(v=>$(`#view-${v}`).classList.toggle("active",v===view));
 document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));
 const idx=["lessons","answers","chats","concepts","progress"].indexOf(view);
 $("#crumb-current").textContent=labels[idx];
 $("#page-title").innerHTML=titles[idx]+'<span class="accent">.</span>';
 $("#page-description").textContent=descriptions[idx];
 $(".toolbar").style.display=["lessons","answers","chats"].includes(view)?"flex":"none";
 render();
}
document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));

function chatButtons(){
 const names=["Todos los chats","Chat 0","Chat 1","Chat 2","Chat 3"];
 $("#chat-filters").innerHTML=names.map((n,i)=>`<button class="chat-filter ${activeChat===i-1?"active":""}" data-chat="${i-1}">${n}</button>`).join("");
 document.querySelectorAll(".chat-filter").forEach(b=>b.addEventListener("click",()=>{activeChat=Number(b.dataset.chat);chatButtons();render()}));
}
function cleanMarkdown(s){
 return s.replace(/\\([.!?*_\[\]()#+`{}|>~-])/g,"$1").replace(/&#x20;/g," ");
}
function escapeHtml(s){
 return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function inline(s){
 return escapeHtml(cleanMarkdown(s))
  .replace(/`([^`]+)`/g,"<code>$1</code>")
  .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
  .replace(/\*([^*]+)\*/g,"<em>$1</em>")
  .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,'<a href="$2" target="_blank" rel="noreferrer">$1</a>');
}
function markdown(src){
 const lines=cleanMarkdown(src).replace(/\r/g,"").split("\n");
 let out="", para=[], list=null, inCode=false, code=[], table=[];
 const flushPara=()=>{if(para.length){out+=`<p>${inline(para.join(" "))}</p>`;para=[]}};
 const flushList=()=>{if(list){out+=`</${list}>`;list=null}};
 const flushTable=()=>{if(table.length){const rows=table.filter(l=>!/^\s*\|?\s*:?-{3,}/.test(l));if(rows.length){out+="<table>";rows.forEach((r,i)=>{const cells=r.trim().replace(/^\|/,"").replace(/\|$/,"").split("|");out+=`<tr>${cells.map(c=>i===0?`<th>${inline(c.trim())}</th>`:`<td>${inline(c.trim())}</td>`).join("")}</tr>`});out+="</table>"}table=[]}};
 for(let i=0;i<lines.length;i++){
  const line=lines[i];
  if(line.trim().startsWith("```")){flushPara();flushList();flushTable();if(inCode){out+=`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`;code=[];inCode=false}else inCode=true;continue}
  if(inCode){code.push(line);continue}
  if(!line.trim()){flushPara();flushList();flushTable();continue}
  if(/^\s*\|.*\|\s*$/.test(line)){flushPara();flushList();table.push(line);continue}else flushTable();
  if(/^---+$/.test(line.trim())){flushPara();flushList();out+="<hr>";continue}
  const h=line.match(/^(#{1,4})\s+(.+)$/);if(h){flushPara();flushList();out+=`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`;continue}
  const q=line.match(/^\s*>\s?(.*)$/);if(q){flushPara();flushList();out+=`<blockquote>${inline(q[1])}</blockquote>`;continue}
  const li=line.match(/^\s*[-*]\s+(.+)$/);if(li){flushPara();if(list!=="ul"){flushList();out+="<ul>";list="ul"}out+=`<li>${inline(li[1])}</li>`;continue}
  const oi=line.match(/^\s*\d+\.\s+(.+)$/);if(oi){flushPara();if(list!=="ol"){flushList();out+="<ol>";list="ol"}out+=`<li>${inline(oi[1])}</li>`;continue}
  flushList();para.push(line.trim());
 }
 if(inCode)out+=`<pre><code>${escapeHtml(code.join("\n"))}</code></pre>`;
 flushPara();flushList();flushTable();return out;
}
function titleFor(m){
 const c=cleanMarkdown(m.content);
 const heading=c.match(/^#{1,3}\s+(.+)$/m);
 if(heading)return heading[1].replace(/[*`]/g,"").slice(0,100);
 const first=c.split("\n").find(x=>x.trim()&&!x.startsWith("```"))||"Mensaje";
 return first.replace(/^>\s*/,"").replace(/[*`#]/g,"").slice(0,100);
}
function filtered(m){return (activeChat<0||m.chat===activeChat)&&(!query||(m.content+" "+m.meta).toLowerCase().includes(query))}
function messageCard(m,forceOpen=false){
 const role=m.role==="response"?"ASISTENTE":"USUARIO";
 const cls=m.status==="review"?"review":m.status==="note"?"note":m.role==="response"?"assistant":"user";
 return `<details class="message-card ${cls}" ${forceOpen?"open":""}>
  <summary class="message-head"><span class="role-pill">${role}</span><span class="message-title">${escapeHtml(titleFor(m))}</span><span class="message-meta">${escapeHtml(m.meta)} · CHAT ${m.chat}</span></summary>
  <div class="message-body">${markdown(m.content)}</div>
 </details>`;
}
function renderLessons(){
 const list=book.messages.filter(m=>m.role==="response"&&filtered(m));
 $("#lesson-list").innerHTML=list.length?list.map(m=>messageCard(m)).join(""):'<div class="empty">No hay explicaciones que coincidan con la búsqueda.</div>';
}
function renderChats(){
 const list=book.messages.filter(filtered);
 $("#chat-list").innerHTML=list.length?list.map(m=>messageCard(m)).join(""):'<div class="empty">No hay mensajes que coincidan con la búsqueda.</div>';
}
function renderAnswers(){
 let list=book.messages.filter(m=>m.role==="prompt"&&filtered(m));
 if(answerFilter==="review")list=list.filter(m=>m.status==="review");
 if(answerFilter==="note")list=list.filter(m=>m.status==="note");
 if(answerFilter==="correct")list=list.filter(m=>m.status!=="review"&&m.status!=="note");
 $("#answer-list").innerHTML=list.length?list.map(m=>{
  const response=book.messages.find(x=>x.id===m.id+1&&x.role==="response");
  const status=m.status==="review"?"review":m.status==="note"?"note":"correct";
  const label=status==="review"?"↺ PARA REPASAR":status==="note"?"? DUDA / ACLARACIÓN":"✓ REGISTRO";
  return `<article class="answer-card ${status}">
   <div class="answer-top"><h3>${escapeHtml(titleFor(m))}</h3><span class="answer-status ${status}">${label} · CHAT ${m.chat}</span></div>
   <div class="answer-question">${escapeHtml(m.meta)} · TU MENSAJE</div>
   <div class="answer-content">${markdown(m.content)}</div>
   ${m.review_note?`<div class="correction"><b>Qué había que corregir:</b> ${escapeHtml(m.review_note)}</div>`:""}
   ${m.note?`<div class="note-box"><b>Contexto:</b> ${escapeHtml(m.note)}</div>`:""}
   ${response?`<details class="feedback"><summary>Ver la respuesta original y la corrección del asistente</summary><div class="message-body">${markdown(response.content)}</div></details>`:""}
  </article>`;
 }).join(""):'<div class="empty">No hay resoluciones en este filtro.</div>';
}
function renderConcepts(){
 const list=concepts.filter(([a,b])=>!query||(a+" "+b).toLowerCase().includes(query));
 $("#concept-list").innerHTML=list.map(([a,b])=>`<article class="concept"><code>${escapeHtml(a)}</code><p>${escapeHtml(b)}</p></article>`).join("")||'<div class="empty">No se encontraron conceptos.</div>';
}
function render(){
 renderLessons();renderAnswers();renderChats();renderConcepts();
 const count=book.messages.length;
 $("#entry-count").textContent=`${count} mensajes · ${book.chats.length} chats`;
}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{answerFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderAnswers()}));
$("#search").addEventListener("input",e=>{query=e.target.value.trim().toLowerCase();render()});
$("#theme-toggle").addEventListener("click",()=>document.body.classList.toggle("light"));
$("#expand-all").addEventListener("click",()=>document.querySelectorAll(".view.active details.message-card").forEach(d=>d.open=true));
$("#collapse-all").addEventListener("click",()=>document.querySelectorAll(".view.active details.message-card").forEach(d=>d.open=false));
$("#done-list").innerHTML=["Ejecución secuencial, _ready() y print()","Variables, asignación, acumuladores y operadores","Funciones, llamadas, parámetros y ámbito","if / elif / else y operadores lógicos","while, for y range()","Arrays: índices, size(), append(), remove_at()","Recorridos, reemplazos, contadores y break","has(), erase(), is_empty()","Funciones reutilizables que reciben Arrays"];
$("#next-step").textContent="Chat 3 termina con una función agregar_material(inventario, recurso) que evita duplicados. El siguiente concepto anunciado en el historial es return: devolver información desde una función. El chat 4 todavía no está incluido.";
chatButtons();render();
