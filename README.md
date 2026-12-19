# BORA NET — aplicativo do cliente

Projeto demonstrativo com PWA e publicação no Cloudflare Workers Static Assets.

## O que está pronto
- Logo oficial BORA NET na tela de login e no cabeçalho.
- Layout responsivo para computador e celular.
- Telas demonstrativas de início, faturas, Pix, liberação e suporte.
- Manifesto PWA para instalação em dispositivos compatíveis.
- Configuração de publicação no Cloudflare Workers.

## Testar localmente
```bash
npm install
npm run dev
```

## Publicar no Cloudflare
Build command: `npm run build`
Deploy command: `npx wrangler deploy`
Root directory: `/`

O arquivo `wrangler.jsonc` publica os arquivos da pasta `dist`.

## Importante
Esta versão é uma demonstração visual. Não autentica clientes de verdade e não consulta MK-Auth, Asaas ou MikroTik. Os valores exibidos são fictícios. O WhatsApp oficial ainda precisa ser configurado. Para uso real, será necessário criar um backend HTTPS seguro e integrar as APIs oficiais, sem colocar tokens ou senhas no aplicativo.
