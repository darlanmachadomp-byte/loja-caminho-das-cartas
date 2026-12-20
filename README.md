# O Caminho das Cartas — Loja Própria (Next.js + Stripe + Supabase)

Loja digital completa com carrinho multi-produto, checkout Stripe, área de membros (**Minha Conta**) e entrega protegida de PDFs via links temporários.

## Passo a passo para colocar no ar (15 minutos)

### 1. Supabase (Conta de clientes + Banco + PDFs privados)
1. Crie um projeto gratuito em [supabase.com](https://supabase.com).
2. Abra **SQL Editor**, cole o conteúdo de `supabase/schema.sql` e clique em **Run**.
3. Vá em **Storage → New Bucket**, crie um bucket **privado** chamado `ebooks` e faça upload dos seus PDFs usando os nomes listados em `src/data/catalog.ts` (campo `storagePath`).
4. Copie `Project URL`, `anon public key` e `service_role key` em **Project Settings → API**.

### 2. Stripe (Carrinho + Pagamento)
1. Crie ou acesse sua conta em [dashboard.stripe.com](https://dashboard.stripe.com).
2. Pegue a `Secret key` em **Developers → API keys**.
3. Depois de publicar na Vercel, vá em **Developers → Webhooks → Add endpoint**:
   - URL: `https://ocaminhodascartas.com.br/api/webhooks/stripe`
   - Evento: `checkout.session.completed`
   - Copie o `Signing secret` (`whsec_...`) e cole em `STRIPE_WEBHOOK_SECRET` na Vercel.
4. Se o Pix estiver habilitado na sua conta Stripe Brasil, altere `STRIPE_ENABLE_PIX=true`.

### 3. Publicar na Vercel (`ocaminhodascartas.com.br`)
1. Suba esta pasta para um repositório privado no GitHub.
2. Importe o repositório na [vercel.com](https://vercel.com) e cadastre as variáveis do `.env.example`.
3. Em **Settings → Domains**, conecte `ocaminhodascartas.com.br`.

### Rodar localmente
```bash
npm install
cp .env.example .env.local
npm run dev
```
