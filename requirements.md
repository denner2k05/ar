# Requisitos — Stayly TCC

- Reproduzir com alta fidelidade a hierarquia visual da página de referência: cabeçalho, busca, galeria, título, detalhes, destaques e painel de reserva.
- Manter a paleta equivalente à referência: branco, preto, cinzas neutros e coral `#FF385C`.
- Usar exclusivamente as imagens fornecidas no ZIP do usuário para a galeria.
- Entregar layout responsivo para desktop e celular.
- Permitir abrir todas as fotos e navegar entre elas em um lightbox.
- Permitir escolher check-in, checkout e hóspedes, recalculando diárias, limpeza, serviço e total.
- O CTA de reserva deve chamar `POST /api/checkout`.
- Com `MP_ACCESS_TOKEN`, o backend cria uma preferência real do Mercado Pago; sem credencial, o protótipo deve funcionar em modo de apresentação sem falhar.
- Não usar o logotipo do Airbnb nem afirmar que o projeto é uma página oficial.
- Registrar a rota `/` em `public/manus-routes.json`.
