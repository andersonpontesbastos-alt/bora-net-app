import "./style.css";

const CONFIG = {
  // Preencher somente depois de confirmar o número oficial de atendimento.
  whatsappNumber: "",
  // URL do backend seguro. Não colocar tokens ou senhas aqui.
  apiBaseUrl: "",
  demoMode: true
};

const state = { page: "login", customer: null, toast: "" };
const app = document.querySelector("#app");

function money(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function escapeHtml(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function notify(message) {
  state.toast = message;
  render();
  setTimeout(() => { state.toast = ""; render(); }, 3600);
}
function go(page) {
  state.page = page;
  state.toast = "";
  render();
}
function brand() {
  return `<div class="brand-mark"><span>BORA</span><b>NET</b><i>⌁</i></div>`;
}
function header() {
  return `<header class="topbar">${brand()}<button class="logout" data-action="logout" aria-label="Sair da conta">Sair ↗</button></header>`;
}
function nav() {
  const items = [["home","⌂","Início"],["invoices","▤","Faturas"],["release","◉","Liberação"],["support","✆","Suporte"]];
  return `<nav class="bottom-nav">${items.map(([id,icon,label]) => `<button class="${state.page===id?"active":""}" data-page="${id}"><span>${icon}</span>${label}</button>`).join("")}</nav>`;
}
function loginPage() {
  return `<main class="login-wrap">
    <section class="login-hero">${brand()}<p>Bora conectar!</p><div class="signal">◔</div></section>
    <section class="login-card">
      <p class="eyebrow">ÁREA DO CLIENTE</p><h1>Que bom ter você aqui!</h1>
      <p class="muted">Entre para acompanhar sua internet.</p>
      <form id="login-form">
        <label for="cpf">CPF</label><input id="cpf" name="cpf" inputmode="numeric" autocomplete="username" placeholder="Digite seu CPF" maxlength="14" required>
        <label for="password">Senha</label><input id="password" name="password" type="password" autocomplete="current-password" placeholder="Digite sua senha" required>
        <button class="primary full" type="submit">Entrar na minha conta</button>
      </form>
      <p class="tiny">Acesso seguro à sua conta BORA NET.</p>
    </section>
    <p class="footer-note">BORA NET • Bora conectar! <b>🧡</b></p>
  </main>`;
}
function homePage() {
  const c = state.customer || {};
  return `${header()}<main class="content">
    <p class="muted greeting">Olá, ${escapeHtml(c.name || "cliente")} 👋</p><h1>Como podemos ajudar?</h1>
    <section class="plan-card"><div class="plan-top"><span>SEU PLANO</span><span class="status">● ${escapeHtml(c.status || "Ativa")}</span></div>
      <h2>${escapeHtml(c.plan || "Plano contratado")}</h2><div class="plan-bottom"><strong>${money(c.price || 0)}<small>/mês</small></strong><span>Vencimento<br><b>Dia ${escapeHtml(c.dueDay || "--")}</b></span></div>
    </section>
    <h3>Acesso rápido</h3><div class="quick-grid">
      <button class="quick" data-page="invoices"><span>▤</span><b>Minhas faturas</b><small>Boletos e pagamentos</small></button>
      <button class="quick" data-page="pix"><span>▦</span><b>Pagamento Pix</b><small>Copiar código Pix</small></button>
      <button class="quick" data-page="release"><span>◉</span><b>Liberação</b><small>Solicitar atendimento</small></button>
      <button class="quick" data-page="support"><span>✆</span><b>Suporte</b><small>Fale com nossa equipe</small></button>
    </div>
    <section class="help-card"><div><b>Precisando de ajuda?</b><p>Conte com a equipe BORA NET.</p></div><button class="outline" data-page="support">Atendimento</button></section>
  </main>${nav()}`;
}
function invoicesPage() {
  return `${header()}<main class="content"><p class="eyebrow">FINANCEIRO</p><h1>Minhas faturas</h1>
    <section class="invoice-card"><div class="row-between"><b>Fatura de demonstração</b><span class="pill pending">Pendente</span></div><h2>${money(65)}</h2><p class="muted">Vencimento ilustrativo: dia 15</p><button class="primary full" data-page="pix">Ver opções de pagamento</button></section>
    <section class="invoice-card"><div class="row-between"><b>Fatura anterior</b><span class="pill paid">Paga</span></div><h2>${money(65)}</h2><p class="muted">Exemplo de histórico de pagamento</p></section>
    <p class="notice">Os valores e cobranças exibidos nesta versão são exemplos. As faturas reais serão carregadas do sistema da empresa.</p>
  </main>${nav()}`;
}
function pixPage() {
  return `${header()}<main class="content"><p class="eyebrow">PAGAMENTO</p><h1>Pagar com Pix</h1>
    <section class="invoice-card center"><div class="pix-icon">▦</div><p class="muted">Valor ilustrativo</p><h2>${money(65)}</h2><div class="qr-placeholder">QR<br>PIX</div><p class="muted">O QR Code e o código Pix aparecerão aqui quando a integração com o Asaas estiver ativa.</p><button class="primary full" data-action="pix">Copiar código Pix</button></section>
  </main>${nav()}`;
}
function releasePage() {
  return `${header()}<main class="content"><p class="eyebrow">ATENDIMENTO</p><h1>Liberação da internet</h1>
    <section class="feature-card"><div class="feature-icon">◉</div><h2>Precisa liberar sua conexão?</h2><p>Se você já realizou o pagamento, envie uma solicitação para nossa equipe conferir e orientar a liberação.</p><button class="primary full" data-action="whatsapp-release">Solicitar pelo WhatsApp</button><p class="tiny">A liberação não é automática nesta etapa. A equipe precisa confirmar o pagamento.</p></section>
  </main>${nav()}`;
}
function supportPage() {
  return `${header()}<main class="content"><p class="eyebrow">FALE COM A BORA NET</p><h1>Como podemos ajudar?</h1>
    <div class="support-list">${[["Suporte técnico","Problemas com a conexão"],["Financeiro","Faturas, pagamentos e vencimentos"],["Dúvidas","Informações sobre seu plano"],["Outros assuntos","Fale com nosso atendimento"]].map(([a,b])=>`<button class="support-item" data-action="whatsapp-support" data-subject="${a}"><span><b>${a}</b><small>${b}</small></span><strong>›</strong></button>`).join("")}</div>
  </main>${nav()}`;
}
function render() {
  const pages = {login:loginPage,home:homePage,invoices:invoicesPage,pix:pixPage,release:releasePage,support:supportPage};
  app.innerHTML = `${pages[state.page]()}${state.toast ? `<div class="toast" role="status">${escapeHtml(state.toast)}</div>` : ""}`;
}
function openWhatsApp(message) {
  if (!CONFIG.whatsappNumber) {
    notify("Configure o número oficial do WhatsApp da BORA NET antes de publicar.");
    return;
  }
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
app.addEventListener("click", event => {
  const pageButton = event.target.closest("[data-page]");
  if (pageButton) { go(pageButton.dataset.page); return; }
  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;
  const action = actionButton.dataset.action;
  if (action === "logout") { state.customer = null; go("login"); }
  if (action === "pix") notify("O Pix real será disponibilizado após conectar o Asaas.");
  if (action === "whatsapp-release") openWhatsApp("Olá! Sou cliente da BORA NET e gostaria de solicitar a verificação da minha liberação de internet. 🧡");
  if (action === "whatsapp-support") openWhatsApp(`Olá! Gostaria de atendimento sobre: ${actionButton.dataset.subject}. 🧡`);
});
app.addEventListener("submit", async event => {
  if (event.target.id !== "login-form") return;
  event.preventDefault();
  const form = new FormData(event.target);
  const cpf = String(form.get("cpf") || "").replace(/\D/g, "");
  const password = String(form.get("password") || "");
  if (cpf.length !== 11 || !password) { notify("Informe um CPF válido e sua senha."); return; }
  if (CONFIG.demoMode) {
    state.customer = { name: "Cliente demonstração", plan: "Plano de exemplo", price: 65, dueDay: "15", status: "Demonstração" };
    go("home");
    notify("Você entrou no modo de demonstração. Nenhum dado real foi consultado.");
    return;
  }
  if (!CONFIG.apiBaseUrl) { notify("A integração segura ainda não foi configurada."); return; }
  try {
    const response = await fetch(`${CONFIG.apiBaseUrl}/auth/login`, {
      method: "POST", headers: {"Content-Type":"application/json"},
      body: JSON.stringify({cpf, password})
    });
    if (!response.ok) throw new Error("Não foi possível entrar. Confira seus dados.");
    const data = await response.json();
    state.customer = data.customer;
    go("home");
  } catch (error) { notify(error.message || "Falha ao acessar sua conta."); }
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(()=>{}));
}
render();