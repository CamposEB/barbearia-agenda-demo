window.BARBER_DATA={
 shop:{name:"Navalha & Estilo",tagline:"Barbearia • Agenda online",whatsapp:"5521993267426",phone:"(21) 99326-7426",address:"Rua Exemplo, 123 — Centro, São Gonçalo/RJ",instagram:"https://www.instagram.com/",instagramHandle:"@suabarbearia",logo:null,heroPhoto:null,pix:"(21) 99326-7426",payments:["Pix","Cartão de crédito","Cartão de débito","Dinheiro"],hours:[["Segunda a sexta","9h às 19h"],["Sábado","9h às 18h"],["Domingo","Fechado"]],about:"Barbearia de bairro com agenda online: você escolhe o barbeiro, o serviço e o horário, sem fila e sem espera.",maps:"https://www.google.com/maps/search/?api=1&query=barbearia+S%C3%A3o+Gon%C3%A7alo+RJ"},
 services:[
  {id:"corte",name:"Corte social",desc:"Tesoura e máquina, acabamento na navalha",price:35,duration:40,icon:"✂"},
  {id:"degrade",name:"Degradê / fade",desc:"Fade navalhado, low, mid ou high",price:40,duration:45,icon:"◐"},
  {id:"barba",name:"Barba desenhada",desc:"Toalha quente, navalha e óleo finalizador",price:30,duration:30,icon:"♨"},
  {id:"combo",name:"Corte + barba",desc:"O combo completo da casa",price:60,duration:70,icon:"★",badge:"Mais pedido"},
  {id:"pezinho",name:"Pezinho / acabamento",desc:"Contorno e limpeza rápida",price:15,duration:15,icon:"⌁"},
  {id:"pigmentacao",name:"Pigmentação",desc:"Realce de contorno e falhas",price:25,duration:25,icon:"●"},
  {id:"infantil",name:"Corte infantil",desc:"Até 12 anos, com paciência e estilo",price:30,duration:35,icon:"☺"},
  {id:"platinado",name:"Platinado / luzes",desc:"Descoloração e tonalização",price:90,duration:90,icon:"✦"}
 ],
 barbers:[
  {id:"rafa",name:"Rafael “Navalha”",role:"Especialista em degradê",rating:4.9,reviews:212,initials:"RN",color:"#c9a24b",days:[1,2,3,4,5,6],start:"09:00",end:"19:00",breakStart:"12:00",breakEnd:"13:00",services:["corte","degrade","barba","combo","pezinho","pigmentacao","infantil"]},
  {id:"diego",name:"Diego Santos",role:"Barba e navalha clássica",rating:4.8,reviews:167,initials:"DS",color:"#7fb069",days:[1,2,3,4,5],start:"09:00",end:"18:00",breakStart:"12:30",breakEnd:"13:30",services:["corte","barba","combo","pezinho","infantil"]},
  {id:"leo",name:"Leo Martins",role:"Coloração e freestyle",rating:5.0,reviews:98,initials:"LM",color:"#5aa9e6",days:[2,3,4,5,6],start:"10:00",end:"20:00",breakStart:"14:00",breakEnd:"15:00",services:["corte","degrade","combo","pigmentacao","platinado"]}
 ],
 products:[
  {id:"pomada",name:"Pomada modeladora matte",desc:"Fixação forte, efeito seco • 120g",price:39.9,tag:"Mais vendida",emoji:"◉"},
  {id:"oleo",name:"Óleo para barba",desc:"Hidrata e perfuma • 30ml",price:34.9,tag:"Barba",emoji:"◆"},
  {id:"shampoo",name:"Shampoo mentolado",desc:"Limpeza profunda refrescante • 300ml",price:29.9,tag:"Cabelo",emoji:"⬢"},
  {id:"balm",name:"Balm pós-barba",desc:"Acalma a pele após a navalha • 100ml",price:32.9,tag:"Pós-barba",emoji:"⬣"},
  {id:"pente",name:"Pente de madeira",desc:"Antiestático, acabamento premium",price:19.9,tag:"Acessório",emoji:"☰"},
  {id:"kit",name:"Kit barba completa",desc:"Shampoo + óleo + balm em caixa presenteável",price:89.9,tag:"Kit",emoji:"★"}
 ]
};

window.BARBER_DATA.plans=[
 {id:"essencial",name:"Clube Essencial",price:79.9,period:"/mês",desc:"Pra quem corta toda semana e quer economizar.",perks:["2 cortes por mês","10% off em produtos","Prioridade nos horários de sábado"],badge:""},
 {id:"completo",name:"Clube Completo",price:119.9,period:"/mês",desc:"Corte e barba sempre em dia, sem pensar em preço.",perks:["Cortes ilimitados (1 por semana)","2 barbas por mês","15% off em produtos","1 vale-presente por trimestre"],badge:"Mais assinado"},
 {id:"premium",name:"Clube Premium",price:169.9,period:"/mês",desc:"Experiência completa da casa, toda semana.",perks:["Corte + barba ilimitados (1x/semana)","Pigmentação inclusa","20% off em produtos","Bebida por conta da casa"],badge:""}
];
window.BARBER_DATA.reviews=[
 {name:"Carlos M.",stars:5,text:"Agendei pelo site em 1 minuto, cheguei e já sentei na cadeira. Degradê perfeito.",service:"Degradê / fade"},
 {name:"Felipe R.",stars:5,text:"Barba desenhada com toalha quente é outro nível. Virei cliente fiel.",service:"Barba desenhada"},
 {name:"André L.",stars:5,text:"Levei meu filho e tiveram paciência total. Preço justo e horário respeitado.",service:"Corte infantil"}
];
window.BARBER_DATA.faqs=[
 ["Preciso agendar ou posso chegar direto?","Pode chegar direto, mas quem agenda tem prioridade e não espera. Pelo site você garante seu horário em menos de 1 minuto."],
 ["Quais formas de pagamento vocês aceitam?","Pix, cartão de crédito e débito e dinheiro. O pagamento é feito na barbearia, depois do atendimento."],
 ["Como remarco ou cancelo?","Use a seção Minha reserva com seu código, ou chame no WhatsApp informando o código. Pedimos avisar com pelo menos 2h de antecedência."],
 ["Vocês atendem criança?","Sim, corte infantil até 12 anos, com barbeiro paciente e cadeira adaptada."],
 ["O clube mensal tem fidelidade?","Não. Você assina pelo WhatsApp e pode cancelar quando quiser, sem multa."],
 ["Posso escolher o barbeiro?","Pode — ou deixar sem preferência e pegar o primeiro horário livre da equipe."]
];
window.BARBER_DATA.gallery=[
 ["Degradê navalhado","Foto do corte entra aqui"],["Barba desenhada","Foto da barba entra aqui"],["Ambiente da casa","Foto do espaço entra aqui"],
 ["Corte infantil","Foto entra aqui"],["Platinado","Foto entra aqui"],["Equipe trabalhando","Foto entra aqui"]
];
window.BRL=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
window.Store={
 key:"navalha-estilo-v1",
 load(){try{return JSON.parse(localStorage.getItem(this.key))||{bookings:[],blocks:[],overrides:{}}}catch(e){return{bookings:[],blocks:[],overrides:{}}}},
 save(s){localStorage.setItem(this.key,JSON.stringify(s))}
};
