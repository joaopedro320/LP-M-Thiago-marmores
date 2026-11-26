# Onde colocar os códigos (Thiago Mármores)

Os slots estão comentados com o mesmo número em `index.html`, `obrigado.html` e `404.html`.

| Slot | O que colar | Onde |
|---|---|---|
| 1 | GTM (parte do head) | head |
| 2 | Verificações de domínio (Search Console, Meta) | head |
| 3 | Meta Pixel direto (só se NÃO usar GTM) | início do body |
| 4 | gtag Google Ads / GA4 (só se NÃO usar GTM) | início do body |
| 5 | GTM noscript | logo após abrir o body |
| 6 | Scripts de terceiros (Clarity, Hotjar, chat) | antes do `</body>` |
| 7 | Config em `assets/js/tracking.js`: WhatsApp e rótulos de conversão | arquivo JS |
| 8 | Conversão da página de obrigado | `obrigado.html` |

## Eventos no dataLayer
- `whatsapp_click`: qualquer botão de WhatsApp. Parâmetro `wa_local` (header, hero, material_granitos, obras, arquitetos, orcamento_cozinha, orcamento_geral, footer, flutuante etc). Cada clique no WhatsApp é um lead; marque `whatsapp_click` como conversão.
- `thank_you_view`: abertura de `obrigado.html` (página reservada, a LP não tem formulário).
- `instagram_click`: clique no botão do Instagram.

## Conversões do Google Ads
Preencha `QH4.conversions` em `tracking.js` com o rótulo `AW-XXXXXXXXX/AbCdEf`. Só dispara se o gtag estiver na página (slot 4).

## IVO (Funil do LIA & IVO)
Script já instalado na index e no obrigado com `data-lp="lp-thiago-marmores"`.
