import { type CSSProperties, type FormEvent, type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from 'framer-motion'
import PortalDemo from './PortalDemo'
import { confirmedSubmission, projectIds, validateContact, type ContactErrors, type ContactField, type Language } from './contact'

const faqs = [
  ['Quanto tempo leva para criar um site?', 'Projetos institucionais levam em média de 4 a 6 semanas. E-commerces e projetos mais complexos podem levar de 8 a 12 semanas, dependendo do escopo.'],
  ['Vocês cuidam do conteúdo e das imagens?', 'Sim. Podemos apoiar na estratégia de conteúdo, redação, curadoria de imagens e produção de elementos visuais quando necessário.'],
  ['O site será responsivo?', 'Todos os projetos são desenvolvidos para celular, tablet e desktop, com testes em diferentes resoluções.'],
  ['Vocês oferecem suporte após o lançamento?', 'Sim. Disponibilizamos planos de suporte, acompanhamento de performance e melhorias contínuas após a publicação.'],
  ['Como funcionam os portais colaborativos?', 'Desenvolvemos sistemas sob medida para integrar equipes e clientes, centralizar serviços e automatizar rotinas como agendamentos, confirmações e acompanhamento de atividades.'],
]

const translations = {
  pt: {
    skip: 'Pular para o conteúdo',
    nav: ['Serviços', 'Projetos', 'Processo', 'Dúvidas'],
    start: 'Iniciar projeto',
    agency: 'Estúdio de sites e sistemas digitais',
    heroTitleStart: 'Sites que dão vida à sua',
    heroTitleEnd: 'marca.',
    lead: 'Estratégia, design e código sob medida para fortalecer marcas e simplificar operações, de sites a portais colaborativos.',
    startProject: 'Iniciar um projeto',
    viewProjects: 'Ver projetos',
    available: 'DISPONÍVEL',
    stats: [['Estratégia', 'planejamento claro'], ['Design', 'identidade memorável'], ['Desenvolvimento', 'performance e suporte']],
    marquee: ['Websites estratégicos', 'Experiências responsivas', 'Identidade digital', 'Conversão e performance', 'Portais colaborativos'],
    yourImage: 'Sua imagem aqui',
    sections: ['O que fazemos', 'Demonstrações', 'Por que a AZAI', 'Como funciona', 'Dúvidas', 'Contato'],
    servicesTitle: ['Design com propósito.', 'Resultado com direção.'],
    projectsTitle: ['Conceitos criados', 'pela AZAI.'],
    services: [
      ['Sites institucionais', 'Presença digital clara, rápida e pensada para fortalecer sua autoridade.', 'Estratégia & conteúdo'],
      ['E-commerce', 'Lojas que transformam interesse em compra com jornadas simples e eficientes.', 'UX & conversão'],
      ['Landing pages', 'Páginas objetivas para campanhas, lançamentos e captação de leads.', 'Performance & mídia'],
      ['Portais colaborativos', 'Sistemas personalizados que conectam clientes e equipes, automatizam agendamentos e organizam serviços, processos e informações em um só lugar.', 'Automação & gestão de processos'],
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
    projectOptions: ['Selecione uma opção', 'Site institucional', 'E-commerce', 'Landing page', 'Portal colaborativo / sistema', 'Outro projeto'],
    formPrivacy: 'Usamos seus dados para responder à sua solicitação. O formulário é processado pelo serviço FormSubmit. Você também pode solicitar atendimento diretamente por e-mail.',
    whatsappConsent: 'Autorizo, de forma opcional, a AZAI a enviar informações e ofertas sobre criação de sites pelo WhatsApp informado. Posso cancelar a qualquer momento.',
    contactShort: 'Contato',
    demoLabel: 'Projeto conceitual · demonstração',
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
    agency: 'Website and digital systems studio',
    heroTitleStart: 'Websites that bring your',
    heroTitleEnd: 'brand to life.',
    lead: 'Strategy, design and custom code to strengthen brands and simplify operations, from websites to collaborative portals.',
    startProject: 'Start a project',
    viewProjects: 'View projects',
    available: 'AVAILABLE',
    stats: [['Strategy', 'clear planning'], ['Design', 'memorable identity'], ['Development', 'performance and support']],
    marquee: ['Strategic websites', 'Responsive experiences', 'Digital identity', 'Conversion and performance', 'Collaborative portals'],
    yourImage: 'Your image here',
    sections: ['What we do', 'Demos', 'Why AZAI', 'How it works', 'FAQ', 'Contact'],
    servicesTitle: ['Purposeful design.', 'Direction that delivers.'],
    projectsTitle: ['Concepts created', 'by AZAI.'],
    services: [
      ['Institutional websites', 'A clear, fast digital presence designed to strengthen your authority.', 'Strategy & content'],
      ['E-commerce', 'Stores that turn interest into purchases through simple, efficient journeys.', 'UX & conversion'],
      ['Landing pages', 'Focused pages for campaigns, launches and lead generation.', 'Performance & media'],
      ['Collaborative portals', 'Custom systems that connect customers and teams, automate scheduling, and centralize services, workflows and information.', 'Automation & process management'],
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
    projectOptions: ['Select an option', 'Institutional website', 'E-commerce', 'Landing page', 'Collaborative portal / system', 'Other project'],
    formPrivacy: 'We use your details to respond to your request. This form is processed by FormSubmit. You can also reach us directly by email.',
    whatsappConsent: 'Optional: I agree to receive information and website creation offers from AZAI via the WhatsApp number provided. I can opt out at any time.',
    contactShort: 'Contact',
    demoLabel: 'Concept project · demonstration',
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
  const flagId = useId()
  if (country === 'br') {
    return (
      <svg viewBox="0 0 44 30" aria-hidden="true">
        <defs><clipPath id={flagId}><rect width="44" height="30" rx="5" /></clipPath></defs>
        <g clipPath={`url(#${flagId})`}>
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
      <defs><clipPath id={flagId}><rect width="44" height="30" rx="5" /></clipPath></defs>
      <g clipPath={`url(#${flagId})`}>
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
  return <svg aria-hidden="true" className="h-arr" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 12 12 4M4.5 4H12v7.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
}

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reducedMotion = useReducedMotion()
  return (
    <m.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      {children}
    </m.div>
  )
}

const asset = (name: string) => `${import.meta.env.BASE_URL}portfolio/${name}.webp`

function DemoImage({ name, alt, eager = false, className }: { name: string; alt: string; eager?: boolean; className?: string }) {
  return <img src={asset(name)} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" fetchPriority={eager ? 'high' : 'auto'} />
}

function CommerceDemo({ language }: { language: Language }) {
  const [cart, setCart] = useState<Record<string, number>>({})
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [query, setQuery] = useState('')
  const en = language === 'en'
  const products = [
    { id: 'palette', name: en ? 'Essential Palette' : 'Paleta Essencial', category: en ? 'Eyes' : 'Olhos', price: 189, image: 'beauty-palette' },
    { id: 'highlight', name: en ? 'Lumière Highlighter' : 'Iluminador Lumière', category: en ? 'Face' : 'Rosto', price: 129, image: 'beauty-highlight' },
    { id: 'lipstick', name: en ? 'Atelier Lipstick' : 'Batom Atelier', category: en ? 'Lips' : 'Lábios', price: 89, image: 'beauty-lipstick' },
  ]
  const bagCount = Object.values(cart).reduce((total, quantity) => total + quantity, 0)
  const total = products.reduce((sum, product) => sum + product.price * (cart[product.id] || 0), 0)
  const money = (amount: number) => new Intl.NumberFormat(en ? 'en-US' : 'pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(amount)
  const changeCart = (id: string, delta: number) => setCart(previous => ({ ...previous, [id]: Math.max(0, (previous[id] || 0) + delta) }))
  const visibleProducts = products.filter(product => `${product.name} ${product.category}`.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()))
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === 'Escape') { setCartOpen(false); setMenuOpen(false) } }
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [])
  return (
    <main className="commerce-demo" lang={en ? 'en' : 'pt-BR'}>
      <a className="commerce-back" href="#projetos">{en ? '← Back to AZAI' : '← Voltar à AZAI'}</a>
      <div className="commerce-announcement">{en ? 'Concept store · no actual purchases' : 'Loja demonstrativa · sem compras reais'}</div>
      <header className="commerce-header">
        <button type="button" className="commerce-menu" aria-label={en ? 'Open menu' : 'Abrir menu'} aria-expanded={menuOpen} aria-controls="commerce-navigation" onClick={() => setMenuOpen(!menuOpen)}><i /><i /></button>
        <a className="commerce-brand" href="#ecommerce" aria-label="AURA Beauty">AURA<span>BEAUTY</span></a>
        <nav id="commerce-navigation" className={menuOpen ? 'commerce-nav open' : 'commerce-nav'} aria-label={en ? 'Categories' : 'Categorias'}>
          <a href="#ecommerce-produtos" onClick={() => setMenuOpen(false)}>{en ? 'Collection' : 'Coleção'}</a>
          <a href="#ecommerce-campanha" onClick={() => setMenuOpen(false)}>{en ? 'Highlights' : 'Destaques'}</a>
          <a href="#ecommerce-projeto" onClick={() => setMenuOpen(false)}>{en ? 'About' : 'Sobre'}</a>
        </nav>
        <div className="commerce-actions"><button type="button" aria-expanded={cartOpen} aria-controls="demo-cart" className="commerce-bag" aria-label={en ? `Bag, ${bagCount} items` : `Sacola, ${bagCount} itens`} onClick={() => setCartOpen(!cartOpen)}>{en ? 'Bag' : 'Sacola'} <b aria-live="polite">{bagCount}</b></button></div>
        {cartOpen && <section className="commerce-cart" id="demo-cart" aria-label={en ? 'Shopping bag' : 'Sacola'}>
          <div className="cart-title"><h2>{en ? 'Your bag' : 'Sua sacola'}</h2><button type="button" onClick={() => setCartOpen(false)} aria-label={en ? 'Close bag' : 'Fechar sacola'}>×</button></div>
          {bagCount === 0 ? <p>{en ? 'Your bag is empty.' : 'Sua sacola está vazia.'}</p> : products.filter(product => cart[product.id] > 0).map(product => <div className="cart-row" key={product.id}><div><strong>{product.name}</strong><small>{money(product.price * cart[product.id])}</small></div><div className="cart-quantity"><button type="button" aria-label={en ? `Remove one ${product.name}` : `Remover um ${product.name}`} onClick={() => changeCart(product.id, -1)}>−</button><span>{cart[product.id]}</span><button type="button" aria-label={en ? `Add one ${product.name}` : `Adicionar um ${product.name}`} onClick={() => changeCart(product.id, 1)}>+</button></div></div>)}
          <p className="cart-total"><strong>Total</strong><strong>{money(total)}</strong></p><small>{en ? 'Portfolio demonstration. Checkout is not available.' : 'Demonstração de portfólio. Não há pagamento ou finalização real.'}</small>
        </section>}
      </header>
      <section className="commerce-hero" id="ecommerce">
        <div className="commerce-hero-copy">
          <p>{en ? 'New collection · limited edition' : 'Nova coleção · edição limitada'}</p>
          <h1>{en ? 'Color that' : 'Cor que'}<br /><em>{en ? 'expresses you.' : 'expressa você.'}</em></h1>
          <span>{en ? 'Refined textures, intense pigments and a flawless finish for everyday rituals.' : 'Texturas sofisticadas, pigmentação intensa e acabamento impecável para transformar o cotidiano.'}</span>
          <a href="#ecommerce-produtos">{en ? 'Explore the collection' : 'Conhecer a coleção'} <b>→</b></a>
        </div>
        <div className="commerce-hero-image"><DemoImage name="beauty-hero" alt={en ? 'Editorial cosmetics collection' : 'Coleção editorial de maquiagem'} eager /><div className="commerce-product-tag"><span>01</span><p>{en ? 'Essentials' : 'Essenciais'}</p></div></div>
      </section>
      <section className="commerce-campaign" id="ecommerce-campanha">
        <div className="commerce-campaign-copy"><p>{en ? 'Discovery · Texture · Finish' : 'Descoberta · Textura · Acabamento'}</p><h2>{en ? 'Beauty begins in the details.' : 'A beleza começa no detalhe.'}</h2></div>
        <div className="commerce-campaign-image"><DemoImage name="beauty-detail" alt={en ? 'Eyeshadow, highlighter and lipstick' : 'Paleta, iluminador e batom'} /></div>
      </section>
      <section className="commerce-products" id="ecommerce-produtos">
        <div className="commerce-section-title"><div><p>{en ? 'Curated selection' : 'Seleção do momento'}</p><h2>{en ? 'Essentials for creating.' : 'Essenciais para criar.'}</h2></div><label className="commerce-search">{en ? 'Search products' : 'Buscar produtos'}<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder={en ? 'Search...' : 'Pesquisar...'} /></label></div>
        <div className="commerce-product-grid">
          {visibleProducts.map(product => <article className="commerce-product" key={product.id}><div className="commerce-product-image"><DemoImage name={product.image} alt={product.name} />{product.id === 'palette' && <small>{en ? 'New' : 'Novidade'}</small>}</div><div className="commerce-product-info"><div><p>{product.category}</p><h3>{product.name}</h3></div><strong>{money(product.price)}</strong></div><button type="button" onClick={() => changeCart(product.id, 1)}>{en ? 'Add to bag' : 'Adicionar à sacola'} <span>+</span></button></article>)}
        </div>
        {visibleProducts.length === 0 && <p role="status">{en ? 'No products found.' : 'Nenhum produto encontrado.'}</p>}
      </section>
      <section className="commerce-editorial"><DemoImage name="beauty-hero" alt={en ? 'Beauty editorial' : 'Editorial de beleza'} /><div><p>Editorial</p><h2>{en ? 'An easy routine, an expression of your own.' : 'Uma rotina leve, uma expressão própria.'}</h2><a href="#ecommerce-produtos">{en ? 'Explore makeup' : 'Explorar maquiagem'} <span>→</span></a></div></section>
      <section className="commerce-project" id="ecommerce-projeto"><p>{en ? 'Concept demonstration' : 'Modelo demonstrativo'}</p><h2>{en ? 'A concept store created by AZAI to showcase an e-commerce experience.' : 'Este é um conceito de loja criado pela AZAI para apresentar uma experiência de e-commerce.'}</h2><a href="#projetos">{en ? 'Return to AZAI' : 'Voltar para a AZAI'} <span>↗</span></a></section>
    </main>
  )
}

function ArchitectureDemo({ language }: { language: Language }) {
  const en = language === 'en'
  return (
    <main className="architecture-demo" lang={en ? "en" : "pt-BR"}>
      <header className="architecture-header">
        <a className="architecture-logo" href="#arquitetura" aria-label={en ? "Architecture concept" : "Projeto de arquitetura"}>PROJETO<span>°</span></a>
        <nav aria-label={en ? "Demo navigation" : "Navegação do modelo"}>
          <a href="#arquitetura-projetos">{en ? 'Projects' : 'Projetos'}</a>
          <a href="#arquitetura-estudio">{en ? 'Studio' : 'Estúdio'}</a>
          <a href="#arquitetura-jornal">Journal</a>
          <a href="#arquitetura-contato">{en ? 'Contact' : 'Contato'}</a>
        </nav>
        <a className="architecture-back" href="#projetos">{language === 'en' ? '← Back to AZAI' : '← Voltar à AZAI'}</a>
      </header>

      <section className="architecture-hero" id="arquitetura">
        <div className="architecture-hero-media">
          <DemoImage name="architecture-hero" alt={en ? "Conceptual travertine and timber home with reflecting pool" : "Casa conceitual de travertino e madeira com espelho d’água"} eager />
        </div>
        <div className="architecture-hero-copy">
          <p className="architecture-kicker">{en ? 'Architecture · Interiors · Concept' : 'Arquitetura · Interiores · Conceito'}</p>
          <h1>{en ? 'Spaces that' : 'Espaços que'}<br /><em>{en ? 'make sense.' : 'fazem sentido.'}</em></h1>
          <a className="architecture-link" href="#arquitetura-projetos">{en ? 'View projects' : 'Ver projetos'} <span>↘</span></a>
        </div>
        <div className="architecture-index"><span>{en ? 'Project' : 'Projeto'}</span><b>01</b><i /></div>
      </section>

      <section className="architecture-intro" id="arquitetura-estudio">
        <div className="architecture-intro-label"><span>01</span><p>Manifesto</p></div>
        <div className="architecture-intro-main">
          <h2>{en ? 'Architecture is more than what we see. It is how a place becomes part of life.' : 'Arquitetura não é apenas o que se vê. É a forma como o lugar se torna parte da vida.'}</h2>
          <div className="architecture-intro-detail">
            <p>{en ? 'We combine technical precision and spatial sensitivity to create clear, enduring spaces connected to the people who inhabit them.' : 'Combinamos precisão técnica e sensibilidade espacial para criar ambientes claros, duradouros e profundamente conectados às pessoas que os habitam.'}</p>
            <a href="#arquitetura-contato">{en ? 'Meet the studio' : 'Conhecer o estúdio'} <span>→</span></a>
          </div>
        </div>
      </section>

      <section className="architecture-projects" id="arquitetura-projetos">
        <div className="architecture-section-title">
          <div className="architecture-intro-label"><span>02</span><p>{en ? 'Projects' : 'Projetos'}</p></div>
          <h2>{en ? 'Homes and places' : 'Casas e lugares'}<br /><em>{en ? 'with presence.' : 'com presença.'}</em></h2>
        </div>
        <div className="architecture-gallery">
          <article className="architecture-project architecture-project-large">
            <div className="architecture-project-card">
              <div className="architecture-project-image"><DemoImage name="architecture-hero" alt={en ? "Facade of a contemporary home" : "Fachada de uma casa contemporânea"} /></div>
              <div className="architecture-project-meta"><span>01</span><div><h3>{en ? 'Water House' : 'Casa das Águas'}</h3><p>{en ? 'Residence · Concept' : 'Residência · Conceito'}</p></div></div>
            </div>
          </article>
          <article className="architecture-project architecture-project-offset">
            <div className="architecture-project-card">
              <div className="architecture-project-image"><DemoImage name="architecture-detail" alt={en ? "Interior courtyard of a conceptual residence" : "Pátio interno de uma residência conceitual"} /></div>
              <div className="architecture-project-meta"><span>02</span><div><h3>{en ? 'Urban Curve' : 'Curva Urbana'}</h3><p>{en ? 'Residential · Concept' : 'Residencial · Conceito'}</p></div></div>
            </div>
          </article>
        </div>
      </section>

      <section className="architecture-journal" id="arquitetura-jornal">
        <div className="architecture-intro-label"><span>03</span><p>Journal</p></div>
        <div>
          <h2>{en ? 'Notes on' : 'Notas sobre'}<br />{en ? 'place and permanence.' : 'lugar e permanência.'}</h2>
          <article><span>{en ? 'Materials' : 'Materialidades'}</span><p>{en ? 'The quiet power of natural materials.' : 'A força silenciosa dos materiais naturais.'}</p><b>5 min</b></article>
          <article><span>{en ? 'Projects' : 'Projetos'}</span><p>{en ? 'When architecture begins with everyday life.' : 'Quando a arquitetura começa pela rotina.'}</p><b>7 min</b></article>
        </div>
      </section>

      <section className="architecture-contact" id="arquitetura-contato">
        <p>{en ? 'Start a conversation' : 'Iniciar uma conversa'}</p>
        <h2>{en ? 'Let’s create a place shaped around you.' : 'Vamos criar um lugar que tenha a sua medida.'}</h2>
        <a href="mailto:azaidigitalstudio@gmail.com">{en ? 'Talk to AZAI' : 'Falar com a AZAI'} <span>↗</span></a>
      </section>

      <footer className="architecture-footer">
        <a className="architecture-logo" href="#arquitetura">PROJETO<span>°</span></a>
        <p>{en ? 'Concept demonstration' : 'Modelo demonstrativo'}<br />{en ? 'Architecture & interiors' : 'Arquitetura & interiores'}</p>
        <a href="#projetos">{en ? 'Back to AZAI ↗' : 'Voltar à AZAI ↗'}</a>
      </footer>
    </main>
  )
}

function App() {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('azai-language') === 'en' ? 'en' : 'pt' } catch { return 'pt' }
  })
  const [openFaq, setOpenFaq] = useState<number>(0)
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [sendError, setSendError] = useState(false)
  const [errors, setErrors] = useState<ContactErrors>({})
  const busyRef = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const successDialog = useRef<HTMLDialogElement>(null)
  const [route, setRoute] = useState(window.location.hash)
  const [scrolled, setScrolled] = useState(false)
  const [languageOpen, setLanguageOpen] = useState(false)

  useEffect(() => {
    const updateRoute = () => {
      setRoute(window.location.hash)
      setLanguageOpen(false)
      if (window.location.hash === '#arquitetura' || window.location.hash === '#ecommerce' || window.location.hash === '#portal') window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', updateRoute)
    return () => window.removeEventListener('hashchange', updateRoute)
  }, [])

  useEffect(() => {
    if (!route || route === '#arquitetura' || route === '#ecommerce' || route === '#portal') return
    const frame = requestAnimationFrame(() => document.getElementById(route.slice(1))?.scrollIntoView({ behavior: 'instant' }))
    return () => cancelAnimationFrame(frame)
  }, [route])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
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
      ? route.startsWith('#arquitetura') ? 'Architecture website model | AZAI Digital Studio' : route.startsWith('#ecommerce') ? 'E-commerce model | AZAI Digital Studio' : route === '#portal' ? 'Collaborative portal demo | AZAI Digital Studio' : 'AZAI Digital Studio | Websites, e-commerce and collaborative portals'
      : route.startsWith('#arquitetura') ? 'Modelo de site para arquitetura | AZAI Digital Studio' : route.startsWith('#ecommerce') ? 'Modelo de e-commerce | AZAI Digital Studio' : route === '#portal' ? 'Demonstração de portal colaborativo | AZAI Digital Studio' : 'AZAI Digital Studio | Criação de sites, e-commerce e portais colaborativos'
    let d = document.querySelector('meta[name="description"]')
    if (!d) { d = document.createElement('meta'); d.setAttribute('name', 'description'); document.head.appendChild(d) }
    d.setAttribute('content', language === 'en'
      ? 'Digital studio creating custom websites, e-commerce, landing pages and collaborative portals for service automation.'
      : 'Estúdio de criação de sites, e-commerce, landing pages e portais colaborativos sob medida para automatizar serviços e organizar operações.')
  }, [route, language])

  useEffect(() => {
    const dialog = successDialog.current
    if (submitted && dialog && !dialog.open) dialog.showModal()
  }, [submitted])

  useEffect(() => {
    try { localStorage.setItem('azai-language', language) } catch { /* private browsing may block storage */ }
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    setErrors({})
  }, [language])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busyRef.current) return
    const form = event.currentTarget
    const data = new FormData(form)
    const values = Object.fromEntries(
      (['name', 'email', 'phone', 'project', 'message'] as ContactField[]).map(key => [key, String(data.get(key) || '').trim()])
    ) as Record<ContactField, string>
    const nextErrors = validateContact(values, language)
    setErrors(nextErrors)
    setSendError(false)
    if (Object.keys(nextErrors).length) {
      form.querySelector<HTMLElement>(`[name="${Object.keys(nextErrors)[0]}"]`)?.focus()
      return
    }
    // Spam trap: do not submit hidden-field values.
    if (String(data.get('_honey') || '')) return
    busyRef.current = true
    setSending(true)
    setSubmitted(false)
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 15000)
    const project = copy.projectOptions[projectIds.indexOf(values.project as typeof projectIds[number]) + 1]
    const maintenance = data.get('maintenance') === 'essential' ? copy.maintenanceEssentialValue : copy.maintenanceOneTimeValue
    const optedIn = data.get('whatsappOptIn') === 'yes'
    try {
      const response = await fetch('https://formsubmit.co/ajax/azaidigitalstudio@gmail.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          phone: values.phone,
          project,
          maintenance,
          message: values.message,
          'Idioma': language === 'pt' ? 'pt-BR' : 'en',
          'Consentimento de marketing no WhatsApp': optedIn ? 'SIM / YES' : 'NÃO / NO',
          'Texto de consentimento exibido': optedIn ? copy.whatsappConsent : '',
          'Recebido em (UTC)': new Date().toISOString(),
          _subject: 'Nova solicitação AZAI',
          _replyto: values.email,
          _template: 'table',
          _honey: '',
        }),
      })
      const result: unknown = await response.json().catch(() => null)
      if (!confirmedSubmission(response.ok, result)) throw new Error('Unconfirmed response')
      setSubmitted(true)
      form.reset()
    } catch {
      setSubmitted(false)
      setSendError(true)
    } finally {
      window.clearTimeout(timeout)
      busyRef.current = false
      setSending(false)
    }
  }

  if (route.startsWith('#arquitetura')) return <ArchitectureDemo language={language} />
  if (route.startsWith('#ecommerce')) return <CommerceDemo language={language} />
  if (route === '#portal') return <PortalDemo language={language} />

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
    { href: '#arquitetura', img: 'architecture-hero', alt: language === 'pt' ? 'Conceito de arquitetura contemporânea' : 'Contemporary architecture concept', title: 'ARK / Studio', type: language === 'pt' ? 'Institucional · Arquitetura' : 'Website · Architecture' },
    { href: '#ecommerce', img: 'beauty-hero', alt: language === 'pt' ? 'Coleção de cosméticos conceitual' : 'Concept cosmetics collection', title: 'AURA Beauty', type: language === 'pt' ? 'E-commerce · Beleza' : 'E-commerce · Beauty' },
    { href: '#portal', img: 'portal-preview', alt: language === 'pt' ? 'Painel Studio Flow com indicadores e agenda da equipe' : 'Studio Flow dashboard with metrics and team calendar', title: 'Studio Flow', type: language === 'pt' ? 'Portal colaborativo · Automação de serviços' : 'Collaborative portal · Service automation' },
  ]

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation}>
        <div className="h">
          <a className="h-skip" href="#conteudo">{copy.skip}</a>
          <header className={scrolled ? 'h-header is-scrolled' : 'h-header'}>
            <a className="h-logo" href="#inicio" aria-label={language === 'pt' ? 'AZAI Digital Studio, início' : 'AZAI Digital Studio, home'}><Mark id="gLogo" /><b>AZAI</b><span>Digital Studio</span></a>
            <div className="h-language-mobile" aria-label="Idioma / Language">
              <button
                type="button"
                className="h-language-trigger"
                aria-label={language === 'pt' ? 'Selecionar idioma' : 'Choose language'}
                aria-expanded={languageOpen}
                onClick={() => setLanguageOpen((open) => !open)}
              >
                <span className="h-language-flag"><LanguageFlag country={language === 'pt' ? 'br' : 'us'} /></span>
                <b>{language === 'pt' ? 'PT' : 'EN'}</b>
                <i aria-hidden="true">⌄</i>
              </button>
              {languageOpen && (
                <div className="h-language-panel" role="group" aria-label={language === 'pt' ? 'Selecionar idioma' : 'Choose language'}>
                  <button type="button" aria-pressed={language === 'pt'} className={language === 'pt' ? 'h-language-option selected' : 'h-language-option'} onClick={() => { setLanguage('pt'); setLanguageOpen(false) }}>
                    <span className="h-language-flag"><LanguageFlag country="br" /></span><b>Português</b>
                  </button>
                  <button type="button" aria-pressed={language === 'en'} className={language === 'en' ? 'h-language-option selected' : 'h-language-option'} onClick={() => { setLanguage('en'); setLanguageOpen(false) }}>
                    <span className="h-language-flag"><LanguageFlag country="us" /></span><b>English</b>
                  </button>
                </div>
              )}
            </div>
            <a className="h-mobile-contact" href="#contato">{copy.contactShort} <Arrow /></a>
            <nav className="h-nav" aria-label={language === 'pt' ? 'Menu principal' : 'Main menu'}>
              {links.map(([href, label], i) => <a key={href} className="h-link" href={href} style={{ '--i': i } as CSSProperties} >{label}</a>)}
              <div className="h-language" aria-label="Idioma / Language">
                <span>Idioma</span>
                <button
                  type="button"
                  className="h-language-trigger"
                  aria-label={language === 'pt' ? 'Selecionar idioma' : 'Choose language'}
                  aria-expanded={languageOpen}
                  onClick={() => setLanguageOpen((open) => !open)}
                >
                  <span className="h-language-flag"><LanguageFlag country={language === 'pt' ? 'br' : 'us'} /></span>
                  <b>{language === 'pt' ? 'Português' : 'English'}</b>
                  <i aria-hidden="true">⌄</i>
                </button>
                {languageOpen && (
                  <div className="h-language-panel" role="group" aria-label={language === 'pt' ? 'Selecionar idioma' : 'Choose language'}>
                    <button type="button" aria-pressed={language === 'pt'} className={language === 'pt' ? 'h-language-option selected' : 'h-language-option'} onClick={() => { setLanguage('pt'); setLanguageOpen(false) }}>
                      <span className="h-language-flag"><LanguageFlag country="br" /></span><b>Português</b>
                    </button>
                    <button type="button" aria-pressed={language === 'en'} className={language === 'en' ? 'h-language-option selected' : 'h-language-option'} onClick={() => { setLanguage('en'); setLanguageOpen(false) }}>
                      <span className="h-language-flag"><LanguageFlag country="us" /></span><b>English</b>
                    </button>
                  </div>
                )}
              </div>
              <a className="h-btn h-btn-sm" href="#contato" >{copy.start} <Arrow /></a>
            </nav>
          </header>

          <main id="conteudo" tabIndex={-1}>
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
                      aria-hidden="true"
                      onPointerMove={(event) => {
                        if (event.pointerType !== 'mouse') return
                        const rect = event.currentTarget.getBoundingClientRect()
                        event.currentTarget.style.setProperty('--mx', `${((event.clientX - rect.left) / rect.width) * 100}%`)
                        event.currentTarget.style.setProperty('--my', `${((event.clientY - rect.top) / rect.height) * 100}%`)
                      }}
                      onPointerLeave={(event) => {
                        event.currentTarget.style.removeProperty('--mx')
                        event.currentTarget.style.removeProperty('--my')
                      }}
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
                      <a href={p.href} style={{ display: 'block' }} aria-label={`${language === 'pt' ? 'Ver modelo' : 'View demo'}: ${p.title}`}>
                        <div className="h-frame"><div className="h-bar"><i /><i /><i /><span>{language === 'pt' ? 'exemplo de site' : 'website example'}</span></div><div className="h-img">{p.href === '#portal' ? <img src={`${import.meta.env.BASE_URL}portfolio/portal-preview.png`} alt={p.alt} loading="lazy" decoding="async" /> : <DemoImage name={p.img} alt={p.alt} />}<span className="h-demo-label">{copy.demoLabel}</span></div></div>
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
                    ['How do collaborative portals work?', 'We build custom systems connecting teams and customers, centralizing services and automating scheduling, confirmations and activity tracking.'],
                  ]).map(([q, a], i) => (
                    <Reveal key={q} delay={i * 0.06}>
                      <div className={openFaq === i ? 'h-faq open' : 'h-faq'}>
                        <button id={`faq-question-${i}`} type="button" onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} aria-controls={`faq-answer-${i}`}><span>{q}</span><i aria-hidden="true" /></button>
                        <div className="h-faq-a" id={`faq-answer-${i}`} role="region" aria-labelledby={`faq-question-${i}`} aria-hidden={openFaq !== i}><div><p>{a}</p></div></div>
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
                  <form className="contact-form" ref={formRef} onSubmit={handleSubmit} noValidate aria-busy={sending}>
                    <div className="h-honeypot" aria-hidden="true"><label>Leave blank<input name="_honey" tabIndex={-1} autoComplete="off" /></label></div>
                    {sendError && <div className="submit-error" role="alert"><b>{language === 'pt' ? 'Não conseguimos confirmar o envio' : 'We could not confirm your request'}</b><span>{language === 'pt' ? 'Seus dados foram preservados. Confira antes de tentar novamente ou envie e-mail diretamente.' : 'Your details are preserved. Check before retrying or email us directly.'}</span><a href="mailto:azaidigitalstudio@gmail.com">azaidigitalstudio@gmail.com</a></div>}
                    <label>{copy.formName}<input name="name" autoComplete="name" required maxLength={100} placeholder={copy.formPlaceholderName} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'error-name' : undefined} /><small id="error-name">{errors.name}</small></label>
                    <label>{copy.formEmail}<input name="email" type="email" autoComplete="email" inputMode="email" required maxLength={254} placeholder="voce@empresa.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'error-email' : undefined} /><small id="error-email">{errors.email}</small></label>
                    <label>{copy.formPhone}<input name="phone" type="tel" autoComplete="tel" inputMode="tel" required maxLength={32} placeholder={language === 'pt' ? '+55 11 99999-9999' : '+1 202 555 0100'} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? 'error-phone' : undefined} /><small id="error-phone">{errors.phone}</small></label>
                    <label>{copy.formProject}<select name="project" defaultValue="" required aria-invalid={!!errors.project} aria-describedby={errors.project ? 'error-project' : undefined}><option value="" disabled>{copy.projectOptions[0]}</option>{projectIds.map((id, index) => <option key={id} value={id}>{copy.projectOptions[index + 1]}</option>)}</select><small id="error-project">{errors.project}</small></label>
                    <fieldset className="maintenance-options"><legend>{copy.maintenanceTitle}</legend>
                      <label className="maintenance-choice"><input type="radio" name="maintenance" value="one-time" defaultChecked /><span><b>{copy.maintenanceOneTime}</b><small>{copy.maintenanceOneTimeDescription}</small></span></label>
                      <label className="maintenance-choice featured-maintenance"><input type="radio" name="maintenance" value="essential" /><span><b>{copy.maintenanceEssential} <strong>{language === 'pt' ? 'R$ 80/mês' : 'R$ 80/month'}</strong></b><small>{copy.maintenanceEssentialDescription}</small></span></label>
                    </fieldset>
                    <label>{copy.formAbout}<textarea name="message" rows={4} maxLength={2000} required placeholder={copy.formPlaceholderAbout} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'error-message' : undefined} /><small id="error-message">{errors.message}</small></label>
                    <p className="h-form-privacy">{copy.formPrivacy}</p>
                    <label className="h-consent"><input type="checkbox" name="whatsappOptIn" value="yes" /><span>{copy.whatsappConsent}</span></label>
                    <button className="h-btn h-btn-block" type="submit" disabled={sending} aria-live="polite">{sending ? copy.formSending : copy.formSend} <Arrow /></button>
                  </form>
                </Reveal>
              </div>
            </section>
          </main>

          {submitted && (
            <dialog className="submit-modal" ref={successDialog} aria-labelledby="submit-title" onClose={() => setSubmitted(false)} onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close() }}>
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
                <p>{language === 'pt' ? 'Envio confirmado' : 'Submission confirmed'}</p>
                <h2 id="submit-title">{language === 'pt' ? 'Seu projeto começou aqui.' : 'Your project starts here.'}</h2>
                <span>{language === 'pt' ? 'O serviço de formulário aceitou sua solicitação. Acompanhe seu e-mail para os próximos passos.' : 'The form service accepted your request. Check your email for next steps.'}</span>
                <button type="button" autoFocus onClick={() => successDialog.current?.close()}>{language === 'pt' ? 'Concluir' : 'Done'} <b>↗</b></button>
              </m.div>
            </dialog>
          )}

          <footer className="h-foot">
            <div className="h-wrap">
              <a className="h-logo" href="#inicio" aria-label={language === 'pt' ? 'AZAI, início' : 'AZAI, home'}><Mark id="gFoot" /><b>AZAI</b></a>
              <span>© {new Date().getFullYear()} AZAI Digital Studio</span>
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
