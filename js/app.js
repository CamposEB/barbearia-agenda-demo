const D=window.BARBER_DATA,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
let state=Store.load();
const sel={service:null,barber:null,date:null,time:null};let step=1;const cart={};
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),3200)};
const svc=id=>D.services.find(s=>s.id===id),bar=id=>D.barbers.find(b=>b.id===id);
const fmtDate=d=>d.toLocaleDateString("pt-BR",{weekday:"long",day:"2-digit",month:"long"});
const iso=d=>d.toISOString().slice(0,10);
const mins=t=>{const[a,b]=t.split(":").map(Number);return a*60+b};
const hhmm=m=>String(Math.floor(m/60)).padStart(2,"0")+":"+String(m%60).padStart(2,"0");

/* header hide/show */
let lastY=0;addEventListener("scroll",()=>{const y=scrollY;$("#header").classList.toggle("hide",y>140&&y>lastY);lastY=y},{passive:true});

/* seeded occupied slots (deterministic demo) */
function seeded(dateStr,barberId){let h=0;const s=dateStr+barberId;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;const out=[];for(let i=0;i<5;i++){h=(h*1103515245+12345)>>>0;out.push(9*60+(h%18)*30)}return out}
function busyRanges(dateStr,barberId){
 const ranges=seeded(dateStr,barberId).map(m=>[m,m+40]);
 state.bookings.filter(b=>b.date===dateStr&&b.barber===barberId&&!["cancelado","falta"].includes(b.status))
  .forEach(b=>ranges.push([mins(b.time),mins(b.time)+svc(b.service).duration]));
 state.blocks.filter(b=>b.date===dateStr&&(b.barber===barberId||b.barber==="todos"))
  .forEach(b=>ranges.push([mins(b.time),mins(b.time)+(b.duration||60)]));
 return ranges;
}
function slotsFor(dateStr,barberId,serviceId){
 const b=bar(barberId),s=svc(serviceId);if(!b||!s)return[];
 const d=new Date(dateStr+"T12:00:00");if(!b.days.includes(d.getDay()))return[];
 const now=new Date(),isToday=iso(now)===dateStr,nowM=now.getHours()*60+now.getMinutes();
 const busy=busyRanges(dateStr,barberId),out=[];
 for(let m=mins(b.start);m+s.duration<=mins(b.end);m+=30){
  const inBreak=m<mins(b.breakEnd)&&m+s.duration>mins(b.breakStart);
  const clash=busy.some(([a,z])=>m<z&&m+s.duration>a);
  out.push({time:hhmm(m),free:!inBreak&&!clash&&(!isToday||m>nowM+30)});
 }
 return out;
}

/* render sections */
$("#services").innerHTML=D.services.map(s=>`<article class="card">${s.badge?`<span class="badge">${s.badge}</span>`:""}<div class="icon">${s.icon}</div><h3>${s.name}</h3><p class="muted">${s.desc}</p><p><span class="price">${BRL(s.price)}</span> <span class="muted">• ${s.duration} min</span></p><button class="btn small" data-book-service="${s.id}">Agendar</button></article>`).join("");
$("#barbers").innerHTML=D.barbers.map(b=>`<article class="card"><div class="avatar" style="background:${b.color}">${b.initials}</div><h3>${b.name}</h3><p class="muted">${b.role}</p><p>★ <strong>${String(b.rating).replace(".",",")}</strong> <span class="muted">(${b.reviews} avaliações)</span></p><div class="chips">${b.days.map(d=>`<span class="chip">${["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"][d]}</span>`).join("")}<span class="chip">${b.start}–${b.end}</span></div><p style="margin-top:14px"><button class="btn small" data-book-barber="${b.id}">Agendar com ${b.name.split(" ")[0]}</button></p></article>`).join("");
$("#products").innerHTML=D.products.map(p=>`<article class="card product"><span class="badge">${p.tag}</span><div class="emoji">${p.emoji}</div><h3>${p.name}</h3><p class="muted">${p.desc}</p><p class="price">${BRL(p.price)}</p><div class="qty"><button data-dec="${p.id}" aria-label="Diminuir">−</button><strong id="qty-${p.id}">0</strong><button data-inc="${p.id}" aria-label="Aumentar">+</button></div></article>`).join("");
$("#address").textContent=D.shop.address;$("#phoneLine").textContent=D.shop.phone;
$("#mapsLink").href=D.shop.maps;
const waBase=`https://wa.me/${D.shop.whatsapp}?text=`;
$("#waLink").href=waBase+encodeURIComponent("Olá! Quero informações sobre a barbearia.");
$("#waFloat").href=$("#waLink").href;

function renderCart(){
 const items=Object.entries(cart).filter(([,q])=>q>0);
 if(!items.length){$("#cartSummary").textContent="Nenhum produto selecionado.";$("#cartWa").href=waBase+encodeURIComponent("Olá! Quero reservar produtos da barbearia.");return}
 let total=0;const lines=items.map(([id,q])=>{const p=D.products.find(x=>x.id===id);total+=p.price*q;return `${q}x ${p.name} — ${BRL(p.price*q)}`});
 $("#cartSummary").innerHTML="<strong>Seu pedido</strong><br>"+lines.join("<br>")+`<br><strong>Total: ${BRL(total)}</strong>`;
 $("#cartWa").href=waBase+encodeURIComponent("Olá! Quero reservar estes produtos:\n"+lines.join("\n")+`\nTotal: ${BRL(total)}`);
}
document.addEventListener("click",e=>{
 const inc=e.target.dataset.inc,dec=e.target.dataset.dec;
 if(inc){cart[inc]=(cart[inc]||0)+1;$("#qty-"+inc).textContent=cart[inc];renderCart()}
 if(dec){cart[dec]=Math.max(0,(cart[dec]||0)-1);$("#qty-"+dec).textContent=cart[dec];renderCart()}
 if(e.target.dataset.bookService){sel.service=e.target.dataset.bookService;sel.barber=null;sel.time=null;go(2);document.querySelector("#agendar").scrollIntoView({behavior:"smooth"})}
 if(e.target.dataset.bookBarber){sel.barber=e.target.dataset.bookBarber;sel.time=null;go(sel.service?3:1);document.querySelector("#agendar").scrollIntoView({behavior:"smooth"})}
});
renderCart();

/* today strip */
(function(){
 const today=new Date();$("#todayLine").textContent=fmtDate(today)+" — próximos horários livres:";
 const free=[];
 D.barbers.forEach(b=>slotsFor(iso(today),b.id,"corte").filter(s=>s.free).slice(0,2).forEach(s=>free.push({...s,barber:b})));
 $("#todaySlots").innerHTML=free.length?free.slice(0,6).map(s=>`<button class="slot" data-today="${s.barber.id}|${s.time}">${s.time}<br><small>${s.barber.name.split(" ")[0]}</small></button>`).join(""):'<p class="muted">Sem horários livres hoje. Veja os próximos dias na agenda.</p>';
 $$("[data-today]").forEach(el=>el.onclick=()=>{const[b,t]=el.dataset.today.split("|");sel.barber=b;sel.date=iso(today);sel.time=t;if(!sel.service)sel.service="corte";go(4);document.querySelector("#agendar").scrollIntoView({behavior:"smooth"})});
})();

/* booking flow */
function renderPicks(){
 $("#pickService").innerHTML=D.services.map(s=>`<button class="pick ${sel.service===s.id?"sel":""}" data-s="${s.id}"><strong>${s.icon} ${s.name}</strong><br><span class="muted">${s.duration} min</span><br><span class="price">${BRL(s.price)}</span></button>`).join("");
 $$("#pickService .pick").forEach(el=>el.onclick=()=>{sel.service=el.dataset.s;sel.time=null;renderPicks()});
 const list=D.barbers.filter(b=>!sel.service||b.services.includes(sel.service));
 $("#pickBarber").innerHTML=`<button class="pick ${sel.barber==="qualquer"?"sel":""}" data-b="qualquer"><strong>Sem preferência</strong><br><span class="muted">Primeiro horário livre</span></button>`+
  list.map(b=>`<button class="pick ${sel.barber===b.id?"sel":""}" data-b="${b.id}"><strong>${b.name}</strong><br><span class="muted">${b.role} • ★ ${String(b.rating).replace(".",",")}</span></button>`).join("");
 $$("#pickBarber .pick").forEach(el=>el.onclick=()=>{sel.barber=el.dataset.b;sel.time=null;renderPicks()});
 renderDays();
}
function resolveBarber(dateStr,time){
 if(sel.barber&&sel.barber!=="qualquer")return sel.barber;
 const cand=D.barbers.filter(b=>b.services.includes(sel.service)&&slotsFor(dateStr,b.id,sel.service).some(s=>s.time===time&&s.free));
 return cand.length?cand[0].id:null;
}
function renderDays(){
 const days=[];for(let i=0;i<14;i++){const d=new Date();d.setDate(d.getDate()+i);days.push(d)}
 if(!sel.date)sel.date=iso(days.find(d=>d.getDay()!==0)||days[0]);
 $("#pickDay").innerHTML=days.map(d=>{const ds=iso(d),closed=d.getDay()===0;
  return `<button class="day ${sel.date===ds?"sel":""}" data-d="${ds}" ${closed?"disabled":""}><span>${d.toLocaleDateString("pt-BR",{weekday:"short"}).replace(".","")}</span><b>${d.getDate()}</b><span>${closed?"fechado":d.toLocaleDateString("pt-BR",{month:"short"}).replace(".","")}</span></button>`}).join("");
 $$("#pickDay .day").forEach(el=>el.onclick=()=>{sel.date=el.dataset.d;sel.time=null;renderDays()});
 renderSlots();
}
function renderSlots(){
 if(!sel.service||!sel.barber||!sel.date){$("#pickSlot").innerHTML='<p class="muted">Escolha serviço e barbeiro primeiro.</p>';return}
 let slots;
 if(sel.barber==="qualquer"){
  const map={};D.barbers.filter(b=>b.services.includes(sel.service)).forEach(b=>slotsFor(sel.date,b.id,sel.service).forEach(s=>{if(s.free)map[s.time]=true;else if(!(s.time in map))map[s.time]=false}));
  slots=Object.keys(map).sort().map(t=>({time:t,free:map[t]}));
 }else slots=slotsFor(sel.date,sel.barber,sel.service);
 $("#pickSlot").innerHTML=slots.length?slots.map(s=>`<button class="slot ${sel.time===s.time?"sel":""}" data-t="${s.time}" ${s.free?"":"disabled"}>${s.time}</button>`).join(""):'<p class="muted">Barbeiro não atende neste dia. Escolha outro dia.</p>';
 const free=slots.filter(s=>s.free).length;
 $("#slotHint").textContent=free?`${free} horário(s) livre(s) neste dia.`:"Dia lotado — escolha outro dia ou chame no WhatsApp para lista de espera.";
 $$("#pickSlot .slot").forEach(el=>el.onclick=()=>{sel.time=el.dataset.t;renderSlots()});
}
function summaryHTML(b){
 const s=svc(b.service),br=bar(b.barber),d=new Date(b.date+"T12:00:00");
 return `<strong>${s.name}</strong> com <strong>${br.name}</strong><br>${fmtDate(d)} às <strong>${b.time}</strong> (${s.duration} min)<br>Valor: <strong>${BRL(s.price)}</strong>${b.code?`<br>Código: <strong>${b.code}</strong>`:""}`;
}
function go(n){
 step=n;$$(".panel").forEach(p=>p.classList.toggle("hidden",+p.dataset.panel!==n));
 $$(".step").forEach(s=>s.classList.toggle("on",+s.dataset.step<=Math.min(n,4)));
 $("#back").classList.toggle("hidden",n===1||n===5);
 $("#bookActions").classList.toggle("hidden",n===5);
 $("#next").textContent=n===4?"Confirmar reserva":"Continuar";
 if(n<=3)renderPicks();
 if(n===4){const b=resolveBarber(sel.date,sel.time);$("#summary").innerHTML=summaryHTML({service:sel.service,barber:b,date:sel.date,time:sel.time})}
}
$("#back").onclick=()=>go(Math.max(1,step-1));
$("#next").onclick=()=>{
 if(step===1&&!sel.service)return toast("Escolha um serviço para continuar.");
 if(step===2&&!sel.barber)return toast("Escolha um barbeiro (ou sem preferência).");
 if(step===3&&!sel.time)return toast("Escolha um horário livre.");
 if(step<4)return go(step+1);
 const name=$("#cname").value.trim(),phone=$("#cphone").value.replace(/\D/g,"");
 if(name.length<2)return toast("Informe seu nome.");
 if(phone.length<10)return toast("Informe um WhatsApp válido com DDD.");
 const barberId=resolveBarber(sel.date,sel.time);
 if(!barberId||!slotsFor(sel.date,barberId,sel.service).some(s=>s.time===sel.time&&s.free))return toast("Esse horário acabou de ser reservado. Escolha outro.");
 const booking={code:"NE-"+Math.random().toString(36).slice(2,7).toUpperCase(),name,phone,note:$("#cnote").value.trim(),service:sel.service,barber:barberId,date:sel.date,time:sel.time,status:"confirmado",createdAt:new Date().toISOString()};
 state.bookings.push(booking);Store.save(state);
 $("#doneSummary").innerHTML=summaryHTML(booking)+`<br>Cliente: <strong>${name}</strong>`;
 const s=svc(booking.service),d=new Date(booking.date+"T12:00:00");
 $("#waConfirm").href=waBase+encodeURIComponent(`Olá! Acabei de agendar pelo site.\n${s.name} com ${bar(barberId).name}\n${fmtDate(d)} às ${booking.time}\nNome: ${name}\nCódigo: ${booking.code}`);
 go(5);toast("Horário reservado com sucesso!");
};
$("#again").onclick=()=>{sel.service=sel.barber=sel.time=null;sel.date=null;go(1)};
go(1);

/* clube, galeria, depoimentos, faq, extras */
$("#plans").innerHTML=D.plans.map(p=>`<article class="card">${p.badge?`<span class="badge">${p.badge}</span>`:""}<h3>${p.name}</h3><p class="muted">${p.desc}</p><p><span class="price">${BRL(p.price)}</span><span class="muted">${p.period}</span></p><ul>${p.perks.map(x=>`<li>${x}</li>`).join("")}</ul><a class="btn small" target="_blank" rel="noopener" href="${waBase}${encodeURIComponent("Olá! Quero assinar o "+p.name+" ("+BRL(p.price)+"/mês). Como funciona?")}">Assinar pelo WhatsApp</a></article>`).join("");
$("#gallery").innerHTML=D.gallery.map(([t,d])=>`<figure class="ph" style="margin:0"><figcaption><strong>${t}</strong><br><span>${d}</span></figcaption></figure>`).join("");
$("#instaLine").innerHTML=`Siga <a href="${D.shop.instagram}" target="_blank" rel="noopener"><strong>${D.shop.instagramHandle}</strong></a> pra ver os cortes da semana.`;
$("#reviews").innerHTML=D.reviews.map(r=>`<article class="card"><p class="stars">${"★".repeat(r.stars)}</p><p>“${r.text}”</p><p class="muted"><strong>${r.name}</strong> • ${r.service}</p></article>`).join("");
$("#faqs").innerHTML=D.faqs.map(([q,a])=>`<details><summary>${q}</summary><p class="muted">${a}</p></details>`).join("");
$("#payments").textContent=D.shop.payments.join(" • ")+(D.shop.pix?` • Pix: ${D.shop.pix}`:"");
$("#hours").innerHTML=D.shop.hours.map(([d,h])=>`${d} • ${h}`).join("<br>");
$("#giftWa").href=waBase+encodeURIComponent("Olá! Quero um vale-presente da barbearia. Quais opções vocês têm?");
if(D.shop.logo){document.querySelectorAll(".logo-mark").forEach(el=>{el.innerHTML=`<img src="${D.shop.logo}" alt="Logo" style="width:100%;height:100%;object-fit:cover;border-radius:50%">`})}
$("#lookupBtn").onclick=()=>{
 const code=$("#lookupCode").value.trim().toUpperCase(),phone=$("#lookupPhone").value.replace(/\D/g,"");
 state=Store.load();
 const b=state.bookings.find(x=>x.code.toUpperCase()===code&&x.phone.replace(/\D/g,"").endsWith(phone.slice(-8)));
 if(!b)return $("#lookupResult").innerHTML='<div class="summary">Reserva não encontrada. Confira código e WhatsApp, ou chame a gente no WhatsApp.</div>';
 $("#lookupResult").innerHTML=`<div class="summary">${summaryHTML(b)}<br>Status: <strong>${b.status}</strong></div>`+
  (b.status==="confirmado"?`<div class="actions"><button class="btn ghost" id="cancelBooking">Cancelar esta reserva</button><a class="btn" target="_blank" rel="noopener" href="${waBase}${encodeURIComponent("Olá! Quero remarcar minha reserva "+b.code)}">Remarcar no WhatsApp</a></div>`:"");
 const cb=$("#cancelBooking");if(cb)cb.onclick=()=>{b.status="cancelado";Store.save(state);toast("Reserva cancelada.");$("#lookupBtn").click()};
};
$("#waitBtn").onclick=()=>{
 const name=$("#waitName").value.trim(),phone=$("#waitPhone").value.replace(/\D/g,""),note=$("#waitNote").value.trim();
 if(name.length<2||phone.length<10)return toast("Informe nome e WhatsApp válido.");
 state=Store.load();state.waitlist=state.waitlist||[];state.waitlist.push({name,phone,note,createdAt:new Date().toISOString()});Store.save(state);
 toast("Você entrou na lista de espera! A gente chama se abrir encaixe.");
 $("#waitName").value=$("#waitPhone").value=$("#waitNote").value="";
};
