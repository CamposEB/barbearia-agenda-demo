# Modelo Barbearia Agenda — como personalizar para cada cliente

Modelo reutilizável da Campos Dev. Para oferecer a uma barbearia, troque só o conteúdo — a estrutura já está pronta.

## Trocar em `js/data.js` (um arquivo só)
- `shop.name` / `tagline` — nome da barbearia (também trocar no `<title>` e rodapé do `index.html`/`admin.html`)
- `shop.whatsapp` / `phone` / `pix` — número real (formato 55 + DDD + número)
- `shop.address` / `maps` — endereço e link do Google Maps
- `shop.instagram` / `instagramHandle`
- `shop.logo` — caminho da logo (ex.: `assets/logo.png`); sem logo, usa o ícone ✂
- `shop.hours`, `shop.payments`, `shop.about`
- `services` — nome, descrição, preço, duração de cada serviço
- `barbers` — nome, especialidade, dias (0=dom … 6=sáb), entrada/saída, almoço, serviços que faz, foto/iniciais
- `products` — produtos da loja com preço
- `plans` — clube mensal (planos e vantagens)
- `reviews` — depoimentos reais (pedir ao dono / Google)
- `faqs`, `gallery` — dúvidas e legendas das fotos

## Fotos e logo (quando o cliente enviar)
- Logo → `assets/logo.png` + `shop.logo`
- Fotos da galeria → `assets/foto-1.jpg` … e trocar os blocos `.ph` no `index.html` por `<img>`
- Foto de capa do link (OG) → substituir `assets/og-capa.jpg` (1200×630)
- Favicon → substituir `assets/favicon.svg` pela logo

## O que já vem implementado
Agenda online 4 passos (serviço → barbeiro/sem preferência → dia → horário livre real), horários de hoje no topo, serviços com preço/duração, equipe com dias/horários/avaliação, loja com carrinho e reserva no WhatsApp, clube mensal, galeria, depoimentos, vale-presente, fidelidade, formas de pagamento, minha reserva (consultar/cancelar/remarcar por código), lista de espera, FAQ, endereço/mapa/horários, botão flutuante de WhatsApp, capa de link OG, SEO + schema BarberShop, manifest (instalar na tela inicial).
Painel admin (PIN demo 1234 — trocar antes de entregar): agenda do dia por barbeiro, previsto/concluído, concluir/faltou/cancelar, lembrete WhatsApp, agendamento manual, bloqueios/folgas, lista de espera, busca de cliente, exportar JSON/CSV, imprimir agenda, gerar exemplos.

## Limite honesto / próximo passo ao fechar cliente
Nesta demo os dados salvam no navegador (localStorage). Para uso real sincronizado (cliente agenda no celular dele, barbearia vê no dela), ligar backend — Cloudflare Workers + D1 ou Supabase — mantendo a mesma interface. Não entregar como sistema sincronizado sem esse passo.
