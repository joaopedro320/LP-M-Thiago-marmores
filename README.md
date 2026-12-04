# LP Thiago Mármores e Granitos (padrão QH4)

Cliente: Thiago Mármores (Martins/RN). Produto: Método Stones Low Ticket + Social Media Orbia 1.
Contrato: 10/11/2026 a 10/05/2027. Fonte do conteúdo: briefing do cliente (formulário respondido pela Milla), logo e fotos enviados por ele, e a reunião de fechamento de 10/11.

## Estrutura de arquivos
```
index.html            LP principal
obrigado.html         página de obrigado (reservada, sem formulário na LP hoje)
404.html              página de erro personalizada
assets/css/style.css  estilos
assets/js/tracking.js [QH4 SLOT 7] config de WhatsApp e conversões
assets/js/main.js     animações, lightbox e eventos
assets/img/           imagens reais (webp), logos e ícones
assets/video/         vídeo da fábrica (serra ponte CNC), enviado pelo cliente em 04/12
robots.txt, sitemap.xml, site.webmanifest, vercel.json
TRACKING-QH4.md       onde colocar GTM, Pixel e demais códigos
```

## Como publicar na Vercel
1. Crie um projeto novo na Vercel e envie esta pasta (arrastar e soltar ou repositório no GitHub).
2. Framework Preset: Other. Sem build command. Output directory: raiz.
3. Aponte o domínio e troque `https://thiagomarmores.com.br/` pelo domínio real em: `index.html` (canonical, og:url, og:image, twitter:image, JSON-LD), `robots.txt` e `sitemap.xml`.

## Pendências antes de publicar
- Domínio: o cliente ainda não tem site nem domínio. O canonical usa `thiagomarmores.com.br` como placeholder.
- GTM, Pixel, Google Ads: colar nos slots (ver TRACKING-QH4.md).
- Sem formulário: todos os leads vão direto para o WhatsApp (botões com mensagem pronta por tipo de obra).
- WhatsApp do briefing: (84) 9 9842-5686. Confirmar se é o número dos anúncios.
- Instagram da QH4 no rodapé (`instagram.com/qh4growth`): confirmar o link.
- Depoimentos: o cliente enviou só um link do Drive e nenhuma avaliação. A seção foi omitida para não inventar nada.
- Fotos: as obras vêm do Instagram do cliente. O ideal é pedir fotos de obras concluídas de alto padrão (previsto na operação).
- Horário de atendimento: o briefing diz apenas "segunda a sexta". Sem horário na página.
- Lista de 40 a 50 bairros-alvo (Mossoró e Pau dos Ferros): ainda não chegou, serve para a segmentação dos anúncios.

## Padrões aplicados
Headline com MARMORARIA e PERTO DE VOCÊ, Poppins + Inter (cliente não pediu fonte), fundo mesclado (pedido no briefing), vermelho e preto da logo, botão flutuante de WhatsApp, animações (entrada do hero, scroll reveal, parallax leve, lightbox), rodapé "Desenvolvido por QH4 Growth", script do IVO antes do `</body>` da index e do obrigado.

## Eventos de rastreamento (dataLayer)
`whatsapp_click` (com `wa_local`), `instagram_click` e `video_play` (primeiro play do vídeo da fábrica). O evento `thank_you_view` só dispara se a página de obrigado for usada.

## Checklist de SEO
- [x] title e meta description com cidade e nicho
- [x] canonical, robots, Open Graph completo, Twitter Card
- [x] JSON-LD HomeAndConstructionBusiness + FAQPage
- [x] preload da imagem do hero, width/height em todas as imagens, lazy load abaixo da dobra
- [x] sitemap.xml, robots.txt, site.webmanifest, vercel.json
- [x] página de obrigado (noindex) e 404 personalizada
