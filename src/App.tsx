import { type CSSProperties, type FormEvent, type ReactNode, useEffect, useState } from 'react'
import { LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion'

const services = [
  { n: '01', title: 'Sites institucionais', text: 'Presença digital clara, rápida e pensada para fortalecer sua autoridade.', tag: 'Estratégia & conteúdo' },
  { n: '02', title: 'E-commerce', text: 'Lojas que transformam interesse em compra com jornadas simples e eficientes.', tag: 'UX & conversão' },
  { n: '03', title: 'Landing pages', text: 'Páginas objetivas para campanhas, lançamentos e captação de leads.', tag: 'Performance & mídia' },
]

const faqs = [
  ['Quanto tempo leva para criar um site?', 'Projetos institucionais levam em média de 4 a 6 semanas. E-commerces e projetos mais complexos podem levar de 8 a 12 semanas, dependendo do escopo.'],
  ['Vocês cuidam do conteúdo e das imagens?', 'Sim. Podemos apoiar na estratégia de conteúdo, redação, curadoria de imagens e produção de elementos visuais quando necessário.'],
  ['O site será responsivo?', 'Todos os projetos são desenvolvidos para celular, tablet e desktop, com testes em diferentes resoluções.'],
  ['Vocês oferecem suporte após o lançamento?', 'Sim. Disponibilizamos planos de suporte, acompanhamento de performance e melhorias contínuas após a publicação.'],
]

type Language = 'pt' | 'en'

const translations = {
  pt: {
    skip: 'Pular para o conteúdo',
    nav: ['Serviços', 'Projetos', 'Processo', 'Dúvidas'],
    start: 'Iniciar projeto',
    agency: 'Agência de criação de sites',
    heroTitleStart: 'Sites que dão vida à sua',
    heroTitleEnd: 'marca.',
    lead: 'Estratégia, design e código sob medida para marcas que querem ser lembradas, não apenas notadas.',
    startProject: 'Iniciar um projeto',
    viewProjects: 'Ver projetos',
    available: 'DISPONÍVEL',
    stats: [['Estratégia', 'planejamento claro'], ['Design', 'identidade memorável'], ['Desenvolvimento', 'performance e suporte']],
    marquee: ['Websites estratégicos', 'Experiências responsivas', 'Identidade digital', 'Conversão e performance'],
    yourImage: 'Sua imagem aqui',
    sections: ['O que fazemos', 'Demonstrações', 'Por que a AZAI', 'Como funciona', 'Dúvidas', 'Contato'],
    servicesTitle: ['Design com propósito.', 'Resultado com direção.'],
    projectsTitle: ['Conceitos criados', 'pela AZAI.'],
    services: [
      ['Sites institucionais', 'Presença digital clara, rápida e pensada para fortalecer sua autoridade.', 'Estratégia & conteúdo'],
      ['E-commerce', 'Lojas que transformam interesse em compra com jornadas simples e eficientes.', 'UX & conversão'],
      ['Landing pages', 'Páginas objetivas para campanhas, lançamentos e captação de leads.', 'Performance & mídia'],
    ],
    whyTitle: ['Seu projeto ganha', 'direção desde o início.'],
    processTitle: ['Do primeiro insight', 'ao lançamento.'],
    faqTitle: ['Antes de começar,', 'algumas respostas.'],
    contactTitle: ['Tem um projeto em mente?', 'Vamos construí-lo.'],
    contactText: 'Conte sobre sua ideia e respondemos em até dois dias úteis.',
    formName: 'Seu nome',
    formEmail: 'E-mail',
    formPhone: 'Telefone / WhatsApp',
    formProject: 'Tipo de projeto',
    formAbout: 'Sobre o projeto',
    formSend: 'Enviar solicitação',
    formSending: 'Enviando...',
    formPlaceholderName: 'Como podemos chamar você?',
    formPlaceholderAbout: 'Fale um pouco sobre seus objetivos...',
    projectOptions: ['Selecione uma opção', 'Site institucional', 'E-commerce', 'Landing page', 'Outro projeto'],
    maintenanceTitle: 'Continuidade após a entrega',
    maintenanceOneTime: 'Entrega pontual',
    maintenanceOneTimeDescription: 'Site concluído e entregue, sem contrato recorrente.',
    maintenanceEssential: 'Plano Essencial',
    maintenanceEssentialDescription: 'Atualizações de conteúdo, ajustes pontuais, suporte prioritário e acompanhamento técnico do site.',
    maintenanceOneTimeValue: 'Entrega pontual — sem plano adicional',
    maintenanceEssentialValue: 'Plano Essencial — R$ 80/mês',
  },
  en: {
    skip: 'Skip to content',
    nav: ['Services', 'Projects', 'Process', 'FAQ'],
    start: 'Start a project',
    agency: 'Website creation studio',
    heroTitleStart: 'Websites that bring your',
    heroTitleEnd: 'brand to life.',
    lead: 'Strategy, design and custom code for brands that want to be remembered, not just noticed.',
    startProject: 'Start a project',
    viewProjects: 'View projects',
    available: 'AVAILABLE',
    stats: [['Strategy', 'clear planning'], ['Design', 'memorable identity'], ['Development', 'performance and support']],
    marquee: ['Strategic websites', 'Responsive experiences', 'Digital identity', 'Conversion and performance'],
    yourImage: 'Your image here',
    sections: ['What we do', 'Demos', 'Why AZAI', 'How it works', 'FAQ', 'Contact'],
    servicesTitle: ['Purposeful design.', 'Direction that delivers.'],
    projectsTitle: ['Concepts created', 'by AZAI.'],
    services: [
      ['Institutional websites', 'A clear, fast digital presence designed to strengthen your authority.', 'Strategy & content'],
      ['E-commerce', 'Stores that turn interest into purchases through simple, efficient journeys.', 'UX & conversion'],
      ['Landing pages', 'Focused pages for campaigns, launches and lead generation.', 'Performance & media'],
    ],
    whyTitle: ['Your project gains', 'direction from the start.'],
    processTitle: ['From the first insight', 'to launch.'],
    faqTitle: ['Before we begin,', 'a few answers.'],
    contactTitle: ['Have a project in mind?', 'Let’s build it.'],
    contactText: 'Tell us about your idea and we will respond within two business days.',
    formName: 'Your name',
    formEmail: 'Email',
    formPhone: 'Phone / WhatsApp',
    formProject: 'Project type',
    formAbout: 'About the project',
    formSend: 'Send request',
    formSending: 'Sending...',
    formPlaceholderName: 'What should we call you?',
    formPlaceholderAbout: 'Tell us a little about your goals...',
    projectOptions: ['Select an option', 'Institutional website', 'E-commerce', 'Landing page', 'Other project'],
    maintenanceTitle: 'Post-launch continuity',
    maintenanceOneTime: 'One-time delivery',
    maintenanceOneTimeDescription: 'Website completed and delivered, with no recurring contract.',
    maintenanceEssential: 'Essential Plan',
    maintenanceEssentialDescription: 'Content updates, small adjustments, priority support and technical website monitoring.',
    maintenanceOneTimeValue: 'One-time delivery — no additional plan',
    maintenanceEssentialValue: 'Essential Plan — R$ 80/month',
  },
} as const

function Mark({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 122" aria-hidden="true">
      <defs><linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9efff" /><stop offset=".42" stopColor="#91a8cf" /><stop offset=".75" stopColor="#3d4d70" /><stop offset="1" stopColor="#b8c6df" /></linearGradient></defs>
      <path d="M18 108L67 24c8-14 25-14 34 0l61 84h-34l-38-54-38 54H18z" fill={`url(#${id})`} />
    </svg>
  )
}

function LanguageFlag({ country }: { country: 'br' | 'us' }) {
  if (country === 'br') {
    return (
      <svg viewBox="0 0 44 30" aria-hidden="true">
        <defs><clipPath id="br-flag"><rect width="44" height="30" rx="5" /></clipPath></defs>
        <g clipPath="url(#br-flag)">
          <rect width="44" height="30" fill="#249447" />
          <path d="M22 3.5 40 15 22 26.5 4 15Z" fill="#f8d84a" />
          <circle cx="22" cy="15" r="6.6" fill="#3156a5" />
          <path d="M16 13.5c4.5-2 9-.7 12.5 1.8" fill="none" stroke="#fff" strokeWidth="1.5" />
        </g>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 44 30" aria-hidden="true">
      <defs><clipPath id="us-flag"><rect width="44" height="30" rx="5" /></clipPath></defs>
      <g clipPath="url(#us-flag)">
        <rect width="44" height="30" fill="#fff" />
        {[0, 4.5, 9, 13.5, 18, 22.5, 27].map((y) => <rect key={y} y={y} width="44" height="3" fill="#c93d48" />)}
        <rect width="20" height="16" fill="#31558d" />
        {[3.5, 7, 10.5, 14].map((y) => [3.5, 7, 10.5, 14, 17.5].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r=".75" fill="#fff" />))}
      </g>
    </svg>
  )
}

const ease = [0.16, 1, 0.3, 1] as const

function Arrow() {
  return <span aria-hidden="true" className="h-arr">↗</span>
}

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </m.div>
  )
}

function ImagePlaceholder({ label, dark = false, language = 'pt' }: { label: string; dark?: boolean; language?: Language }) {
  return (
    <div className={dark ? 'demo-placeholder demo-placeholder-dark' : 'demo-placeholder'} role="img" aria-label={label}>
      <span>+</span>
      <strong>{language === 'pt' ? 'Sua imagem aqui' : 'Your image here'}</strong>
      <small>{label}</small>
    </div>
  )
}

function CommerceDemo({ language }: { language: Language }) {
  const [bagCount, setBagCount] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const products = [
    { name: 'Paleta Essencial', category: 'Olhos', price: 'R$ 189', image: '/ecommerce/banner-produtos.jpg' },
    { name: 'Iluminador Lumière', category: 'Rosto', price: 'R$ 129', image: '/ecommerce/produtos-flat.jpg' },
    { name: 'Batom Atelier', category: 'Lábios', price: 'R$ 89', image: '/ecommerce/flatlay.jpg' },
  ]

  return (
    <main className="commerce-demo">
      <a className="commerce-back" href="#" onClick={() => { window.location.hash = '' }}>← Voltar ao site AZAI</a>
      <div className="commerce-announcement">Frete exclusivo em compras a partir de R$ 299 <span>Ver detalhes</span></div>
      <header className="commerce-header">
        <button className="commerce-menu" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}><i /><i /></button>
        <a className="commerce-brand" href="#ecommerce" aria-label="Projeto de e-commerce">AURA<span>BEAUTY</span></a>
        <nav className={menuOpen ? 'commerce-nav open' : 'commerce-nav'} aria-label="Categorias">
          <a href="#ecommerce-produtos">Novidades</a>
          <a href="#ecommerce-produtos">Maquiagem</a>
          <a href="#ecommerce-campanha">Destaques</a>
          <a href="#ecommerce-projeto">Sobre o projeto</a>
        </nav>
        <div className="commerce-actions"><button aria-label="Pesquisar">⌕</button><button aria-label="Conta">○</button><button aria-label="Sacola" className="commerce-bag">Bag <b>{bagCount}</b></button></div>
      </header>

      <section className="commerce-hero" id="ecommerce">
        <div className="commerce-hero-copy">
          <p>Nova coleção · edição limitada</p>
          <h1>Cor que<br /><em>expressa você.</em></h1>
          <span>Texturas sofisticadas, pigmentação intensa e acabamento impecável para transformar o cotidiano.</span>
          <a href="#ecommerce-produtos">Conhecer a coleção <b>→</b></a>
        </div>
        <div className="commerce-hero-image">
          <ImagePlaceholder label="Imagem principal da coleção" />
          <div className="commerce-product-tag"><span>01</span><p>Essenciais</p></div>
        </div>
      </section>

      <section className="commerce-campaign" id="ecommerce-campanha">
        <div className="commerce-campaign-copy">
          <p>Descoberta · Textura · Acabamento</p>
          <h2>A beleza começa no detalhe.</h2>
        </div>
        <div className="commerce-campaign-image"><ImagePlaceholder label="Imagem da campanha" /></div>
      </section>

      <section className="commerce-products" id="ecommerce-produtos">
        <div className="commerce-section-title">
          <div><p>Seleção do momento</p><h2>Essenciais para criar.</h2></div>
          <div className="commerce-arrows"><button aria-label="Anterior">←</button><button aria-label="Próximo">→</button></div>
        </div>
        <div className="commerce-product-grid">
          {products.map((product, index) => (
            <article className="commerce-product" key={product.name}>
              <div className="commerce-product-image">
                <ImagePlaceholder label={`Foto de ${product.name}`} />
                {index === 0 && <small>Novidade</small>}
              </div>
              <div className="commerce-product-info">
                <div><p>{product.category}</p><h3>{product.name}</h3></div>
                <strong>{product.price}</strong>
              </div>
              <button onClick={() => setBagCount((count) => count + 1)}>Adicionar à sacola <span>+</span></button>
            </article>
          ))}
        </div>
      </section>

      <section className="commerce-editorial">
        <ImagePlaceholder label="Imagem editorial" dark />
        <div><p>Editorial</p><h2>Uma rotina leve, uma expressão própria.</h2><a href="#ecommerce-produtos">Explorar maquiagem <span>→</span></a></div>
      </section>

      <section className="commerce-project" id="ecommerce-projeto">
        <p>Modelo demonstrativo</p>
        <h2>Este é um conceito de loja criado pela AZAI para apresentar uma experiência de e-commerce.</h2>
        <a href="#" onClick={() => { window.location.hash = '' }}>Voltar para a AZAI <span>↗</span></a>
      </section>
    </main>
  )
}

function ArchitectureDemo({ language }: { language: Language }) {
  return (
    <main className="architecture-demo">
      <header className="architecture-header">
        <a className="architecture-logo" href="#arquitetura" aria-label="Projeto de arquitetura">PROJETO<span>°</span></a>
        <nav aria-label="Navegação do modelo">
          <a href="#arquitetura-projetos">Projetos</a>
          <a href="#arquitetura-estudio">Estúdio</a>
          <a href="#arquitetura-jornal">Journal</a>
          <a href="#arquitetura-contato">Contato</a>
        </nav>
        <a className="architecture-back" href="#" onClick={() => { window.location.hash = '' }}>← Voltar à AZAI</a>
      </header>

      <section className="architecture-hero" id="arquitetura">
        <div className="architecture-hero-media">
          <ImagePlaceholder label="Imagem principal do projeto" />
        </div>
        <div className="architecture-hero-copy">
          <p className="architecture-kicker">Arquitetura · Interiores · Curitiba</p>
          <h1>Espaços que<br /><em>fazem sentido.</em></h1>
          <a className="architecture-link" href="#arquitetura-projetos">Ver projetos <span>↘</span></a>
        </div>
        <div className="architecture-index"><span>Projeto</span><b>01</b><i /></div>
      </section>

      <section className="architecture-intro" id="arquitetura-estudio">
        <div className="architecture-intro-label"><span>01</span><p>Manifesto</p></div>
        <div className="architecture-intro-main">
          <h2>Arquitetura não é apenas o que se vê. É a forma como o lugar se torna parte da vida.</h2>
          <div className="architecture-intro-detail">
            <p>Combinamos precisão técnica e sensibilidade espacial para criar ambientes claros, duradouros e profundamente conectados às pessoas que os habitam.</p>
            <a href="#arquitetura-contato">Conhecer o estúdio <span>→</span></a>
          </div>
        </div>
      </section>

      <section className="architecture-projects" id="arquitetura-projetos">
        <div className="architecture-section-title">
          <div className="architecture-intro-label"><span>02</span><p>Projetos</p></div>
          <h2>Casas e lugares<br /><em>com presença.</em></h2>
        </div>
        <div className="architecture-gallery">
          <article className="architecture-project architecture-project-large">
            <a href="#arquitetura">
              <div className="architecture-project-image"><ImagePlaceholder label="Foto do projeto 01" /></div>
              <div className="architecture-project-meta"><span>01</span><div><h3>Casa das Águas</h3><p>Residência · 2025</p></div><b>↗</b></div>
            </a>
          </article>
          <article className="architecture-project architecture-project-offset">
            <a href="#arquitetura">
              <div className="architecture-project-image"><ImagePlaceholder label="Foto do projeto 02" /></div>
              <div className="architecture-project-meta"><span>02</span><div><h3>Curva Urbana</h3><p>Residencial · 2024</p></div><b>↗</b></div>
            </a>
          </article>
          <article className="architecture-project architecture-project-wide">
            <a href="#arquitetura">
              <div className="architecture-project-image"><ImagePlaceholder label="Foto do projeto 03" /></div>
              <div className="architecture-project-meta"><span>03</span><div><h3>Casa Horizonte</h3><p>Residencial · 2024</p></div><b>↗</b></div>
            </a>
          </article>
        </div>
      </section>

      <section className="architecture-journal" id="arquitetura-jornal">
        <div className="architecture-intro-label"><span>03</span><p>Journal</p></div>
        <div>
          <h2>Notas sobre<br />lugar e permanência.</h2>
          <article><span>Materialidades</span><p>A força silenciosa dos materiais naturais.</p><b>5 min</b></article>
          <article><span>Projetos</span><p>Quando a arquitetura começa pela rotina.</p><b>7 min</b></article>
        </div>
      </section>

      <section className="architecture-contact" id="arquitetura-contato">
        <p>Iniciar uma conversa</p>
        <h2>Vamos criar um lugar que tenha a sua medida.</h2>
        <a href="mailto:azaidigitalstudio@gmail.com">Falar com o estúdio <span>↗</span></a>
      </section>

      <footer className="architecture-footer">
        <a className="architecture-logo" href="#arquitetura">PROJETO<span>°</span></a>
        <p>Modelo demonstrativo<br />Arquitetura & interiores</p>
        <a href="#" onClick={() => { window.location.hash = '' }}>Voltar à AZAI ↗</a>
      </footer>
    </main>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('azai-language')
    return saved === 'en' ? 'en' : 'pt'
  })
  const [openFaq, setOpenFaq] = useState<number>(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [route, setRoute] = useState(window.location.hash)
  const [markPointer, setMarkPointer] = useState({ x: 50, y: 50 })
  const [scrolled, setScrolled] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)

  useEffect(() => {
    const updateRoute = () => {
      setRoute(window.location.hash)
      if (window.location.hash === '#arquitetura' || window.location.hash === '#ecommerce') window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setSubmitted(false)
        setLanguageOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!languageOpen) return
    const closeLanguage = (event: MouseEvent) => {
      const target = event.target as HTMLElement
      if (!target.closest('.h-language, .h-language-mobile')) setLanguageOpen(false)
    }
    document.addEventListener('click', closeLanguage)
    return () => document.removeEventListener('click', closeLanguage)
  }, [languageOpen])

  useEffect(() => {
    document.title = language === 'en'
      ? route.startsWith('#arquitetura') ? 'Architecture website model | AZAI Digital Studio' : route.startsWith('#ecommerce') ? 'E-commerce model | AZAI Digital Studio' : 'AZAI Digital Studio | Custom websites, e-commerce and landing pages'
      : route.startsWith('#arquitetura') ? 'Modelo de site para arquitetura | AZAI Digital Studio' : route.startsWith('#ecommerce') ? 'Modelo de e-commerce | AZAI Digital Studio' : 'AZAI Digital Studio | Criação de sites institucionais, e-commerce e landing pages'
    let d = document.querySelector('meta[name="description"]')
    if (!d) { d = document.createElement('meta'); d.setAttribute('name', 'description'); document.head.appendChild(d) }
    d.setAttribute('content', language === 'en'
      ? 'Website studio creating strategy-led, custom and responsive websites, e-commerce stores and landing pages.'
      : 'Estúdio de criação de sites com estratégia, design e código sob medida: sites institucionais, e-commerce e landing pages rápidos, responsivos e pensados para converter.')
  }, [route, language])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  useEffect(() => {
    localStorage.setItem('azai-language', language)
    document.documentElement.lang = language
  }, [language])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const nextErrors: Record<string, string> = {}
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const phone = String(data.get('phone') || '').trim()
    const message = String(data.get('message') || '').trim()
    const project = String(data.get('project') || '').trim()
    if (name.length < 2) nextErrors.name = language === 'pt' ? 'Informe seu nome.' : 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = language === 'pt' ? 'Informe um e-mail válido.' : 'Please enter a valid email.'
    const phoneDigits = phone.replace(/\D/g, '')
    if (phoneDigits.length < 10 || phoneDigits.length > 11) nextErrors.phone = language === 'pt' ? 'Informe um número válido com DDD.' : 'Please enter a valid phone number.'
    if (!project) nextErrors.project = language === 'pt' ? 'Selecione o tipo de projeto.' : 'Please select a project type.'
    if (message.length < 10) nextErrors.message = language === 'pt' ? 'Conte um pouco mais sobre seu projeto.' : 'Tell us a little more about your project.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      const maintenance = String(data.get('maintenance') || copy.maintenanceOneTimeValue)
      const form = event.currentTarget
      setSending(true)
      setSubmitted(false)
      setSendError(false)

      void fetch('https://formsubmit.co/ajax/azaidigitalstudio@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          project,
          maintenance,
          message,
          'Recebido em': new Intl.DateTimeFormat('pt-BR', {
            dateStyle: 'long',
            timeStyle: 'short',
          }).format(new Date()),
          _subject: `Solicitação AZAI — ${project} — ${name}`,
          _replyto: email,
          _template: 'table',
          _captcha: 'false',
        }),
      })
        .then(async (response) => {
          const result = await response.json().catch(() => null)
          if (!response.ok || result?.success === false) throw new Error('Falha no serviço de envio')
          setSending(false)
          setSubmitted(true)
          setSendError(false)
          form.reset()
          window.setTimeout(() => setSubmitted(false), 7000)
        })
        .catch(() => {
          setSending(false)
          setSubmitted(false)
          setSendError(true)
        })
    }
  }

  if (route.startsWith('#arquitetura')) return <ArchitectureDemo language={language} />
  if (route.startsWith('#ecommerce')) return <CommerceDemo language={language} />

  const close = () => setMenuOpen(false)
  const copy = translations[language]
  const links = [['#servicos', copy.nav[0]], ['#projetos', copy.nav[1]], ['#processo', copy.nav[2]], ['#faq', copy.nav[3]]]
  const steps = language === 'pt'
    ? [
      ['01', 'Descoberta', 'Entendemos negócio, público e objetivo antes de abrir qualquer ferramenta de design.'],
      ['02', 'Estratégia', 'Definimos conteúdo, estrutura e o caminho que leva o visitante até a ação.'],
      ['03', 'Design', 'Uma identidade digital própria, com tipografia, ritmo e detalhes pensados para a marca.'],
      ['04', 'Entrega', 'Desenvolvemos, testamos em telas reais e publicamos com acompanhamento.'],
    ]
    : [
      ['01', 'Discovery', 'We understand the business, audience and goals before opening any design tool.'],
      ['02', 'Strategy', 'We define the content, structure and path that leads visitors to action.'],
      ['03', 'Design', 'A distinctive digital identity with typography, rhythm and details shaped for the brand.'],
      ['04', 'Delivery', 'We develop, test across real screens and publish with ongoing support.'],
    ]
  const projectsList = [
    { href: '#arquitetura', img: '/arquitetura/projeto-01.jpg', alt: 'Site institucional para estúdio de arquitetura', title: 'ARK / Studio', type: 'Institucional · Arquitetura' },
    { href: '#ecommerce', img: '/ecommerce/produtos-flat.jpg', alt: 'Loja virtual de cosméticos', title: 'AURA Beauty', type: 'E-commerce · Beleza' },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div className="h">
          <a className="h-skip" href="#conteudo">{copy.skip}</a>
          <header className={scrolled ? 'h-header is-scrolled' : 'h-header'}>
            <a className="h-logo" href="#inicio" aria-label="AZAI Digital Studio, início"><Mark id="gLogo" /><b>AZAI</b><span>Digital Studio</span></a>
            <div className="h-language-mobile" aria-label="Idioma / Language">
              <button
                type="button"
                className="h-language-trigger"
                aria-haspopup="dialog"
                aria-expanded={languageOpen}
                onClick={() => setLanguageOpen((open) => !open)}
              >
                <span className="h-language-flag"><LanguageFlag country={language === 'pt' ? 'br' : 'us'} /></span>
                <b>{language === 'pt' ? 'PT' : 'EN'}</b>
                <i aria-hidden="true">⌄</i>
              </button>
              {languageOpen && (
                <div className="h-language-panel" role="dialog" aria-label="Selecionar idioma">
                  <button type="button" className={language === 'pt' ? 'h-language-option selected' : 'h-language-option'} onClick={() => { setLanguage('pt'); setLanguageOpen(false) }}>
                    <span className="h-language-flag"><LanguageFlag country="br" /></span><b>Português</b>
                  </button>
                  <button type="button" className={language === 'en' ? 'h-language-option selected' : 'h-language-option'} onClick={() => { setLanguage('en'); setLanguageOpen(false) }}>
                    <span className="h-language-flag"><LanguageFlag country="us" /></span><b>English</b>
                  </button>
                </div>
              )}
            </div>
            <button className="h-burger" aria-expanded={menuOpen} aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'} onClick={() => setMenuOpen(v => !v)}><i /><i /></button>
            <nav className={menuOpen ? 'h-nav open' : 'h-nav'} aria-label="Menu principal">
              {links.map(([href, label], i) => <a key={href} className="h-link" href={href} style={{ '--i': i } as CSSProperties} onClick={close}>{label}</a>)}
              <div className="h-language" aria-label="Idioma / Language">
                <span>Idioma</span>
                <button
                  type="button"
                  className="h-language-trigger"
                  aria-haspopup="dialog"
                  aria-expanded={languageOpen}
                  onClick={() => setLanguageOpen((open) => !open)}
                >
                  <span className="h-language-flag"><LanguageFlag country={language === 'pt' ? 'br' : 'us'} /></span>
                  <b>{language === 'pt' ? 'Português' : 'English'}</b>
                  <i aria-hidden="true">⌄</i>
                </button>
                {languageOpen && (
                  <div className="h-language-panel" role="dialog" aria-label="Selecionar idioma">
                    <button type="button" className={language === 'pt' ? 'h-language-option selected' : 'h-language-option'} onClick={() => { setLanguage('pt'); setLanguageOpen(false) }}>
                      <span className="h-language-flag"><LanguageFlag country="br" /></span><b>Português</b>
                    </button>
                    <button type="button" className={language === 'en' ? 'h-language-option selected' : 'h-language-option'} onClick={() => { setLanguage('en'); setLanguageOpen(false) }}>
                      <span className="h-language-flag"><LanguageFlag country="us" /></span><b>English</b>
                    </button>
                  </div>
                )}
              </div>
              <a className="h-btn h-btn-sm" href="#contato" onClick={close}>{copy.start} <Arrow /></a>
            </nav>
          </header>

          <main id="conteudo">
            <section className="h-hero" id="inicio">
              <div className="h-wrap">
                <div className="h-hero-grid">
                  <div className="h-hero-copy">
                    <Reveal><p className="h-eyebrow">{copy.agency}</p><h1>{copy.heroTitleStart} <em>{copy.heroTitleEnd}</em></h1></Reveal>
                    <Reveal delay={0.12}>
                      <p className="h-lead-p">{copy.lead}</p>
                      <div className="h-actions"><a className="h-btn" href="#contato">{copy.startProject} <Arrow /></a><a className="h-link" href="#projetos">{copy.viewProjects}</a></div>
                    </Reveal>
                  </div>
                  <Reveal className="h-hero-vis" delay={0.2}>
                    <div
                      className="h-vis"
                      aria-label="Composição interativa da identidade AZAI"
                      onMouseMove={(event) => {
                        const rect = event.currentTarget.getBoundingClientRect()
                        setMarkPointer({
                          x: ((event.clientX - rect.left) / rect.width) * 100,
                          y: ((event.clientY - rect.top) / rect.height) * 100,
                        })
                      }}
                      style={{ '--mx': `${markPointer.x}%`, '--my': `${markPointer.y}%` } as CSSProperties}
                    >
                      <span className="h-orbit h-orbit-a" />
                      <span className="h-orbit h-orbit-b" />
                      <span className="h-orbit h-orbit-c" />
                      <span className="h-orbit-dot dot-a" />
                      <span className="h-orbit-dot dot-b" />
                      <div className="h-mark-core">
                        <span className="h-core-glow" />
                        <Mark id="gHero" className="h-bigA" />
                        <b className="h-vword">AZAI</b>
                        <small>DIGITAL STUDIO</small>
                      </div>
                      <em className="h-vidx">AZ / 01</em>
                      <em className="h-vstatus"><i /> {copy.available}</em>
                    </div>
                  </Reveal>
                </div>
                <Reveal delay={0.3}>
                  <div className="h-stats">
                    {copy.stats.map(([title, text]) => <div key={title}><strong>{title}</strong><span>{text}</span></div>)}
                  </div>
                </Reveal>
              </div>
            </section>

            <div className="h-marquee" aria-hidden="true" role="presentation"><div className="h-track">
              {[0, 1].map(group => (
                <div className="h-track-group" key={group} aria-hidden={group === 1}>
                  {copy.marquee.map(label =>
                    <span key={label}>{label}</span>
                  )}
                </div>
              ))}
            </div></div>

            <section className="h-sec" id="servicos">
              <div className="h-wrap">
                <Reveal className="h-head"><div><p className="h-eyebrow">01 — {copy.sections[0]}</p><h2>{copy.servicesTitle[0]} <em>{copy.servicesTitle[1]}</em></h2></div></Reveal>
                {copy.services.map((s, i) => (
                  <Reveal key={i} delay={i * 0.08}>
                    <article className="h-svc"><span>0{i + 1}</span><h3>{s[0]}</h3><p>{s[1]}</p><small>{s[2]}</small></article>
                  </Reveal>
                ))}
              </div>
            </section>

            <section className="h-sec" id="projetos">
              <div className="h-wrap">
                <Reveal className="h-head"><div><p className="h-eyebrow">02 — {copy.sections[1]}</p><h2>{copy.projectsTitle[0]} <em>{copy.projectsTitle[1]}</em></h2></div></Reveal>
                <div className="h-proj">
                  {projectsList.map((p, i) => (
                    <Reveal key={p.href} delay={i * 0.12} className="h-card">
                      <a href={p.href} style={{ display: 'block' }} aria-label={`Ver modelo: ${p.title}`}>
                        <div className="h-frame"><div className="h-bar"><i /><i /><i /><span>{language === 'pt' ? 'exemplo de site' : 'website example'}</span></div><div className="h-img"><ImagePlaceholder label={p.alt} language={language} /></div></div>
                        <div className="h-cap"><div><h3>{p.title}</h3><p>{p.type}</p></div><Arrow /></div>
                      </a>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            <section className="h-sec">
              <div className="h-wrap">
                <Reveal className="h-head"><div><p className="h-eyebrow">03 — {copy.sections[2]}</p><h2>{copy.whyTitle[0]} <em>{copy.whyTitle[1]}</em></h2></div></Reveal>
                <div className="h-ben">
                  {(language === 'pt'
                    ? [['Estratégia antes do visual', 'Entendemos objetivo, público e mensagem antes de definir a interface.'], ['Design pensado para usar', 'Identidade, clareza e uma jornada simples em cada página.'], ['Responsivo em todas as telas', 'Celular, tablet e computador são considerados desde o primeiro layout.']]
                    : [['Strategy before visuals', 'We understand goals, audience and message before shaping the interface.'], ['Design built for use', 'Identity, clarity and a simple journey across every page.'], ['Responsive on every screen', 'Mobile, tablet and desktop are considered from the first layout.']]
                  ).map(([title, text], i) => (
                    <Reveal key={title} delay={i * 0.08}><article><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></article></Reveal>
                  ))}
                </div>
              </div>
            </section>

            <section className="h-sec" id="processo">
              <div className="h-wrap h-split">
                <Reveal className="h-side"><p className="h-eyebrow">04 — {copy.sections[3]}</p><h2>{copy.processTitle[0]} <em>{copy.processTitle[1]}</em></h2></Reveal>
                <div className="h-main">
                  {steps.map(([n, title, text], i) => (
                    <Reveal key={n} delay={i * 0.08}><article className="h-step"><span>{n}</span><h3>{title}</h3><p>{text}</p></article></Reveal>
                  ))}
                </div>
              </div>
            </section>

            <section className="h-sec" id="faq">
              <div className="h-wrap h-split">
                <Reveal className="h-side"><p className="h-eyebrow">05 — {copy.sections[4]}</p><h2>{copy.faqTitle[0]} <em>{copy.faqTitle[1]}</em></h2></Reveal>
                <div className="h-main">
                  {(language === 'pt' ? faqs : [
                    ['How long does it take to create a website?', 'Institutional projects usually take 4 to 6 weeks. E-commerce and more complex projects may take 8 to 12 weeks, depending on scope.'],
                    ['Do you handle content and images?', 'Yes. We can help with content strategy, copywriting, image selection and visual elements.'],
                    ['Will the website be responsive?', 'Every project is designed for mobile, tablet and desktop and tested across multiple resolutions.'],
                    ['Do you offer support after launch?', 'Yes. We offer support plans, performance monitoring and continuous improvements after publication.'],
                  ]).map(([q, a], i) => (
                    <Reveal key={q} delay={i * 0.06}>
                      <div className={openFaq === i ? 'h-faq open' : 'h-faq'}>
                        <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i}><span>{q}</span><i aria-hidden="true" /></button>
                        <div className="h-faq-a"><div><p>{a}</p></div></div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            <section className="h-sec h-contact" id="contato">
              <div className="h-wrap h-split">
                <Reveal className="h-side">
                  <p className="h-eyebrow">06 — {copy.sections[5]}</p>
                  <h2>{copy.contactTitle[0]} <em>{copy.contactTitle[1]}</em></h2>
                  <p>{copy.contactText}</p>
                  <a className="h-link" href="mailto:azaidigitalstudio@gmail.com">azaidigitalstudio@gmail.com</a>
                </Reveal>
                <Reveal className="h-main" delay={0.1}>
                  <form className="contact-form" action="https://formsubmit.co/azaidigitalstudio@gmail.com" method="POST" target="azai-form-submit" onSubmit={handleSubmit} noValidate>
            <iframe name="azai-form-submit" title="Envio da solicitação" className="submit-frame" />
            <input type="hidden" name="_subject" value="Nova solicitação AZAI" />
            <input type="hidden" name="_replyto" value="" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="Recebido em" value="" />
            {sendError && <div className="submit-error" role="alert"><b>{language === 'pt' ? 'Não foi possível concluir o envio' : 'The request could not be sent'}</b><span>{language === 'pt' ? 'Tente novamente ou use o e-mail abaixo.' : 'Please try again or use the email below.'}</span></div>}
            <label>{copy.formName}<input name="name" autoComplete="name" placeholder={copy.formPlaceholderName} aria-invalid={!!errors.name} /><small>{errors.name}</small></label>
            <label>{copy.formEmail}<input name="email" type="email" autoComplete="email" inputMode="email" placeholder="voce@empresa.com" aria-invalid={!!errors.email} /><small>{errors.email}</small></label>
            <label>{copy.formPhone}
              <input name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="(00) 00000-0000" aria-invalid={!!errors.phone} />
              <small>{errors.phone}</small>
            </label>
            <label>{copy.formProject}
              <select name="project" defaultValue="" aria-invalid={!!errors.project}>
                <option value="" disabled>{copy.projectOptions[0]}</option>
                <option>{copy.projectOptions[1]}</option><option>{copy.projectOptions[2]}</option><option>{copy.projectOptions[3]}</option><option>{copy.projectOptions[4]}</option>
              </select>
              <small>{errors.project}</small>
            </label>
            <fieldset className="maintenance-options">
              <legend>{copy.maintenanceTitle}</legend>
              <label className="maintenance-choice">
                <input type="radio" name="maintenance" value={copy.maintenanceOneTimeValue} defaultChecked />
                <span><b>{copy.maintenanceOneTime}</b><small>{copy.maintenanceOneTimeDescription}</small></span>
              </label>
              <label className="maintenance-choice featured-maintenance">
                <input type="radio" name="maintenance" value={copy.maintenanceEssentialValue} />
                <span>
                  <b>{copy.maintenanceEssential} <strong>{language === 'pt' ? 'R$ 80/mês' : 'R$ 80/month'}</strong></b>
                  <small>{copy.maintenanceEssentialDescription}</small>
                </span>
              </label>
            </fieldset>
            <label>{copy.formAbout}<textarea name="message" rows={4} placeholder={copy.formPlaceholderAbout} aria-invalid={!!errors.message} /><small>{errors.message}</small></label>
            <button className="h-btn h-btn-block" type="submit" disabled={sending}>{sending ? copy.formSending : copy.formSend} <Arrow /></button>
          </form>
                </Reveal>
              </div>
            </section>
          </main>

          {submitted && (
            <div className="submit-modal" role="dialog" aria-modal="true" aria-labelledby="submit-title" onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSubmitted(false)
            }}>
              <m.div
                className="submit-modal-card"
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, ease }}
              >
                <div className="submit-orb" aria-hidden="true">
                  <span className="submit-orbit submit-orbit-a" />
                  <span className="submit-orbit submit-orbit-b" />
                  <svg viewBox="0 0 100 100">
                    <path d="M23 76L48 28c2-4 7-4 9 0l20 48H63L52 50 38 76H23z" />
                    <path className="submit-check" d="M38 51l8 8 17-18" />
                  </svg>
                </div>
                <p>{language === 'pt' ? 'Solicitação recebida' : 'Request received'}</p>
                <h2 id="submit-title">{language === 'pt' ? 'Seu projeto começou aqui.' : 'Your project starts here.'}</h2>
                <span>{language === 'pt' ? 'A AZAI recebeu os detalhes e entrará em contato em breve.' : 'AZAI received your details and will get in touch soon.'}</span>
                <button type="button" onClick={() => setSubmitted(false)}>{language === 'pt' ? 'Concluir' : 'Done'} <b>↗</b></button>
              </m.div>
            </div>
          )}

          <footer className="h-foot">
            <div className="h-wrap">
              <a className="h-logo" href="#inicio" aria-label="AZAI, início"><Mark id="gFoot" /><b>AZAI</b></a>
              <span>© 2026 AZAI Digital Studio</span>
              <div>
                <a className="h-link" href="https://instagram.com/azaidigitalstudio?cnvx=OWJjaGFid2V6Ymo0&utm_source=qr" target="_blank" rel="noopener noreferrer">Instagram</a>
                <a className="h-link" href="mailto:azaidigitalstudio@gmail.com">E-mail</a>
              </div>
            </div>
          </footer>
        </div>
      </LazyMotion>
    </MotionConfig>
  )
}

export default App
