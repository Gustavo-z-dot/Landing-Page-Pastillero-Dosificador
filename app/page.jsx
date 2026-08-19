'use client'

import {
  Bell,
  ShieldCheck,
  KeyRound,
  Pill,
  Smartphone,
  Clock3,
  HeartHandshake,
  CheckCircle2,
  Menu
} from 'lucide-react'

import './globals.css'

// =========================================================
// DATOS DE LOS BENEFICIOS
// =========================================================
//
// Guardamos los beneficios en un array para generar
// las tarjetas automáticamente con .map().
const benefits = [
  {
    icon: <Pill size={28} />,
    title: 'Una pastilla por toma',
    text: 'El sistema libera únicamente la dosis programada para ayudar a evitar errores y sobremedicación.'
  },
  {
    icon: <Bell size={28} />,
    title: 'Recordatorios claros',
    text: 'Alarma sonora e indicadores luminosos avisan cuándo es momento de tomar el medicamento.'
  },
  {
    icon: <KeyRound size={28} />,
    title: 'Carga segura con llave',
    text: 'El acceso a los medicamentos queda protegido para que solo una persona autorizada pueda recargar el equipo.'
  },
  {
    icon: <Smartphone size={28} />,
    title: 'Control desde la app',
    text: 'Configura horarios, consulta próximas tomas y recibe notificaciones desde el celular.'
  }
]

// =========================================================
// PASOS DE FUNCIONAMIENTO
// =========================================================
//
// Cada elemento contiene:
// [numero, titulo, descripcion]
const steps = [
  [
    '1',
    'Carga los medicamentos',
    'Una persona responsable abre el compartimiento trasero con llave y realiza la recarga.'
  ],
  [
    '2',
    'Configura los horarios',
    'Desde la aplicación se programan las horas de cada toma de forma sencilla.'
  ],
  [
    '3',
    'MiToma te avisa',
    'Cuando llega el horario, el equipo activa luz, sonido y una notificación en la app.'
  ],
  [
    '4',
    'Retira una sola pastilla',
    'El dispenser entrega únicamente la dosis programada para ese momento.'
  ]
]

// =========================================================
// PAGINA PRINCIPAL
// =========================================================
//
// En Next.js con App Router no usamos ReactDOM.createRoot().
// El archivo app/page.jsx representa automáticamente la ruta "/".
export default function Home() {
  return (
    <div className="site">

      {/* ===================================================
          BARRA DE NAVEGACIÓN
          =================================================== */}
      <header className="nav-wrap">
        <nav className="nav container">

          {/* Logo del producto. */}
          <a href="#inicio" className="brand">
            MiToma<span>♡</span>
          </a>

          {/* Navegación interna de la landing page. */}
          <div className="nav-links">
            <a href="#beneficios">Beneficios</a>
            <a href="#como-funciona">Cómo funciona</a>
            <a href="#app">App</a>
            <a href="#seguridad">Seguridad</a>
          </div>

          {/* Botón principal de la navegación. */}
          <a href="#contacto" className="btn btn-small">
            Quiero conocerlo
          </a>

          {/* Botón visual para versión móvil. */}
          <button className="menu-btn" aria-label="Abrir menú">
            <Menu size={24} />
          </button>

        </nav>
      </header>

      <main>

        {/* =================================================
            HERO / PRESENTACIÓN PRINCIPAL
            ================================================= */}
        <section id="inicio" className="hero container">

          <div className="hero-copy">

            <span className="eyebrow">
              DISPENSADOR INTELIGENTE DE MEDICAMENTOS
            </span>

            <h1>
              Tu medicación,
              <br />
              <span>a tiempo y con más seguridad.</span>
            </h1>

            <p className="lead">
              MiToma acompaña a personas mayores y a sus familias
              con recordatorios simples, horarios programados y un
              sistema que dispensa solo una pastilla por toma.
            </p>

            <div className="hero-actions">
              <a href="#contacto" className="btn">
                Solicitar información
              </a>

              <a href="#como-funciona" className="btn btn-secondary">
                Ver cómo funciona
              </a>
            </div>

            <div className="hero-points">
              <span>
                <CheckCircle2 size={18} />
                Fácil de usar
              </span>

              <span>
                <CheckCircle2 size={18} />
                Seguro
              </span>

              <span>
                <CheckCircle2 size={18} />
                Pensado para personas mayores
              </span>
            </div>

          </div>

          {/* Imagen principal.
              Todo archivo dentro de public/ queda disponible desde "/". */}
          <div className="hero-visual">
            <div className="glow"></div>

            <img
              src="/mitoma-producto.png"
              alt="Dispensador MiToma y aplicación móvil"
            />
          </div>

        </section>

        {/* =================================================
            BENEFICIOS
            ================================================= */}
        <section id="beneficios" className="section soft">
          <div className="container">

            <div className="section-head">
              <span className="eyebrow">
                MENOS PREOCUPACIONES, MÁS TRANQUILIDAD
              </span>

              <h2>Una solución simple para cuidar cada toma</h2>

              <p>
                Diseñado para facilitar la rutina de medicación
                y reducir el riesgo de confusiones.
              </p>
            </div>

            <div className="cards">

              {/* map() recorre todos los beneficios y genera una tarjeta. */}
              {benefits.map((benefit) => (
                <article className="card" key={benefit.title}>

                  <div className="icon-box">
                    {benefit.icon}
                  </div>

                  <h3>{benefit.title}</h3>

                  <p>{benefit.text}</p>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* =================================================
            CÓMO FUNCIONA
            ================================================= */}
        <section
          id="como-funciona"
          className="section container split"
        >

          <div>
            <span className="eyebrow">CÓMO FUNCIONA</span>

            <h2>Cuatro pasos para una toma más segura</h2>

            <p className="section-text">
              MiToma combina un dispenser físico protegido
              con una aplicación de configuración sencilla.
            </p>
          </div>

          <div className="steps">

            {/* Desestructuramos cada paso:
                n = número
                title = título
                text = descripción */}
            {steps.map(([n, title, text]) => (
              <div className="step" key={n}>

                <div className="step-number">
                  {n}
                </div>

                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>

              </div>
            ))}

          </div>
        </section>

        {/* =================================================
            APP MÓVIL
            ================================================= */}
        <section id="app" className="section app-section">
          <div className="container app-grid">

            <div className="app-image-card">
              <img
                src="/mitoma-producto.png"
                alt="Aplicación y dispensador MiToma"
              />
            </div>

            <div className="app-copy">

              <span className="eyebrow">
                APP MiToma
              </span>

              <h2>
                Configura los horarios desde el celular
              </h2>

              <p>
                La aplicación permite organizar los horarios de
                medicación y recibir avisos cuando llega el momento
                de cada toma.
              </p>

              <ul className="feature-list">

                <li>
                  <Clock3 size={20} />
                  Configuración de horarios personalizados
                </li>

                <li>
                  <Bell size={20} />
                  Notificaciones de cada toma
                </li>

                <li>
                  <Smartphone size={20} />
                  Vista simple de próximas dosis
                </li>

                <li>
                  <HeartHandshake size={20} />
                  Pensada también para familiares y cuidadores
                </li>

              </ul>

            </div>
          </div>
        </section>

        {/* =================================================
            SEGURIDAD
            ================================================= */}
        <section
          id="seguridad"
          className="section container safety"
        >

          <div className="safety-panel">

            <div className="safety-icon">
              <ShieldCheck size={42} />
            </div>

            <div>

              <span className="eyebrow">
                SEGURIDAD
              </span>

              <h2>
                El medicamento permanece protegido
              </h2>

              <p>
                La carga se realiza desde la parte trasera del
                dispositivo mediante llave. El usuario no tiene
                acceso directo al depósito, y el sistema entrega
                únicamente la dosis programada.
              </p>

            </div>
          </div>

          <div className="stats">

            <div>
              <strong>1</strong>
              <span>pastilla por toma</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>recordatorios programados</span>
            </div>

            <div>
              <strong>1</strong>
              <span>acceso protegido con llave</span>
            </div>

          </div>

        </section>

        {/* =================================================
            PÚBLICO OBJETIVO
            ================================================= */}
        <section className="section audience soft">
          <div className="container audience-grid">

            <div>
              <span className="eyebrow">
                PENSADO PARA CUIDAR
              </span>

              <h2>
                Ideal para personas mayores y sus familias
              </h2>
            </div>

            <p>
              Una interfaz clara, avisos visibles y un sistema
              de entrega controlada permiten acompañar el tratamiento
              cotidiano sin agregar complejidad.
            </p>

          </div>
        </section>

        {/* =================================================
            LLAMADA A LA ACCIÓN / CONTACTO
            ================================================= */}
        <section
          id="contacto"
          className="cta container"
        >

          <div>

            <span className="eyebrow light">
              CONOCÉ MiToma
            </span>

            <h2>
              Más autonomía para quien lo usa.
              <br />
              Más tranquilidad para quien cuida.
            </h2>

            <p>
              Solicita información sobre el producto,
              disponibilidad y opciones de implementación.
            </p>

          </div>

          {/* mailto abre el programa de correo del usuario. */}
          <a
            className="btn btn-light"
            href="mailto:info@mitoma.com"
          >
            Solicitar información
          </a>

        </section>

      </main>

      {/* ===================================================
          FOOTER
          =================================================== */}
      <footer>
        <div className="container footer-inner">

          <div className="brand footer-brand">
            MiToma<span>♡</span>
          </div>

          <p>
            Tu medicación, a tiempo.
          </p>

          <p className="muted">
            Producto conceptual para presentación.
          </p>

        </div>
      </footer>

    </div>
  )
}
