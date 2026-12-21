const D=window.BARBER_DATA,$=s=>document.querySelector(s);
let state=Store.load();
const svc=id=>D.services.find(s=>s.id===id),bar=id=>D.barbers.find(b=>b.id===id);
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3000)};
const iso=d=>d.toISOString().slice(0,10);
$("#day").value=iso(new Date());$("#blockDay").value=iso(new Date());
D.barbers.forEach(b=>{$("#filterBarber").innerHTML+=`<option value="${b.id}">${b.name}</option>`;$("#blockBarber").innerHTML+=`<option value="${b.id}">${b.name}</option>`});
function enter(){if($("#pin").value!=="1234")return toast("PIN incorreto. Na demo é 1234.");$("#login").classList.add("hidden");$("#panel").classList.remove("hidden");render()}
$("#enter").onclick=enter;$("#pin").addEventListener("keydown",e=>{if(e.key==="Enter")enter()});
const pill=s=>({confirmado:'<span class="pill ok">confirmado</span>',concluido:'<span class="pill done">concluído</span>',cancelado:'<span class="pill bad">cancelado</span>',falta:'<span class="pill bad">faltou</span>'}[s]||s);
function render(){
 const day=$("#day").value,fb=$("#filterBarber").value;
 const list=state.bookings.filter(b=>b.date===day&&(!fb||b.barber===fb)).sort((a,b)=>a.time.localeCompare(b.time));
 const active=list.filter(b=>!["cancelado","falta"].includes(b.status));
 const revenue=active.reduce((t,b)=>t+svc(b.service).price,0);
 const done=list.filter(b=>b.status==="concluido").reduce((t,b)=>t+svc(b.service).price,0);
 $("#stats").innerHTML=[["Agendamentos no dia",active.length],["Previsto no dia",BRL(revenue)],["Já concluído",BRL(done)],["Total na base",state.bookings.length]]
  .map(([l,v])=>`<div class="card"><p class="muted">${l}</p><p class="price">${v}</p></div>`).join("");
 $("#rows").innerHTML=list.map(b=>`<tr><td><strong>${b.time}</strong></td>
  <td>${b.name}<br><a class="muted" target="_blank" href="https://wa.me/55${b.phone}?text=${encodeURIComponent("Olá "+b.name.split(" ")[0]+"! Lembrando do seu horário na Navalha & Estilo: "+b.date.split("-").reverse().join("/")+" às "+b.time+". Código "+b.code)}">WhatsApp</a>${b.note?`<br><span class="muted">${b.note}</span>`:""}</td>
  <td>${svc(b.service).name}</td><td>${bar(b.barber).name}</td><td>${BRL(svc(b.service).price)}</td><td>${pill(b.status)}</td>
  <td><button class="btn small mini" data-act="concluido" data-code="${b.code}">Concluir</button>
  <button class="btn ghost small mini" data-act="falta" data-code="${b.code}">Faltou</button>
  <button class="btn ghost small mini" data-act="cancelado" data-code="${b.code}">Cancelar</button></td></tr>`).join("");
 $("#empty").textContent=list.length?"":"Nenhum agendamento neste dia ainda. Compartilhe o link da agenda com os clientes.";
 $("#blocks").innerHTML=state.blocks.length?state.blocks.map((b,i)=>`<p class="muted">Bloqueio: ${b.barber==="todos"?"todos":bar(b.barber).name} • ${b.date.split("-").reverse().join("/")} às ${b.time} (${b.duration} min) <button class="btn ghost small mini" data-unblock="${i}">Remover</button></p>`).join(""):'<p class="muted">Nenhum bloqueio ativo.</p>';
 document.querySelectorAll("[data-act]").forEach(el=>el.onclick=()=>{const b=state.bookings.find(x=>x.code===el.dataset.code);b.status=el.dataset.act;Store.save(state);render();toast("Agendamento atualizado.")});
 document.querySelectorAll("[data-unblock]").forEach(el=>el.onclick=()=>{state.blocks.splice(+el.dataset.unblock,1);Store.save(state);render()});
}
$("#day").onchange=render;$("#filterBarber").onchange=render;
$("#addBlock").onclick=()=>{state.blocks.push({barber:$("#blockBarber").value,date:$("#blockDay").value,time:$("#blockTime").value,duration:+$("#blockDur").value||60});Store.save(state);render();toast("Horário bloqueado na agenda do cliente.")};
$("#export").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(state.bookings,null,2)],{type:"application/json"}));a.download="agendamentos-barbearia.json";a.click()};
$("#seed").onclick=()=>{
 const names=["João Pedro","Carlos Eduardo","Felipe Ramos","André Luiz","Bruno Costa","Thiago Alves"];
 const today=iso(new Date());
 names.forEach((n,i)=>{const b=D.barbers[i%D.barbers.length],s=D.services[i%D.services.length];
  state.bookings.push({code:"NE-DEMO"+i,name:n,phone:"2199999000"+i,note:"",service:s.id,barber:b.id,date:today,time:String(9+i)+":00",status:i<2?"concluido":"confirmado",createdAt:new Date().toISOString()})});
 Store.save(state);render();toast("Exemplos gerados para hoje.");
};

/* manual, espera, busca, csv, semana */
D.services.forEach(s=>{$("#mService").innerHTML+=`<option value="${s.id}">${s.name} — ${BRL(s.price)}</option>`});
D.barbers.forEach(b=>{$("#mBarber").innerHTML+=`<option value="${b.id}">${b.name}</option>`});
$("#mDay").value=iso(new Date());
$("#addManual").onclick=()=>{
 const name=$("#mName").value.trim(),phone=$("#mPhone").value.replace(/\D/g,"");
 if(name.length<2)return toast("Informe o nome do cliente.");
 state.bookings.push({code:"NE-"+Math.random().toString(36).slice(2,7).toUpperCase(),name,phone,note:"manual",service:$("#mService").value,barber:$("#mBarber").value,date:$("#mDay").value,time:$("#mTime").value,status:"confirmado",createdAt:new Date().toISOString()});
 Store.save(state);$("#day").value=$("#mDay").value;render();toast("Agendamento manual adicionado.");
};
$("#exportCsv").onclick=()=>{
 const rows=[["codigo","data","hora","cliente","whatsapp","servico","barbeiro","valor","status"]];
 state.bookings.forEach(b=>rows.push([b.code,b.date,b.time,b.name,b.phone,svc(b.service).name,bar(b.barber).name,svc(b.service).price,b.status]));
 const csv=rows.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(";")).join("\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv"}));a.download="agendamentos-barbearia.csv";a.click();
};
$("#searchClient").addEventListener("input",e=>{
 const q=e.target.value.trim().toLowerCase();if(q.length<2)return $("#clientResults").innerHTML="";
 const hits=state.bookings.filter(b=>b.name.toLowerCase().includes(q)||b.phone.includes(q.replace(/\D/g,"")));
 $("#clientResults").innerHTML=hits.length?hits.slice(-10).reverse().map(b=>`<p class="muted">${b.date.split("-").reverse().join("/")} ${b.time} • <strong>${b.name}</strong> • ${svc(b.service).name} com ${bar(b.barber).name} • ${b.status}</p>`).join(""):'<p class="muted">Nenhum cliente encontrado.</p>';
});
const _render=render;
render=function(){_render();
 const wl=state.waitlist||[];
 $("#waitlist").innerHTML=wl.length?wl.map((w,i)=>`<p class="muted"><strong>${w.name}</strong> • ${w.note||"sem preferência"} <a target="_blank" href="https://wa.me/55${w.phone}?text=${encodeURIComponent("Olá "+w.name.split(" ")[0]+"! Abriu um encaixe aqui na barbearia. Quer garantir?")}">Chamar no WhatsApp</a> <button class="btn ghost small mini" data-wait-done="${i}">Remover</button></p>`).join(""):'<p class="muted">Ninguém na lista.</p>';
 document.querySelectorAll("[data-wait-done]").forEach(el=>el.onclick=()=>{state.waitlist.splice(+el.dataset.waitDone,1);Store.save(state);render()});
 const week=state.bookings.filter(b=>{const d=(new Date(b.date)-new Date(iso(new Date())))/864e5;return d>=-6&&d<=0&&b.status==="concluido"});
 if(week.length)$("#stats").innerHTML+=`<div class="card"><p class="muted">Concluído últimos 7 dias</p><p class="price">${BRL(week.reduce((t,b)=>t+svc(b.service).price,0))}</p></div>`;
};
$("#day").onchange=render;$("#filterBarber").onchange=render;
