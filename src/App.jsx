import { useState, useEffect } from "react";
import {
  ArrowRight, Check, Moon, Sun, Menu, X, Mail, Phone,
  Sparkles, Star, ChevronRight, BadgeCheck
} from "lucide-react";

/**
 * LMED – Soluções Digitais (versão azul com dark mode)
 * - Sem TypeScript, pronto para Vite (React)
 * - Sem bibliotecas de UI externas; usa apenas Tailwind (se houver) e CSS inline
 * - Altere os links de contato abaixo com seus dados
 */

// ====== CONTATOS ======
const WHATSAPP_LINK =
  "https://wa.me/5551985214736?text=Ol%C3%A1!%20Vim%20pelo%20site%20da%20LMED%20e%20quero%20um%20or%C3%A7amento.";
const EMAIL_LINK =
  "mailto:lmsantosqi@gmail.com?subject=Or%C3%A7amento%20-%20LMED%20Solu%C3%A7%C3%B5es%20Digitais";
const PROPOSTA_URL = "/Proposta_LMED.pdf";
// coloque isso no topo do arquivo App.jsx (fora do return)
const WA_NUMBER = "5551999999999"; // troque para o seu número com DDI e DDD

const handleFormSubmit = (e) => {
  // NÃO vamos dar preventDefault — deixamos o FormSubmit enviar normalmente
  const nome = e.target.elements['nome']?.value?.trim();
  const texto = `Olá${nome ? `, sou ${nome}` : ""}! Acabei de enviar uma mensagem pelo site LMED.`;

  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(texto)}`;

  // pequeno atraso para evitar bloqueio de popup e permitir o POST para o FormSubmit
  setTimeout(() => {
    window.open(url, "_blank");
  }, 700);
};

export default function App() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(() => {
  const saved = localStorage.getItem('lmed:dark');
  return saved !== null ? JSON.parse(saved) : true; // padrão escuro
});



  const themeVars = dark
    ? {
        "--bg": "#0b1220",
        "--card": "#0f1a2b",
        "--muted": "#0c1626",
        "--text": "#e5e7eb",
        "--text-muted": "#a1acc6",
        "--primary": "#3b82f6",
        "--ring": "rgba(59,130,246,0.35)",
      }
    : {
        "--bg": "#ffffff",
        "--card": "#ffffff",
        "--muted": "#f1f5f9",
        "--text": "#0f172a",
        "--text-muted": "#475569",
        "--primary": "#0ea5e9",
        "--ring": "rgba(14,165,233,0.35)",
      };
      useEffect(() => {
  document.documentElement.classList.toggle('dark', dark);
  localStorage.setItem('lmed:dark', JSON.stringify(dark));
}, [dark]);


  const Anchor = ({ to, label }) => (
    <button
      onClick={() => {
        const el = document.getElementById(to);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        setOpen(false);
      }}
      className="text-sm font-medium"
      style={{ color: "var(--text-muted)" }}
      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text)")}
      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
    >
      {label}
    </button>
  );

  return (
    <div style={{ ...themeVars, background: "var(--bg)", color: "var(--text)" }}>
      <style>{`
        /* ===== Reset e largura segura ===== */
html, body, #root {
  margin: 0;
  padding: 0;
  max-width: 100%;
  overflow-x: hidden;    /* corta qualquer transbordo lateral */
}

* { box-sizing: border-box; }

/* Garante container fluido sem estourar a largura */
.container {
  width: min(1152px, 100%);
  margin: 0 auto;
  padding-inline: 16px;
}

/* Evita que sombras ou grids “vazem” lateralmente */
header, section, footer {
  overflow-x: clip;      /* ou hidden, se preferir */
}
        .card{background:var(--card);border:1px solid rgba(148,163,184,.15);border-radius:18px}
        .muted{background:var(--muted)}
        .muted-text{color:var(--text-muted)}
        .btn{display:inline-flex;align-items:center;gap:.5rem;padding:.65rem 1rem;border-radius:14px;font-weight:600}
        .btn-solid{background:var(--primary);color:#fff;box-shadow:0 6px 30px var(--ring)}
        .btn-solid:hover{filter:brightness(.95)}
        .btn-outline{border:1px solid var(--primary);color:var(--primary)}
        .btn-outline:hover{background:rgba(14,165,233,.08)}
        .container{max-width:1152px;margin:0 auto;padding:0 1rem}
        .section{padding:4rem 0}
        @media (min-width:768px){.grid-2{display:grid;grid-template-columns:1fr 1fr;gap:2.5rem}}
        /* === Correção final de overflow lateral === */
body {
  overflow-x: hidden !important;
}

#root {
  width: 100% !important;
}

main, header, footer, section, div {
  max-width: 100vw;
  overflow-x: clip;
}

      `}</style>

      {/* NAVBAR */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          borderBottom: "1px solid rgba(148,163,184,.2)",
          backdropFilter: "blur(6px)",
          background: "color-mix(in srgb, var(--bg) 85%, transparent)",
        }}
      >
        <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ height: 36, width: 36, borderRadius: 14, display: "grid", placeContent: "center", background: "rgba(14,165,233,.12)" }}>
              <BadgeCheck size={18} style={{ color: "var(--primary)" }} />
            </div>
            <span style={{ fontWeight: 600 }}>LMED — Soluções Digitais</span>
          </div>

          <nav className="hide-on-mobile" style={{ display: "none", gap: 24 }}
               >
            <Anchor to="hero" label="Início" />
            <Anchor to="servicos" label="Serviços" />
            <Anchor to="projetos" label="Projetos" />
            <Anchor to="sobre" label="Sobre" />
            <Anchor to="contato" label="Contato" />
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button className="btn btn-outline" onClick={() => setDark((d) => !d)} aria-label="Alternar tema">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
              {dark ? "Claro" : "Escuro"}
            </button>
            <button className="btn btn-solid hide-on-mobile" onClick={() => window.open(WHATSAPP_LINK, "_blank")}>WhatsApp</button>
            <button className="btn btn-outline show-on-mobile" onClick={() => setOpen((o) => !o)} aria-label="Menu">
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* estilos de responsividade simples */}
        <style>{`
          @media (min-width: 768px){
            .hide-on-mobile{display:flex !important}
            .show-on-mobile{display:none !important}
          }
        `}</style>

        {open && (
          <div style={{ borderTop: "1px solid rgba(148,163,184,.2)" }}>
            <div className="container" style={{ padding: "12px 16px", display: "grid", gap: 12 }}>
              <Anchor to="hero" label="Início" />
              <Anchor to="servicos" label="Serviços" />
              <Anchor to="projetos" label="Projetos" />
              <Anchor to="sobre" label="Sobre" />
              <Anchor to="contato" label="Contato" />
              <div style={{ display: "flex", gap: 12, paddingTop: 8 }}>
                <button className="btn btn-solid" style={{ flex: 1 }} onClick={() => window.open(WHATSAPP_LINK, "_blank")}>WhatsApp</button>
                <button className="btn btn-outline" style={{ flex: 1 }} onClick={() => (window.location.href = EMAIL_LINK)}>E-mail</button>
              </div>
            </div>
          </div>
        )}
      </header>
     {/* === CTA WhatsApp + Proposta === */}
<section className="section" id="cta">
  <div
    className="container"
    style={{
      display: "flex",
      gap: "14px",
      flexWrap: "wrap",
      justifyContent: "center",
      alignItems: "center",
      marginTop: "1rem",
      marginBottom: "-1rem",
    }}
  >
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-solid"
    >
      💬 Falar no WhatsApp
    </a>

    <a
      href={PROPOSTA_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-outline"
    >
      📄 Ver Proposta Comercial
    </a>
  </div>
</section>


      {/* HERO */}
      <section id="hero" className="section" style={{ position: "relative", overflow: "hidden" }}>
        <div
          style={{
            position: "absolute",
            inset: 0,
            zIndex: -1,
            background:
              "radial-gradient(1200px 500px at 10% 0%, rgba(14,165,233,.25), transparent 60%), radial-gradient(1000px 500px at 90% 0%, rgba(59,130,246,.20), transparent 60%)",
          }}
        />
        <div className="container grid-2">
          <div>
            <span className="muted-text" style={{ border: "1px solid rgba(148,163,184,.3)", padding: "6px 12px", borderRadius: 999, display: "inline-flex", gap: 8, alignItems: "center", fontSize: 12 }}>
              <Sparkles size={14} /> Elegante • Corporativo • Performance
            </span>
            <h1 style={{ marginTop: 12, fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, lineHeight: 1.15 }}>
              Sites, automações e identidades <span style={{ color: "var(--primary)" }}>que vendem mais</span>.
            </h1>
            <p className="muted-text" style={{ marginTop: 14, fontSize: 16, maxWidth: 620 }}>
              LMED — Soluções Digitais: design impecável, código enxuto e automação que trabalha 24h por você.
            </p>
            <div style={{ marginTop: 18, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button className="btn btn-solid" onClick={() => window.open(WHATSAPP_LINK, "_blank")}>
                Falar no WhatsApp <ArrowRight size={16} />
              </button>
              <button className="btn btn-outline" onClick={() => (window.location.href = EMAIL_LINK)}>
                Solicitar proposta
              </button>
            </div>
            <div className="muted-text" style={{ marginTop: 16, display: "flex", gap: 16, fontSize: 14 }}>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Star size={16} /> Atendimento humano</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Check size={16} /> Prazo e escopo claros</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}><Check size={16} /> Suporte pós-entrega</span>
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", inset: -24, borderRadius: 24, filter: "blur(40px)", background: "rgba(14,165,233,.15)" }} />
            <div className="card" style={{ position: "relative", padding: 16, boxShadow: "0 20px 60px rgba(2,6,23,.3)" }}>
              <h3 style={{ fontWeight: 700, marginBottom: 12 }}>Pacotes rápidos e transparentes</h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12 }}>
                <PriceCard title="Site Profissional" price="R$ 700" points={["Até 5 páginas", "Rápido e responsivo", "Claro/Escuro", "SEO básico"]} />
                <PriceCard title="Automação WhatsApp" price="R$ 500" points={["Fluxos prontos", "Leads em planilha", "Catálogo e orçamento", "Vídeo guia"]} />
                <PriceCard title="Logo & Identidade" price="R$ 350" points={["Logo em alta", "Kit social", "Paleta e tipografia", "SVG/PNG"]} />
              </div>
              <button
                className="btn btn-outline"
                style={{ width: "100%", marginTop: 12 }}
                onClick={() => document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" })}
              >
                Ver todos os serviços <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section id="servicos" className="section">
        <div className="container">
          <h2 style={{ fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 700 }}>Serviços</h2>
          <p className="muted-text" style={{ marginTop: 8, maxWidth: 640 }}>
            Soluções focadas em negócio: cada entrega combina estética, velocidade e conversão.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, marginTop: 20 }}>
            <ServiceCard badge="Website" title="Site moderno e responsivo"
              desc="Seu cartão de visitas premium. Layout elegante, performance e SEO prontos para ranquear."
              bullets={["Até 5 páginas", "Landing de conversão", "Formulários e integrações", "Hospedagem orientada"]}
              cta="Solicitar orçamento" />
            <ServiceCard badge="Automação" title="Bot e planilhas inteligentes"
              desc="Automatize fluxos e decisões. Leads no Sheets, funil de vendas e disparos comerciais."
              bullets={["KPIs visuais", "Captura em WhatsApp", "ETL simples", "Vídeo de uso incluso"]}
              cta="Quero automação" />
            <ServiceCard badge="Identidade" title="Logo e kit de marca"
              desc="Identidade corporativa limpa, confiável e memorável."
              bullets={["Logo + variações", "Paleta/Tipografia", "Kit redes sociais", "Arquivos editáveis"]}
              cta="Criar minha marca" />
            <ServiceCard badge="Suporte" title="Plano mensal de evolução"
              desc="Pequenas melhorias, monitoramento e relatórios mensais."
              bullets={["Troca de textos", "Atualização de produtos", "Relatório de leads", "Sugestões de campanha"]}
              cta="Assinar suporte" />
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="section" style={{ borderTop: "1px solid rgba(148,163,184,.2)" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 700 }}>Projetos em destaque</h2>
          <p className="muted-text" style={{ marginTop: 8, maxWidth: 640 }}>
            Exemplos do padrão LMED. Substitua pelas imagens reais dos seus primeiros clientes.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, marginTop: 20 }}>
            {[1, 2, 3].map((i) => (
              <div key={i} className="card" style={{ overflow: "hidden" }}>
                <div className="muted" style={{ aspectRatio: "16 / 9" }} />
                <div style={{ padding: 16 }}>
                  <h3 style={{ fontWeight: 600 }}>Projeto {i}</h3>
                  <p className="muted-text" style={{ marginTop: 6, fontSize: 14 }}>
                    Landing page elegante com foco em conversão e carregamento rápido.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="section" style={{ borderTop: "1px solid rgba(148,163,184,.2)" }}>
        <div className="container" style={{ display: "grid", gap: 24 }}>
          <div>
            <h2 style={{ fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 700 }}>Sobre a LMED</h2>
            <p className="muted-text" style={{ marginTop: 12, maxWidth: 720 }}>
              Sou Leonardo Medeiros. Desenvolvo soluções digitais com foco em estética corporativa, performance e resultado.
              Cada projeto começa com estratégia e termina com um ativo que gera vendas.
            </p>
            <ul style={{ display: "grid", gap: 10, gridTemplateColumns: "1fr 1fr", marginTop: 18 }}>
              {[
                "Design elegante e objetivo",
                "Código limpo e otimizado",
                "Prazos realistas e cumpridos",
                "Suporte e evolução contínua",
              ].map((t) => (
                <li key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14 }}>
                  <Check size={16} style={{ color: "var(--primary)" }} /> {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="card" style={{ padding: 16 }}>
            <h3 style={{ fontWeight: 700 }}>Pacote Corporativo</h3>
            <div style={{ marginTop: 10, display: "grid", gap: 8, fontSize: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Check size={16} style={{ color: "var(--primary)" }} /> Site 1–5 páginas</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Check size={16} style={{ color: "var(--primary)" }} /> Identidade visual básica</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}><Check size={16} style={{ color: "var(--primary)" }} /> Automação simples (lead → WhatsApp)</div>
              <div style={{ paddingTop: 6, fontWeight: 600 }}>A partir de <span style={{ color: "var(--primary)" }}>R$ 1.290</span></div>
            </div>
            <button className="btn btn-solid" style={{ width: "100%", marginTop: 12 }} onClick={() => window.open(WHATSAPP_LINK, "_blank")}>
              Conversar agora <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="section" style={{ borderTop: "1px solid rgba(148,163,184,.2)" }}>
        <div className="container">
          <h2 style={{ fontSize: "clamp(22px, 3vw, 36px)", fontWeight: 700 }}>Vamos conversar</h2>
          <p className="muted-text" style={{ marginTop: 8, maxWidth: 640 }}>
            Escolha o melhor canal e receba uma proposta objetiva em poucas horas.
          </p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 16, marginTop: 16 }}>
            <div className="card" style={{ padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ height: 40, width: 40, borderRadius: 999, display: "grid", placeContent: "center", background: "rgba(16,185,129,.12)" }}>
                  <Phone size={18} style={{ color: "#10b981" }} />
                </div>
                <h3 style={{ fontWeight: 600 }}>WhatsApp</h3>
              </div>
              <p className="muted-text" style={{ fontSize: 14 }}>Atendimento rápido, envio de portfólio e proposta.</p>
              <button className="btn btn-solid" style={{ width: "100%", marginTop: 10 }} onClick={() => window.open(WHATSAPP_LINK, "_blank")}>
                Abrir WhatsApp
              </button>
            </div>

            <div className="card" style={{ padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                <div style={{ height: 40, width: 40, borderRadius: 999, display: "grid", placeContent: "center", background: "rgba(59,130,246,.12)" }}>
                  <Mail size={18} style={{ color: "#3b82f6" }} />
                </div>
                <h3 style={{ fontWeight: 600 }}>E-mail</h3>
              </div>
              <p className="muted-text" style={{ fontSize: 14 }}>Envie o briefing e receba orçamento formal.</p>
              <button className="btn btn-outline" style={{ width: "100%", marginTop: 10 }} onClick={() => (window.location.href = EMAIL_LINK)}>
                Enviar e-mail
              </button>
            </div>
          </div>
        </div>
      </section>

<section className="section" id="contato">
  <div className="container" style={{ textAlign: "center" }}>
    <h2>Fale com a LMED</h2>
    <p>Preencha o formulário abaixo e receba retorno automático via WhatsApp ou e-mail 📩</p>

    <form 
      onSubmit={handleFormSubmit}
      action="https://formsubmit.co/lmsantosqi@gmail.com" 
      method="POST" 
      style={{ display: "grid", gap: "12px", maxWidth: "500px", margin: "2rem auto" }}
    >
      <input type="text" name="nome" placeholder="Seu nome" required style={{ padding: "12px" }} />
      <input type="email" name="email" placeholder="Seu e-mail" required style={{ padding: "12px" }} />
      <textarea name="mensagem" placeholder="Sua mensagem" rows="5" required style={{ padding: "12px" }}></textarea>
      
      <input type="hidden" name="_subject" value="Novo contato pelo site LMED" />
      <input type="hidden" name="_next" value="https://lmed-site.vercel.app/obrigado.html" />
      <input type="hidden" name="_autoresponse" value="Olá! 👋 Recebemos sua mensagem e entraremos em contato em breve. — LMED Soluções Digitais" />

      
      <button className="btn btn-solid" type="submit">Enviar mensagem</button>
    </form>
  </div>
</section>


      {/* RODAPÉ */}
      <footer style={{ borderTop: "1px solid rgba(148,163,184,.2)" }}>
        <div className="container" style={{ padding: "28px 16px", display: "flex", flexDirection: "column", gap: 12 }}>
          <p className="muted-text">© {new Date().getFullYear()} LMED — Soluções Digitais. Todos os direitos reservados.</p>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="#servicos" style={{ textDecoration: "underline" }}>Serviços</a>
            <a href="#projetos" style={{ textDecoration: "underline" }}>Projetos</a>
            <a href="#contato" style={{ textDecoration: "underline" }}>Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PriceCard({ title, price, points }) {
  return (
    <div className="card" style={{ borderRadius: 16, padding: 16 }}>
      <h4 style={{ fontWeight: 600 }}>{title}</h4>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>{price}</div>
      <ul className="muted-text" style={{ marginTop: 10, display: "grid", gap: 8, fontSize: 14 }}>
        {points.map((p) => (
          <li key={p} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Check size={16} style={{ color: "var(--primary)" }} /> {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

function ServiceCard({ badge, title, desc, bullets, cta }) {
  return (
    <div className="card" style={{ borderRadius: 16, padding: 16 }}>
      <div className="muted-text" style={{ fontSize: 12 }}>
        <span style={{ border: "1px solid rgba(148,163,184,.3)", padding: "2px 8px", borderRadius: 999 }}>{badge}</span>
      </div>
      <h3 style={{ marginTop: 6, fontWeight: 700 }}>{title}</h3>
      <p className="muted-text" style={{ marginTop: 6, fontSize: 14 }}>{desc}</p>
      <ul style={{ display: "grid", gap: 8, marginTop: 10, fontSize: 14 }}>
        {bullets.map((b) => (
          <li key={b} style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <Check size={16} style={{ color: "var(--primary)" }} /> {b}
          </li>
        ))}
      </ul>
      <button className="btn btn-solid" style={{ marginTop: 12 }} onClick={() => window.open(WHATSAPP_LINK, "_blank")}>{cta}</button>
    </div>
  );
}
