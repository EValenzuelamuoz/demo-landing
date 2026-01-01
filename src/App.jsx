import { useMemo, useState } from "react";

const WHATSAPP_NUMBER = "56955309296"; // <-- cambia esto (sin +)
const WHATSAPP_TEXT = encodeURIComponent(
  "Hola! Vi tu demo y me interesa una landing para mi negocio. ¿Me cuentas cómo funciona?"
);

const waLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_TEXT}`;

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark fixed-top navbar-blur">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#top">
          <i className="bi bi-lightning-charge-fill me-2"></i>
          LandingExpress
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#nav"
          aria-controls="nav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="nav">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            <li className="nav-item">
              <a className="nav-link" href="#beneficios">
                Beneficios
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#como-funciona">
                Cómo funciona
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#ejemplos">
                Ejemplos
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#faq">
                FAQ
              </a>
            </li>
            <li className="nav-item ms-lg-2">
              <a className="btn btn-primary btn-sm btn-glow" href="#contacto">
                Quiero consultas
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <header id="top" className="hero">
      <div className="container">
        <div className="row align-items-center g-4">
          <div className="col-lg-7">
            <span className="badge badge-soft rounded-pill px-3 py-2 mb-3">
              <i className="bi bi-stars me-2"></i>
              Demo general · React + Vite + Bootstrap
            </span>

            <h1 className="display-5 fw-bold lh-sm">
              Consigue más clientes con una{" "}
              <span className="text-info">landing</span> simple y efectiva
            </h1>

            <p className="lead small-muted mt-3">
              Una página clara que explica tu servicio y permite que te contacten
              directo por WhatsApp o formulario. Sin webs complejas.
            </p>

            <div className="d-flex flex-wrap gap-2 mt-4">
              <a className="btn btn-primary btn-lg btn-glow" href="#contacto">
                Quiero recibir consultas <i className="bi bi-arrow-right ms-2"></i>
              </a>
              <a className="btn btn-outline-light btn-lg" href={waLink} target="_blank" rel="noreferrer">
                Hablar por WhatsApp <i className="bi bi-whatsapp ms-2"></i>
              </a>
            </div>

            <div className="d-flex flex-wrap gap-3 mt-4 small-muted">
              <div><i className="bi bi-phone me-2"></i>100% responsive</div>
              <div><i className="bi bi-lightning me-2"></i>Entrega en 72h</div>
              <div><i className="bi bi-shield-check me-2"></i>Simple y profesional</div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="p-4 hero-card">
              <h5 className="fw-semibold mb-3">Lo que incluye esta landing</h5>
              <ul className="list-unstyled mb-0">
                {[
                  "Mensaje claro (copy optimizado)",
                  "Botón directo a WhatsApp",
                  "Formulario de contacto",
                  "Secciones: beneficios, proceso, FAQ",
                  "Entrega lista para publicar (Vercel/Netlify)",
                ].map((x) => (
                  <li key={x} className="d-flex align-items-start mb-2">
                    <i className="bi bi-check2-circle text-success me-2 mt-1"></i>
                    <span>{x}</span>
                  </li>
                ))}
              </ul>

              <hr className="hr-soft my-4" />

              <div className="d-flex align-items-center justify-content-between">
                <div>
                  <div className="small-muted">Modalidad</div>
                  <div className="fw-semibold">50% inicio · 50% entrega</div>
                </div>
                <a className="btn btn-outline-light btn-sm" href="#contacto">
                  Ver contacto
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function Feature({ icon, title, text }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="glass-card p-4 h-100">
        <div className="icon-pill mb-3">
          <i className={`bi ${icon}`}></i>
        </div>
        <h5 className="fw-semibold">{title}</h5>
        <p className="small-muted mb-0">{text}</p>
      </div>
    </div>
  );
}

function Benefits() {
  return (
    <section id="beneficios" className="section">
      <div className="container">
        <div className="d-flex align-items-end justify-content-between flex-wrap gap-2 mb-4">
          <div>
            <h2 className="section-title fw-bold mb-1">Beneficios</h2>
            <div className="small-muted">Diseñada para convertir visitas en consultas.</div>
          </div>
          <a className="btn btn-outline-light btn-sm" href="#contacto">
            Quiero la mía <i className="bi bi-arrow-right ms-2"></i>
          </a>
        </div>

        <div className="row g-3">
          <Feature
            icon="bi-chat-dots"
            title="Contacto inmediato"
            text="Botón WhatsApp y formulario para que te escriban sin fricción."
          />
          <Feature
            icon="bi-pencil-square"
            title="Copy claro"
            text="Texto pensado para explicar valor y resolver dudas en segundos."
          />
          <Feature
            icon="bi-phone"
            title="Perfecta en celular"
            text="La mayoría llega desde móvil: optimizada para eso."
          />
          <Feature
            icon="bi-speedometer2"
            title="Rápida y liviana"
            text="Carga veloz para no perder clientes por espera."
          />
          <Feature
            icon="bi-layout-text-window"
            title="Estructura que vende"
            text="Beneficios, proceso, ejemplos y FAQ en una sola página."
          />
          <Feature
            icon="bi-rocket-takeoff"
            title="Lista en 72h"
            text="Entrega rápida para que empieces a recibir consultas pronto."
          />
        </div>
      </div>
    </section>
  );
}

function Step({ n, title, text }) {
  return (
    <div className="col-lg-4">
      <div className="glass-card p-4 h-100">
        <div className="d-flex align-items-center gap-3 mb-2">
          <span className="badge bg-info text-dark rounded-pill px-3 py-2">Paso {n}</span>
          <h5 className="mb-0 fw-semibold">{title}</h5>
        </div>
        <p className="small-muted mb-0">{text}</p>
      </div>
    </div>
  );
}

function HowItWorks() {
  return (
    <section id="como-funciona" className="section">
      <div className="container">
        <h2 className="section-title fw-bold mb-1">Cómo funciona</h2>
        <div className="small-muted mb-4">
          Proceso simple: tú me das la info y yo te entrego la landing lista.
        </div>

        <div className="row g-3">
          <Step n="1" title="Info rápida" text="Nombre del negocio, servicio, zona, fotos (si tienes) y contacto." />
          <Step n="2" title="Diseño + texto" text="Armo la landing con estructura y copy optimizado para consultas." />
          <Step n="3" title="Entrega y ajustes" text="Publicación en Vercel/Netlify + 1 ronda de ajustes básicos." />
        </div>
      </div>
    </section>
  );
}

function ExampleCard({ title, bullets }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="glass-card p-4 h-100">
        <h5 className="fw-semibold">{title}</h5>
        <ul className="small-muted mb-0">
          {bullets.map((b) => (
            <li key={b}>{b}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function Examples() {
  return (
    <section id="ejemplos" className="section">
      <div className="container">
        <div className="d-flex align-items-end justify-content-between flex-wrap gap-2 mb-4">
          <div>
            <h2 className="section-title fw-bold mb-1">Ejemplos de uso</h2>
            <div className="small-muted">Esto se adapta a cualquier rubro.</div>
          </div>
        </div>

        <div className="row g-3">
          <ExampleCard
            title="Servicios (a domicilio o local)"
            bullets={["Masajes, estética, técnicos, limpieza", "Agenda por WhatsApp", "Zona + horarios + CTA"]}
          />
          <ExampleCard
            title="Profesionales"
            bullets={["Psicólogos, abogados, contadores", "Presentación + especialidad", "Formulario y contacto"]}
          />
          <ExampleCard
            title="Pymes"
            bullets={["Taller, tienda, emprendimiento", "Servicios destacados", "Derivación rápida a WhatsApp"]}
          />
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = useMemo(
    () => [
      {
        q: "¿Esto sirve si mi negocio es de cualquier rubro?",
        a: "Sí. Esta es una base general. Se adapta cambiando texto, imágenes y llamada a la acción.",
      },
      {
        q: "¿Necesito dominio o hosting?",
        a: "No al inicio. Se puede publicar gratis en Vercel/Netlify. Si quieres dominio, se agrega después.",
      },
      {
        q: "¿Qué es Vercel o Netlify?",
        a: "Son plataformas confiables donde se publica la página para que esté online. Funcionan como el hosting del sitio. No tienen costo para este tipo de páginas, son rápidas y seguras, y no requieren configuración técnica del cliente. Más adelante se puede conectar un dominio propio sin problemas.",
      },
      {
        q: "¿Qué necesito entregarte para empezar?",
        a: "Nombre del negocio, qué ofreces, zona/ciudad, WhatsApp y 2–5 fotos (si tienes).",
      },
      {
        q: "¿Cuánto demoras?",
        a: "La base puede estar en 24h. Entrega final típica: 48–72h con ajustes.",
      },
    ],
    []
  );

  return (
    <section id="faq" className="section">
      <div className="container">
        <h2 className="section-title fw-bold mb-1">FAQ</h2>
        <div className="small-muted mb-4">Respuestas rápidas para que el cliente no se pierda.</div>

        <div className="accordion" id="faqAcc">
          {items.map((it, idx) => (
            <div className="accordion-item bg-transparent border-0 mb-2" key={it.q}>
              <div className="glass-card p-0">
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${idx === 0 ? "" : "collapsed"} bg-transparent text-light`}
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target={`#c${idx}`}
                    aria-expanded={idx === 0 ? "true" : "false"}
                    aria-controls={`c${idx}`}
                    style={{ borderRadius: 18 }}
                  >
                    {it.q}
                  </button>
                </h2>
                <div
                  id={`c${idx}`}
                  className={`accordion-collapse collapse ${idx === 0 ? "show" : ""}`}
                  data-bs-parent="#faqAcc"
                >
                  <div className="accordion-body small-muted">{it.a}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", business: "", service: "", city: "", whatsapp: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();

    // Demo: en vez de backend, abrimos WhatsApp con el texto.
    const text = encodeURIComponent(
      `Hola! Quiero una landing.\n\nNombre: ${form.name}\nNegocio: ${form.business}\nServicio: ${form.service}\nCiudad: ${form.city}\nWhatsApp: ${form.whatsapp}\nMensaje: ${form.message}`
    );

    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <section id="contacto" className="section">
      <div className="container">
        <div className="row g-4 align-items-stretch">
          <div className="col-lg-5">
            <div className="glass-card p-4 h-100">
              <h3 className="fw-bold mb-2">Pide tu demo adaptada</h3>
              <p className="small-muted mb-4">
                Completa esto y te respondo por WhatsApp. (Es demo: no guarda datos en servidor.)
              </p>

              <div className="d-flex flex-column gap-3">
                <a className="btn btn-success btn-lg" href={waLink} target="_blank" rel="noreferrer">
                  Hablar por WhatsApp <i className="bi bi-whatsapp ms-2"></i>
                </a>

                <div className="glass-card p-3">
                  <div className="fw-semibold mb-1">Qué necesitas enviar</div>
                  <div className="small-muted">
                    Nombre del negocio, qué ofreces, ciudad y tu WhatsApp. Con eso te armo el diseño base.
                  </div>
                </div>

                <div className="small-muted">
                  <i className="bi bi-lock me-2"></i>
                  No publicas precios acá. Solo muestra el demo y convierte interesados en mensajes.
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="glass-card p-4 h-100">
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <h4 className="fw-bold mb-0">Formulario (demo)</h4>
                {sent ? <span className="badge bg-success">Enviado a WhatsApp</span> : <span className="badge bg-secondary">Listo</span>}
              </div>

              <form className="row g-3" onSubmit={onSubmit}>
                <div className="col-md-6">
                  <label className="form-label">Tu nombre</label>
                  <input className="form-control" name="name" value={form.name} onChange={onChange} placeholder="Ej: Elías" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Nombre del negocio</label>
                  <input className="form-control" name="business" value={form.business} onChange={onChange} placeholder="Ej: Clínica / Emprendimiento" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Qué servicio ofreces</label>
                  <input className="form-control" name="service" value={form.service} onChange={onChange} placeholder="Ej: masajes, asesorías, reparación..." required />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Ciudad / Zona</label>
                  <input className="form-control" name="city" value={form.city} onChange={onChange} placeholder="Ej: Santiago" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Tu WhatsApp</label>
                  <input className="form-control" name="whatsapp" value={form.whatsapp} onChange={onChange} placeholder="Ej: +56 9 1234 5678" required />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Mensaje</label>
                  <input className="form-control" name="message" value={form.message} onChange={onChange} placeholder="Ej: Quiero una landing para captar clientes" />
                </div>

                <div className="col-12 d-flex gap-2 flex-wrap">
                  <button className="btn btn-primary btn-lg btn-glow" type="submit">
                    Enviar por WhatsApp <i className="bi bi-arrow-right ms-2"></i>
                  </button>
                  <a className="btn btn-outline-light btn-lg" href="#beneficios">
                    Ver beneficios
                  </a>
                </div>

                <div className="col-12">
                  <div className="small-muted">
                    * En esta demo el formulario abre WhatsApp con el texto armado. Para producción, luego lo conectas a email/CRM.
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        <footer className="pt-5">
          <hr className="hr-soft" />
          <div className="d-flex justify-content-between flex-wrap gap-2 small-muted pb-4">
            <div>© {new Date().getFullYear()} LandingExpress · Demo</div>
            <div className="d-flex gap-3">
              <a className="text-light" href="#top">Arriba</a>
              <a className="text-light" href={waLink} target="_blank" rel="noreferrer">WhatsApp</a>
            </div>
          </div>
        </footer>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Benefits />
      <HowItWorks />
      <Examples />
      <FAQ />
      <Contact />
    </>
  );
}
