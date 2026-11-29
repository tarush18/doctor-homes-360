"use client";

import { useEffect, useState } from "react";
import { business, faqs, images, services } from "./data";
import Icon from "./icons";

const nav = ["Home", "About", "Services", "Portfolio", "Process", "FAQ", "Contact"];
const styleCopy = {
  Modern: "Clean geometry, warm materials, and effortless functionality.",
  Contemporary: "Current, layered spaces balanced with character and comfort.",
  Minimalist: "Less visual noise, more intention, light, and breathing room.",
  Luxury: "Rich materials, tailored detailing, and a quietly elevated mood."
};

function Logo() {
  return <a href="#home" className="logo"><span>{business.name}</span><small>Interior Studio</small></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { document.body.classList.toggle("locked", open); }, [open]);
  return <>
    <header className={`header ${scrolled || open ? "solid" : ""}`}>
      <div className="nav-wrap">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}
        </nav>
        <div className="header-actions"><a href={`tel:${business.phoneHref}`}>{business.phone}</a><a href="#contact" className="button button-small">Get Free Estimate</a></div>
        <button className={`menu-toggle ${open ? "active" : ""}`} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}><span/><span/></button>
      </div>
    </header>
    <nav className={`mobile-menu ${open ? "open" : ""}`} aria-label="Mobile navigation">
      {nav.map(item => <a key={item} onClick={() => setOpen(false)} href={`#${item.toLowerCase()}`}>{item}</a>)}
      <a href="#contact" onClick={() => setOpen(false)} className="button">Get Free Estimate</a>
      <p>{business.address}</p>
    </nav>
  </>;
}

function Hero() {
  const [slide, setSlide] = useState(0);
  useEffect(() => { const id = setInterval(() => setSlide(v => (v + 1) % images.hero.length), 6000); return () => clearInterval(id); }, []);
  return <section className="hero" id="home">
    <div className="hero-images" aria-hidden="true">{images.hero.map((src, i) => <div key={src} className={`hero-image ${slide === i ? "active" : ""}`} style={{ backgroundImage: `url(${src})` }}/>)}</div>
    <div className="hero-shade" />
    <div className="hero-inner">
      <p className="eyebrow light">Interior design studio · {business.city}</p>
      <h1>Design Your Dream Home With DoctorHomes360</h1>
      <p className="hero-copy">Thoughtful interiors shaped around your routines, your taste, and the way you want to feel at home—from first sketch to final styling.</p>
      <div className="button-row"><a className="button" href="#contact">Get Free Estimate</a><a className="button button-ghost" href="#portfolio">View Our Work</a></div>
      <div className="trust"><div><strong>{business.years}</strong><span>Years of experience</span></div><div><strong>{business.projects}</strong><span>Projects completed</span></div><div><strong>100%</strong><span>On-time focus</span></div></div>
    </div>
    <div className="hero-dots">{images.hero.map((_, i) => <button key={i} className={slide === i ? "active" : ""} aria-label={`Show slide ${i + 1}`} onClick={() => setSlide(i)}/>)}</div>
  </section>;
}

function SectionHead({ eyebrow, children, intro, light = false }) {
  return <div className="section-head"><div><p className={`eyebrow ${light ? "light" : ""}`}>{eyebrow}</p><h2>{children}</h2></div>{intro && <p className="section-intro">{intro}</p>}</div>;
}

function About() {
  return <section className="section" id="about"><div className="container about-grid">
    <div className="about-copy reveal"><p className="eyebrow">About the studio</p><h2>Spaces with purpose.<br/><em>Details with soul.</em></h2>
      <p>At DoctorHomes360, we believe a well-designed space should look beautiful and work effortlessly. We begin by understanding how you move, gather, work, and unwind—then translate those needs into a clear design language.</p>
      <p>Our team brings planning, material selection, custom furniture, and on-site execution together under one roof. The result is a calmer process and a home that feels distinctly yours.</p>
      <a className="text-link" href="#process">How we work <span>→</span></a>
    </div>
    <div className="about-photo reveal"><img src={images.about} alt="Designer reviewing materials in a refined home interior"/><p>Good design begins<br/>with listening.</p></div>
  </div></section>;
}

function Services() {
  return <section className="section dark" id="services"><div className="container">
    <SectionHead eyebrow="What we create" light intro="From one-room transformations to complete turnkey interiors, every detail is considered and coordinated.">Design expertise for <em>every room.</em></SectionHead>
    <div className="services-grid">{services.map(([title, text, icon], i) => <article className="service" key={title}><div className="service-top"><span>0{i + 1}</span><Icon name={icon} size={30}/></div><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>;
}

function Styles() {
  const [active, setActive] = useState("Modern");
  return <section className="section" id="styles"><div className="container">
    <SectionHead eyebrow="Find your aesthetic">A style that feels <em>like you.</em></SectionHead>
    <div className="styles-layout"><div className="style-list" role="tablist">{Object.keys(images.styles).map((name, i) => <button key={name} className={active === name ? "active" : ""} onClick={() => setActive(name)} role="tab" aria-selected={active === name}><span>0{i + 1}</span><strong>{name}</strong><b>→</b></button>)}</div>
      <div className="style-photo"><img key={active} src={images.styles[active]} alt={`${active} interior design style`}/><div><strong>{active}</strong><span>{styleCopy[active]}</span></div></div>
    </div>
  </div></section>;
}

function Portfolio() {
  const [selected, setSelected] = useState(null);
  useEffect(() => { document.body.classList.toggle("locked", !!selected); }, [selected]);
  useEffect(() => { const close = e => e.key === "Escape" && setSelected(null); window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, []);
  return <section className="section paper" id="portfolio"><div className="container">
    <SectionHead eyebrow="Selected spaces" intro="A visual direction for the kind of considered interiors we can create together.">Ideas made <em>tangible.</em></SectionHead>
    <div className="portfolio-grid">{images.portfolio.map(([src, alt], i) => <button className={`portfolio-item item-${i + 1}`} key={src} onClick={() => setSelected([src, alt])}><img src={src} alt={alt} loading="lazy"/><span>{alt}</span></button>)}</div>
  </div>{selected && <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelected(null)}><button aria-label="Close image">×</button><figure onClick={e => e.stopPropagation()}><img src={selected[0]} alt={selected[1]}/><figcaption>{selected[1]}</figcaption></figure></div>}</section>;
}

const benefits = [
  ["Custom Designs", "Every layout responds to your space, taste, and routine.", "pencil"], ["Quality Materials", "Finishes selected for beauty, performance, and longevity.", "gem"], ["On-Time Delivery", "Clear milestones and responsible site coordination.", "clock"], ["Transparent Pricing", "Detailed estimates help you decide without surprises.", "receipt"], ["Experienced Team", "Designers and specialists aligned from concept to completion.", "users"], ["End-to-End Execution", "One team for design, sourcing, production, and handover.", "key"]
];
function WhyUs() { return <section className="section" id="why-us"><div className="container"><SectionHead eyebrow="Why DoctorHomes360">A considered process.<br/><em>A dependable partner.</em></SectionHead><div className="benefits">{benefits.map(([title, text, icon]) => <article key={title}><i><Icon name={icon}/></i><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>; }

const steps = [["Consultation", "We understand your vision, needs, space, and budget."], ["Space Planning", "Layouts are refined for flow, function, and comfort."], ["3D Visualization", "See and refine the design before work begins."], ["Material Selection", "We curate finishes, colours, lighting, and fabrics."], ["Execution", "Our team coordinates production and site progress."], ["Handover", "Final quality review, styling, and a ready space."]];
function Process() { return <section className="section dark" id="process"><div className="container"><SectionHead eyebrow="Our process" light intro="A structured journey keeps decisions clear and gives every detail the attention it deserves.">From first conversation<br/>to <em>final reveal.</em></SectionHead><div className="process-grid">{steps.map(([title, text], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>; }

const reviews = [
  ["The team understood exactly how we wanted our home to feel—warm, uncluttered, and easy to live in. Every corner now feels intentional.", "Full Home Interior · South Delhi"],
  ["From the first layout to the final finish, communication was clear and thoughtful. The kitchen is beautiful, practical, and genuinely works for us.", "Modular Kitchen · New Delhi"],
  ["They brought calm to a complex renovation. The material choices, storage planning, and attention to detail made all the difference.", "Home Renovation · Delhi NCR"]
];
function Testimonials() {
  const [active, setActive] = useState(0);
  return <section className="section paper testimonials"><div className="container"><p className="eyebrow">Client stories</p><div className="quote-window"><div className="quote-track" style={{ transform: `translateX(-${active * 100}%)` }}>{reviews.map(([quote, project], i) => <article key={i}><b>“</b><blockquote>{quote}</blockquote><div className="client"><span>CN</span><p><strong>Client Name <small>Demo review</small></strong>{project}</p></div></article>)}</div></div><div className="carousel-buttons"><button onClick={() => setActive((active + 2) % 3)}>←</button><button onClick={() => setActive((active + 1) % 3)}>→</button></div></div></section>;
}

function FAQ() {
  const [open, setOpen] = useState(null);
  return <section className="section dark" id="faq"><div className="container faq-layout"><div><p className="eyebrow light">Common questions</p><h2>Before we<br/><em>begin.</em></h2><p className="section-intro">A few useful answers. For a tailored estimate, tell us about your property and priorities.</p></div><div className="faq-list">{faqs.map(([question, answer], i) => <article className={open === i ? "open" : ""} key={question}><button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i}><span>{question}</span><i>+</i></button><div><p>{answer}</p></div></article>)}</div></div></section>;
}

function Contact() {
  const [sent, setSent] = useState(false);
  return <section className="section" id="contact"><div className="container contact-layout"><div className="contact-copy"><p className="eyebrow">Start your project</p><h2>Let’s shape a space<br/>that feels <em>like home.</em></h2><div className="contact-details"><p><Icon name="pin"/><span><small>Visit our studio</small>{business.address}</span></p><p><Icon name="phone"/><span><small>Call or WhatsApp</small><a href={`tel:${business.phoneHref}`}>{business.phone}</a></span></p></div><div className="map"><div><Icon name="pin" size={25}/></div><span>Map placeholder · Khanpur, New Delhi</span></div></div>
    <form className="contact-form" onSubmit={e => { e.preventDefault(); e.currentTarget.reset(); setSent(true); }}><h3>Get a free estimate</h3><p>Share a few details and our team will get in touch.</p><div className="form-grid"><label>Your name<input name="name" placeholder="Enter your name" required/></label><label>Phone number<input name="phone" type="tel" placeholder="Enter your phone" required/></label><label className="wide">Property type<select name="property" defaultValue="" required><option value="" disabled>Select property type</option><option>Apartment</option><option>Independent House / Villa</option><option>Office</option><option>Retail / Commercial</option><option>Other</option></select></label><label className="wide">Tell us about your space<textarea name="message" placeholder="Rooms, location, timeline, or anything else"/></label></div><button className="button dark-button">Request a Call Back</button>{sent && <div className="success" role="status">Thank you! Your enquiry has been noted. Our team will contact you shortly.</div>}</form>
  </div></section>;
}

function Footer() { return <footer><div className="container footer-grid"><div><Logo/><p>{business.tagline}</p></div><div><h4>Quick links</h4><nav>{nav.slice(1).map(item => <a key={item} href={`#${item.toLowerCase()}`}>{item}</a>)}</nav></div><div><h4>Follow our work</h4><div className="socials"><a href={business.instagram} aria-label="Instagram"><Icon name="instagram"/></a><a href={business.facebook} aria-label="Facebook"><Icon name="facebook"/></a><a href={business.youtube} aria-label="YouTube"><Icon name="youtube"/></a></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} DoctorHomes360. All rights reserved.</span><span>Interior design studio · New Delhi</span></div></footer>; }

function FloatingActions() {
  const [visible, setVisible] = useState(false);
  useEffect(() => { const fn = () => setVisible(window.scrollY > 700); window.addEventListener("scroll", fn, { passive: true }); return () => window.removeEventListener("scroll", fn); }, []);
  return <><a className="float whatsapp" href={`https://wa.me/${business.phoneHref}`} aria-label="Chat on WhatsApp"><Icon name="whatsapp" size={25}/></a><a className="float call" href={`tel:${business.phoneHref}`} aria-label="Call DoctorHomes360"><Icon name="phone" size={23}/></a><button className={`back-top ${visible ? "show" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top">↑</button></>;
}

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("visible")), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return <><Header/><main><Hero/><About/><Services/><Styles/><Portfolio/><WhyUs/><Process/><Testimonials/><FAQ/><Contact/></main><Footer/><FloatingActions/></>;
}
