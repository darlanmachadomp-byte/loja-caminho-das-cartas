# Stripe Checkout: integração do Checkout Studio (v39) e checkout embutido (v42)

A loja já criava a sessão de Checkout em [src/app/api/checkout/route.ts](src/app/api/checkout/route.ts) (Cenário A). Só os parâmetros dessa chamada mudaram, com uma proteção para a venda nunca parar (veja "Proteção" abaixo).

## Values to Replace

Nenhum valor provisório. Os parâmetros `sample_only` já tinham valores reais na loja e foram mantidos:

**Arquivo:** [src/app/api/checkout/route.ts](src/app/api/checkout/route.ts)

| Field | Current Value | What to Set |
|-------|--------------|-------------|
| mode | payment | Já está certo: os e-books são pagamento único. |
| success_url | `${NEXT_PUBLIC_SITE_URL}/sucesso?session_id={CHECKOUT_SESSION_ID}` | Já é a página real de sucesso. |
| cancel_url | `${NEXT_PUBLIC_SITE_URL}/#catalogo` | Já é a volta real para a loja. |
| line_items | `price_data` montado a partir do catálogo (nome, subtítulo, capa e preço de cada e-book) | Já usa os produtos e preços reais. A loja não usa Price IDs. |

## Configured Parameters

**Arquivo:** [src/app/api/checkout/route.ts](src/app/api/checkout/route.ts)

| Parameter | Value |
|-----------|-------|
| ui_mode | `embedded` na página /finalizar (v42) e `hosted` na volta para a página da Stripe. O SDK instalado é o stripe 17.7.0 com a API `2025-01-27.acacia`, então os valores são `embedded`/`hosted`, e não `embedded_page`/`hosted_page`. |
| return_url | `${NEXT_PUBLIC_SITE_URL}/sucesso?session_id={CHECKOUT_SESSION_ID}` (só no embutido, no lugar de success_url e cancel_url) |
| custom_text.submit.message | Frase ao lado do botão de pagar, em português ou espanhol: PDF liberado na hora e garantia de 7 dias |
| branding_settings | display_name "O Caminho das Cartas", fundo #FBF8F2, botão #17122B, bordas arredondadas, fonte Inter, ícone da loja. A Stripe aceitou nas sessões recentes (o nome "O Caminho das Cartas" e as cores já aparecem). |
| billing_address_collection | auto |
| phone_number_collection | { enabled: false } |
| automatic_tax | removido na v45: a sua conta recusa sempre (Stripe Tax não existe no seu país) |
| allow_promotion_codes | true |
| submit_type | auto |
| tax_id_collection | { enabled: true, required: "never" } (v46: CPF/CNPJ opcional) |
| consent_collection | removido na v45: a sua conta recusa sempre |
| name_collection | { individual: { enabled: true, optional: true } } |
| saved_payment_method_options | { payment_method_save: "enabled" } |
| integration_identifier | hosted_web_0001 (só na página da Stripe) |
| origin_context | web (só na página da Stripe) |

`payment_method_collection` não entrou: ele só vale para assinaturas, e a loja usa `mode: "payment"`.

### Parâmetros removidos

| Parameter | Previous Value | Por quê |
|-----------|---------------|---------|
| locale | `"es"` quando a moeda é USD, `"pt-BR"` quando é BRL | É uma configuração do Checkout Studio que não está definida no seu plano. Sem ele, a página da Stripe segue o idioma do navegador da pessoa. |

### Parâmetros mantidos (são da loja, não do Studio)

`payment_method_types` (cartão, e Pix quando `STRIPE_ENABLE_PIX=true`), `customer_creation: "always"`, `metadata` (product_ids e idioma, usados pelo webhook para liberar os e-books) e os `line_items`. Nenhum conflita com o Studio. A loja não usa `discounts`, então não há conflito com `allow_promotion_codes`.

## Pontos de atenção

1. **Imposto automático (automatic_tax).** Conferi a sua conta na Stripe: ela responde que o Stripe Tax ainda não é suportado no seu país. Com `automatic_tax` ligado, a Stripe recusa a criação da sessão. A proteção abaixo tira esse campo nessa hora e a venda segue normal, sem imposto calculado.
2. **Versão da API.** O cliente da Stripe em [src/lib/stripe.ts](src/lib/stripe.ts) usa a versão `2025-01-27.acacia` (não mexi nisso). `name_collection` só existe a partir da versão `2025-09-30.clover`, e `integration_identifier` e `origin_context` são campos do Checkout Studio que podem pedir uma versão mais nova. Se a Stripe recusar algum deles, a proteção tira o campo e tenta de novo. Para eles valerem, é preciso atualizar o pacote `stripe` (21 ou mais) e a versão da API, com teste antes de publicar.
3. **Campos extras no pagamento.** CPF/CNPJ (`tax_id_collection`, opcional desde a v46) e nome (`name_collection`, opcional) aparecem no formulário da Stripe. Para um PDF de preço baixo, cada campo a mais pode fazer algumas pessoas desistirem. Vale acompanhar a taxa de conversão nas próximas semanas.

## Proteção (para a venda nunca parar)

Se a Stripe recusar um parâmetro do Studio, a loja tira só esse parâmetro e tenta de novo, na mesma hora. O motivo aparece no log da Vercel como `[checkout] A Stripe recusou "..."`. Os dados da loja (produtos, preços, endereços de volta, metadados) nunca são tirados.

## Order bump (oferta "Leve também" com desconto, v43)

Na sacola e na página /finalizar: um e-book relacionado ao pedido por **R$ 9,90** (de R$ 19,90) ou **US$ 4** (de US$ 7), com o preço normal riscado e uma caixinha para adicionar. A regra fica em `src/lib/ofertaPedido.ts`. O servidor confere de novo qual é o e-book da oferta para aquele pedido antes de cobrar o desconto, então ninguém consegue aplicar o preço de oferta em outro produto. O e-book da oferta entra no `metadata.product_ids` e é liberado pelo webhook como os outros. Não usei os `optional_items` da Stripe porque eles exigem Price IDs criados na conta.

## Checkout embutido (v42, corrigido na v45)

**v45:** o log da Vercel mostrou dois motivos. (1) `embedded_page` só existe a partir da API 2026-03-25.dahlia; a sua conta usa `embedded`. (2) No embutido a Stripe não aceita `branding_settings.icon`. Agora o embutido usa `embedded`, sem ícone, e `automatic_tax` e `consent_collection` saíram de vez (a sua conta recusa os dois sempre). Se a Stripe recusar outro campo, mesmo dentro de outro (como `branding_settings.icon`), a loja tira só esse campo e tenta de novo antes de mandar a pessoa para a página da Stripe.

**v44:** na v42 a loja pedia o modo embutido com o nome antigo (`embedded`), e a Stripe da sua conta usa o nome novo (`embedded_page`), por isso a sessão não era criada (erro 500 e a caixa "Something went wrong"). Agora a loja tenta `embedded_page` e, se a Stripe recusar, `embedded`. Se ainda assim falhar, a pessoa vai para a página de pagamento da Stripe em vez de ver o erro. O motivo de qualquer recusa aparece no log da Vercel como `[checkout] Erro da Stripe`.

Os botões Comprar e Finalizar agora abrem a página **/finalizar** da loja: banner da marca, resumo do pedido com as capas, selos (Compra segura pela Stripe, PDF liberado na hora, Garantia de 7 dias, Pronto para imprimir) e, ao lado, o formulário oficial da Stripe, num quadro seguro dela. Os dados do cartão vão direto para a Stripe. Depois do pagamento a pessoa volta para `/sucesso`, e o webhook libera os e-books como antes.

- **Variável nova obrigatória:** `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` = a chave publicável (começa com `pk_live_`), em Desenvolvedores > Chaves de API no painel da Stripe. Depois de adicionar na Vercel, é preciso publicar de novo (redeploy), porque a chave entra na montagem do site.
- **Sem essa variável**, a página /finalizar manda a pessoa para a página da Stripe, como antes. A venda não para.
- Arquivos novos: `src/app/finalizar/page.tsx` e `src/components/FinalizarCompra.tsx`. A rota `src/app/api/checkout/route.ts` ganhou o modo `embutido`. A /finalizar não aparece no Google (robots e noindex).

## Visual do formulário da Stripe (só no painel)

Com a versão atual da API, o visual do formulário vem do painel da Stripe:

1. **Configurações > Marca > Checkout** (https://dashboard.stripe.com/settings/branding/checkout): ícone ou logo, cor de fundo (sugestão #FBF8F2), cor do botão (sugestão #17122B, hoje está azul), fonte (Inter) e formato (arredondado).
2. **Configurações > Detalhes da empresa** (https://dashboard.stripe.com/settings/business-details): nome da empresa como "O Caminho das Cartas" (hoje aparece "Caminho Das Cartas"). Esse nome também vai para recibos e faturas.

Para o código controlar isso sozinho (`branding_settings`), é preciso atualizar o pacote `stripe` e a versão da API, com teste antes de publicar.

## Setup e próximos passos

- **Variáveis:** já existentes na Vercel: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `NEXT_PUBLIC_SITE_URL` e, se quiser Pix, `STRIPE_ENABLE_PIX=true`. **Nova na v42:** `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`.
- **Arquivos novos desta versão:** este arquivo e `src/components/SelosPagamento.tsx` (selos de confiança na sacola). Nenhuma rota nova.
- **Como funciona:** a pessoa clica em Comprar ou Finalizar na sacola e vai para /finalizar; a loja cria a sessão de Checkout embutida e mostra o formulário da Stripe ali mesmo; depois do pagamento, a Stripe avisa o webhook (`/api/webhooks/stripe`), que libera os e-books em Minha Conta, e a pessoa volta para `/sucesso`.
- **Teste:** num ambiente de teste da Stripe, use o cartão 4242 4242 4242 4242, qualquer data futura e qualquer CVC.
- **Recursos:** https://support.stripe.com e https://docs.stripe.com/mcp
