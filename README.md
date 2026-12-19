# BORA NET — Área do Cliente

Projeto inicial de aplicativo web instalável (PWA) e base para empacotamento Android com Capacitor.

## Estado atual
- Interface responsiva com identidade BORA NET.
- Navegação: início, faturas, Pix, liberação e suporte.
- Login em modo demonstração (`demoMode: true`).
- Manifesto PWA e service worker para instalação/cache básico.
- Estrutura Capacitor para gerar projeto Android.
- Nenhuma conexão real com MK-Auth, Asaas ou MikroTik ainda.

**Não usar em produção ainda.** Os dados financeiros são ilustrativos e o login não autentica clientes reais.

## Testar localmente
Requer Node.js 20 ou superior.

```bash
npm install
npm run dev
```

Abra o endereço local informado pelo Vite.

## Publicar o link (Cloudflare Pages)
1. Crie um repositório Git e envie estes arquivos.
2. No Cloudflare Pages, conecte o repositório.
3. Build command: `npm run build`
4. Build output directory: `dist`
5. Publique em um domínio/subdomínio da BORA NET.
6. Ative HTTPS (Cloudflare Pages fornece HTTPS).

## Preparar Android (APK)
Requer Android Studio, Android SDK e Java compatível com a versão do Capacitor.

```bash
npm install
npx cap add android
npm run android:sync
npx cap open android
```

No Android Studio, aguarde a sincronização do Gradle. Para teste, use Build > Build Bundle(s) / APK(s) > Build APK(s). Para distribuição, gere uma versão assinada em Build > Generate Signed Bundle / APK.

## Configurações que faltam
- Confirmar número oficial de WhatsApp com DDI/DDD, somente números.
- Implementar backend HTTPS de autenticação e sessão.
- Confirmar versão e forma de integração/API do MK-Auth.
- Definir como mapear cobranças de clientes no Asaas (nem todos estão cadastrados lá).
- Implementar consulta de faturas e confirmação de pagamento no backend.
- Implementar fluxo de solicitação de liberação e integração autorizada com MikroTik/MK-Auth.
- Política de privacidade, termos de uso e controles de segurança.

## Segurança obrigatória antes de produção
- Não armazenar senha como CPF nem aceitar CPF como senha permanente.
- Forçar criação/troca de senha no primeiro acesso e oferecer recuperação segura.
- Nunca colocar credenciais do MK-Auth, Asaas ou MikroTik no código do aplicativo.
- Validar CPF, autenticar no servidor, limitar tentativas e proteger sessões.
- Mostrar somente dados do cliente autenticado.
