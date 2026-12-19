import "./style.css";

const app = document.querySelector("#app");
const state = { page: "login", tab: "inicio", cpf: "", password: "", toast: "" };

const logo = `<img class="brand-logo" src="/logo-bora-net.jpeg" alt="BORA NET — Bora conectar!" />`;

function notify(message) {
  state.toast = message;
  render();
  setTimeout(() => {
    state.toast = "";
    const el = document.querySelector(".toast");
    if (el) el.remove();
  }, 2800);
}

function money(value) {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function login() {
  const cpf = state.cpf.replace(/\D/g, "");
  if (cpf.length !== 11 || !state.password.trim()) {
    notify("Informe um CPF com 11 números e uma senha.");
    return;
  }
  state.page = "app";
  state.tab = "inicio";
  render();
}

function logout() {
  state.page = "login";
  state.cpf = "";
  state.password = "";
  render();
}

function go(tab) {
  state.tab = tab;
  render();
}

function loginView() {
  return `
    <main class="login-shell">
      <section class="login-card">
        <div class="logo-wrap">${logo}</div>
        <p class="login-intro">Sua conexão, sempre com você.</p>
        <form id="login-form">
          <label for="cpf">CPF</label>
          <input id="cpf" name="cpf" inputmode="numeric" autocomplete="username" maxlength="14" placeholder="Digite seu CPF" value="${state.cpf}" />
          <label for="password">Senha</label>
          <input id="password" name="password" type="password" autocomplete="current-password" placeholder="Digite sua senha" value="${state.password}" />
          <button class="primary-btn" type="submit">Entrar na minha conta</button>
        </form>
        <button class="text-btn" id="forgot">Esqueci minha senha</button>
        <div class="login-help">Ainda não é cliente? <strong>Fale com a BORA NET</strong></div>
      </section>
      <p class="copyright">© ${new Date().getFullYear()} BORA NET • Bora conectar!</p>
    </main>`;
}

function header() {
  return `<header class="topbar">
    <div class="top-logo">${logo}</div>
    <button class="exit-btn" id="logout" aria-label="Sair">Sair</button>
  </header>`;
}

function home() {
  return `<section class="welcome"><span class="eyebrow">ÁREA DO CLIENTE</span><h1>Olá, Anderson! 👋</h1><p>Que bom ter você conectado com a BORA NET.</p></section>
    <section class="plan-card">
      <div class="plan-head"><span>SEU PLANO</span><span class="status"><i></i> Ativo</span></div>
      <h2>200 Mega</h2><p class="plan-price">${money(65)} <small>/ mês</small></p>
      <div class="plan-foot"><span>Vencimento</span><strong>Dia 15</strong></div>
    </section>
    <div class="section-title"><h2>O que você precisa?</h2></div>
    <div class="quick-grid">
      <button class="quick-card" data-tab="faturas"><span class="quick-icon">▤</span><b>Minhas faturas</b><small>Consulte seus pagamentos</small></button>
      <button class="quick-card" data-tab="pix"><span class="quick-icon">◇</span><b>Pagar com Pix</b><small>Veja as opções de pagamento</small></button>
      <button class="quick-card" data-tab="liberacao"><span class="quick-icon">↗</span><b>Liberação</b><small>Solicite ajuda para reconectar</small></button>
      <button class="quick-card" data-tab="suporte"><span class="quick-icon">☏</span><b>Suporte técnico</b><small>Fale com nossa equipe</small></button>
    </div>
    <div class="notice"><strong>🧡 Conte com a gente!</strong><p>Precisou? A BORA NET está aqui para ajudar.</p></div>`;
}

function invoices() {
  return `<div class="page-heading"><span class="eyebrow">FINANCEIRO</span><h1>Minhas faturas</h1><p>Acompanhe suas cobranças.</p></div>
    <article class="invoice"><div><b>Dezembro de 2026</b><small>Vencimento: 15/12/2026</small></div><div class="right"><strong>${money(65)}</strong><span class="pill pending">Em aberto (demonstração)</span></div></article>
    <article class="invoice"><div><b>Novembro de 2026</b><small>Vencimento: 15/11/2026</small></div><div class="right"><strong>${money(65)}</strong><span class="pill paid">Pago (exemplo)</span></div></article>
    <p class="demo-note">Valores e faturas ilustrativos. A consulta real será conectada ao MK-Auth.</p>`;
}

function pix() {
  return `<div class="page-heading"><span class="eyebrow">PAGAMENTO</span><h1>Pagamento via Pix</h1><p>Uma forma prática de manter sua conexão ativa.</p></div>
    <div class="pix-card"><div class="pix-symbol">◇</div><h2>Pix BORA NET</h2><p>Na versão conectada, aqui aparecerá o QR Code e o código Pix da sua fatura.</p><button class="primary-btn" id="pix-help">Solicitar Pix pelo WhatsApp</button></div>
    <p class="demo-note">Esta tela é uma prévia. Nenhum pagamento será realizado por aqui ainda.</p>`;
}

function release() {
  return `<div class="page-heading"><span class="eyebrow">ATENDIMENTO</span><h1>Liberação de internet</h1><p>Está sem conexão e precisa de ajuda?</p></div>
    <div class="support-card"><div class="big-icon">↗</div><h2>Vamos verificar sua conexão</h2><p>Envie uma solicitação para nossa equipe conferir sua situação e orientar a liberação.</p><button class="primary-btn" id="release-help">Solicitar liberação</button></div>
    <p class="demo-note">A solicitação será encaminhada à equipe. A liberação automática depende da integração e confirmação do pagamento.</p>`;
}

function support() {
  return `<div class="page-heading"><span class="eyebrow">ESTAMOS AQUI</span><h1>Fale com a BORA NET</h1><p>Escolha o atendimento que precisa.</p></div>
    <div class="support-list">
      <button class="support-row" id="technical"><span class="quick-icon">⌁</span><span><b>Suporte técnico</b><small>Internet lenta, sem sinal ou instabilidade</small></span><span>›</span></button>
      <button class="support-row" id="financial"><span class="quick-icon">R$</span><span><b>Financeiro</b><small>Faturas, pagamentos e vencimentos</small></span><span>›</span></button>
      <button class="support-row" id="general"><span class="quick-icon">☏</span><span><b>Outros assuntos</b><small>Dúvidas e informações</small></span><span>›</span></button>
    </div>`;
}

function content() {
  if (state.tab === "inicio") return home();
  if (state.tab === "faturas") return invoices();
  if (state.tab === "pix") return pix();
  if (state.tab === "liberacao") return release();
  return support();
}

function appView() {
  const tabs = [["inicio","⌂","Início"],["faturas","▤","Faturas"],["pix","◇","Pix"],["suporte","☏","Suporte"]];
  return `${header()}<main class="app-main">${content()}</main>
    <nav class="bottom-nav">${tabs.map(([id,icon,label]) => `<button data-tab="${id}" class="${state.tab===id?"active":""}"><span>${icon}</span>${label}</button>`).join("")}</nav>`;
}

function whatsapp(message) {
  const number = ""; // Preencher com o WhatsApp oficial da empresa quando confirmado.
  if (!number) {
    notify("O WhatsApp oficial ainda precisa ser configurado.");
    return;
  }
  window.open(`https://wa.me/${number}?text=${encodeURIComponent(message)}`, "_blank");
}

function render() {
  app.innerHTML = `${state.page === "login" ? loginView() : appView()}${state.toast ? `<div class="toast">${state.toast}</div>` : ""}`;
  document.querySelector("#login-form")?.addEventListener("submit", e => {
    e.preventDefault();
    state.cpf = document.querySelector("#cpf").value;
    state.password = document.querySelector("#password").value;
    login();
  });
  document.querySelector("#cpf")?.addEventListener("input", e => state.cpf = e.target.value);
  document.querySelector("#password")?.addEventListener("input", e => state.password = e.target.value);
  document.querySelector("#forgot")?.addEventListener("click", () => notify("A recuperação de senha será habilitada na versão integrada."));
  document.querySelector("#logout")?.addEventListener("click", logout);
  document.querySelectorAll("[data-tab]").forEach(el => el.addEventListener("click", () => go(el.dataset.tab)));
  document.querySelector("#pix-help")?.addEventListener("click", () => whatsapp("Olá! Gostaria de solicitar o Pix da minha fatura BORA NET."));
  document.querySelector("#release-help")?.addEventListener("click", () => whatsapp("Olá! Sou cliente BORA NET e gostaria de solicitar uma verificação para liberação da internet."));
  document.querySelector("#technical")?.addEventListener("click", () => whatsapp("Olá! Preciso de suporte técnico da BORA NET."));
  document.querySelector("#financial")?.addEventListener("click", () => whatsapp("Olá! Preciso de atendimento financeiro da BORA NET."));
  document.querySelector("#general")?.addEventListener("click", () => whatsapp("Olá! Tenho uma dúvida e gostaria de atendimento da BORA NET."));
}

render();