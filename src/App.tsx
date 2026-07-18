import { useEffect, useState } from 'react'
import { EnquiryForm } from './components/EnquiryForm'
import { Icon } from './components/Icon'

const services = [
  {
    icon: 'compass' as const,
    number: '01',
    title: 'Course & career guidance',
    text: 'Turn your interests, qualifications and goals into a considered study plan.',
  },
  {
    icon: 'document' as const,
    number: '02',
    title: 'Application support',
    text: 'Build a clear, complete application with help at every important stage.',
  },
  {
    icon: 'plane' as const,
    number: '03',
    title: 'Visa preparation',
    text: 'Prepare your documents and approach the visa process with more confidence.',
  },
  {
    icon: 'cap' as const,
    number: '04',
    title: 'Pre-departure guidance',
    text: 'Feel ready for the practical details that come before your first day on campus.',
  },
]

const steps = [
  ['Listen', 'We begin with your academic background, ambitions and concerns.'],
  ['Plan', 'Together, we identify suitable study options and a realistic route forward.'],
  ['Prepare', 'You receive clear support as you bring your applications and documents together.'],
  ['Move forward', 'We help you get ready for the next stage with clarity and confidence.'],
]

const faqs = [
  ['When should I begin planning to study abroad?', 'Earlier is usually better. Starting several months before your intended intake gives you more time to explore course options, prepare documents and meet deadlines.'],
  ['Can you help me choose a course?', 'Yes. We start with your academic profile, interests and career direction, then help you compare pathways that are a practical match for you.'],
  ['Do you help with visa preparation?', 'We can help you organise the required documentation and understand the process. Final visa decisions always remain with the relevant authorities.'],
  ['What should I bring to my first consultation?', 'Any available academic transcripts, test scores, your preferred destination or subject area, and a rough idea of your intake timeline are all helpful.'],
]

function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const close = () => setOpen(false)
    window.addEventListener('resize', close)
    return () => window.removeEventListener('resize', close)
  }, [])

  const navigate = () => setOpen(false)

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <a className="brand" href="#top" aria-label="Edugator Consultants — home">
          <img src="/edugator-logo.jpg" alt="Edugator Consultants" />
        </a>
        <button className="menu-button" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          <span className="sr-only">{open ? 'Close' : 'Open'} navigation</span>
          <Icon name={open ? 'x' : 'menu'} />
        </button>
        <nav className={open ? 'site-nav site-nav--open' : 'site-nav'} id="site-navigation" aria-label="Main navigation">
          <a onClick={navigate} href="#services">Services</a>
          <a onClick={navigate} href="#journey">Your journey</a>
          <a onClick={navigate} href="#about">Why Edugator</a>
          <a onClick={navigate} href="#faq">FAQs</a>
          <a className="button button--small button--primary" onClick={navigate} href="#contact">Book a consultation <Icon name="arrow" size={16} /></a>
        </nav>
      </div>
    </header>
  )
}

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <img className="hero__image" src="/edugator-hero.webp" alt="Students planning their university journey together" fetchPriority="high" />
      <div className="hero__veil" />
      <div className="container hero__content">
        <div className="hero__copy">
          <p className="hero__kicker"><span /><span>Guidance for your next academic chapter</span></p>
          <h1 id="hero-title">Build your future with a <em>clearer</em> path.</h1>
          <p className="hero__lead">Edugator helps students in Pakistan navigate study choices, university applications and the journey ahead with steady, practical guidance.</p>
          <div className="hero__actions">
            <a className="button button--primary" href="#contact">Plan my next step <Icon name="arrow" size={18} /></a>
            <a className="text-link" href="#services">Explore our services <Icon name="arrow" size={17} /></a>
          </div>
          <ul className="hero__points" aria-label="What Edugator can help with">
            <li><Icon name="check" size={17} /> Student-first advice</li>
            <li><Icon name="check" size={17} /> Clear application support</li>
            <li><Icon name="check" size={17} /> Guidance from Pakistan</li>
          </ul>
        </div>
      </div>
      <a className="scroll-cue" href="#services" aria-label="Scroll to services"><span /> Discover more</a>
    </section>
  )
}

function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <SectionHeading eyebrow="How we can help" title="More than an application. A considered journey." description="Every student’s route is different. Our support is designed to bring structure, confidence and a clear sense of direction to yours." />
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <div className="service-card__top"><span className="icon-box"><Icon name={service.icon} /></span><span className="service-card__number">{service.number}</span></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <a href="#contact" aria-label={`Ask about ${service.title}`}>Find out more <Icon name="arrow" size={17} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Destinations() {
  return (
    <section className="destination-band" aria-labelledby="destinations-title">
      <div className="container destination-band__inner">
        <div>
          <p className="eyebrow eyebrow--light">Think wider</p>
          <h2 id="destinations-title">Your goals deserve a world of possibility.</h2>
        </div>
        <div className="destination-band__tags" aria-label="Study destinations to discuss">
          <span>United Kingdom</span><span>Australia</span><span>Canada</span><span>Europe</span><span>United States</span>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__visual" aria-hidden="true">
          <div className="about__shape about__shape--one" />
          <div className="about__shape about__shape--two" />
          <div className="about__card">
            <div className="about__card-icon"><Icon name="heart" size={25} /></div>
            <strong>Guidance that feels human.</strong>
            <p>Your education plans deserve time, attention and straight answers.</p>
          </div>
          <div className="about__line" />
          <span className="about__small-label">Your path, thoughtfully planned</span>
        </div>
        <div className="about__content">
          <SectionHeading eyebrow="The Edugator difference" title="Practical expertise, with your goals at the centre." />
          <p className="about__intro">Choosing a course, country or university can feel overwhelming. We turn a big decision into a sequence of manageable, informed choices.</p>
          <ul className="feature-list">
            <li><span className="feature-list__icon"><Icon name="spark" size={19} /></span><div><h3>Advice built around you</h3><p>Start with your profile and priorities—not a one-size-fits-all route.</p></div></li>
            <li><span className="feature-list__icon"><Icon name="book" size={19} /></span><div><h3>Clear at every stage</h3><p>Know what to prepare, when it matters and why it supports your application.</p></div></li>
            <li><span className="feature-list__icon"><Icon name="shield" size={19} /></span><div><h3>Honest, responsible support</h3><p>Get practical guidance without unrealistic promises or unnecessary complexity.</p></div></li>
          </ul>
          <a className="button button--outline" href="#contact">Talk to an advisor <Icon name="arrow" size={18} /></a>
        </div>
      </div>
    </section>
  )
}

function Journey() {
  return (
    <section className="section journey" id="journey" aria-labelledby="journey-title">
      <div className="container">
        <SectionHeading eyebrow="A simple process" title="From first conversation to your next chapter." description="No confusing jargon. Just a supportive process that helps you move with purpose." />
        <ol className="journey__list">
          {steps.map(([title, text], index) => (
            <li key={title}>
              <div className="journey__number">0{index + 1}</div>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function FAQs() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq__grid">
        <div>
          <SectionHeading eyebrow="Questions, answered" title="A few things students often ask." />
          <p className="faq__intro">If you’re unsure where to begin, that’s exactly what the first conversation is for.</p>
          <a className="text-link" href="#contact">Ask us a question <Icon name="arrow" size={17} /></a>
        </div>
        <div className="accordion">
          {faqs.map(([question, answer], index) => {
            const isOpen = open === index
            return <article className={isOpen ? 'accordion__item accordion__item--open' : 'accordion__item'} key={question}>
              <h3><button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : index)}>{question}<Icon name="chevron" size={20} /></button></h3>
              <div className="accordion__answer" hidden={!isOpen}><p>{answer}</p></div>
            </article>
          })}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div className="contact__copy">
          <p className="eyebrow eyebrow--light">Let’s begin</p>
          <h2 id="contact-title">The next step can be a simple conversation.</h2>
          <p>Whether you have a destination in mind or are still exploring, we’re ready to help you make sense of the possibilities.</p>
          <div className="contact__reassurance"><Icon name="globe" size={22} /><span>Guiding students from Pakistan toward global opportunities.</span></div>
        </div>
        <EnquiryForm compact />
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__top">
        <a className="brand brand--footer" href="#top" aria-label="Edugator Consultants — back to top"><img src="/edugator-logo.jpg" alt="Edugator Consultants" /></a>
        <p>Thoughtful education guidance for the journey ahead.</p>
        <div className="footer-links"><a href="#services">Services</a><a href="#about">About</a><a href="#faq">FAQs</a><a href="#contact">Contact</a></div>
      </div>
      <div className="container site-footer__bottom"><p>© {new Date().getFullYear()} Edugator Consultants. All rights reserved.</p><a href="#top">Back to top ↑</a></div>
    </footer>
  )
}

export default function App() {
  return <><Header /><main id="main-content"><Hero /><Services /><Destinations /><About /><Journey /><FAQs /><Contact /></main><Footer /></>
}
