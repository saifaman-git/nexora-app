import { useState, useEffect, useRef } from "react";
 
const NAV_LINKS = ["Home", "Features", "How It Works", "Testimonials", "Pricing", "FAQ"];
 
const FEATURES = [
  {
    icon: "⚡",
    title: "Lightning Fast",
    desc: "Optimized for performance. Your pages load in milliseconds, keeping users engaged and conversion rates high.",
  },
  {
    icon: "🎨",
    title: "Pixel-Perfect Design",
    desc: "Every element is crafted with precision. Our design system ensures consistency across every screen size.",
  },
  {
    icon: "🔒",
    title: "Enterprise Security",
    desc: "Bank-grade encryption and SOC2 compliance. Your data is protected with the highest security standards.",
  },
  {
    icon: "📈",
    title: "Analytics Built-in",
    desc: "Understand your users better. Real-time dashboards give you insights to grow your business faster.",
  },
  {
    icon: "🤝",
    title: "Seamless Integrations",
    desc: "Connect with 200+ tools you already love. Slack, Stripe, Notion, and many more — all in one click.",
  },
  {
    icon: "♾️",
    title: "Unlimited Scale",
    desc: "Whether you have 10 or 10 million users, our infrastructure scales with you without breaking a sweat.",
  },
];
 
const STEPS = [
  { num: "01", title: "Sign Up Free", desc: "Create your account in under 60 seconds. No credit card required to get started." },
  { num: "02", title: "Customize", desc: "Use our drag-and-drop builder to tailor everything exactly to your brand and needs." },
  { num: "03", title: "Launch", desc: "Go live with one click and start reaching your audience immediately." },
  { num: "04", title: "Grow", desc: "Monitor performance, iterate, and scale using our built-in analytics and optimization tools." },
];
 
const TESTIMONIALS = [
  {
    name: "Sarah Mitchell",
    role: "CEO, NovaTech",
    avatar: "SM",
    color: "#6C63FF",
    quote: "This platform completely transformed how we operate. We cut our time-to-market in half and saw a 3× improvement in customer retention within the first quarter.",
  },
  {
    name: "James Okafor",
    role: "Head of Product, Loop",
    avatar: "JO",
    color: "#0FA66C",
    quote: "I've tried every tool out there. Nothing comes close to the polish and reliability. Our team adopted it instantly — zero training needed.",
  },
  {
    name: "Priya Sharma",
    role: "Founder, Bloom Studio",
    avatar: "PS",
    color: "#F59E0B",
    quote: "The design quality alone is worth it. Our clients constantly compliment how professional everything looks. It's become our secret weapon.",
  },
];
 
const PLANS = [
  {
    name: "Starter",
    price: 0,
    period: "forever",
    desc: "Perfect for individuals exploring the platform.",
    features: ["1 project", "5 pages", "Basic analytics", "Community support"],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    name: "Pro",
    price: 29,
    period: "per month",
    desc: "For growing teams who need more power and flexibility.",
    features: ["Unlimited projects", "Advanced analytics", "Custom domains", "Priority support", "Team collaboration", "API access"],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: 99,
    period: "per month",
    desc: "For large organizations with advanced requirements.",
    features: ["Everything in Pro", "SSO & SAML", "Custom SLAs", "Dedicated manager", "Advanced security", "Audit logs"],
    cta: "Contact Sales",
    highlighted: false,
  },
];
 
const FAQS = [
  { q: "Is there a free trial?", a: "Yes! Our Pro plan comes with a 14-day free trial. No credit card required. You can explore all features before committing." },
  { q: "Can I cancel anytime?", a: "Absolutely. There are no lock-in contracts. Cancel your subscription at any time from your account dashboard." },
  { q: "Do you offer refunds?", a: "We offer a 30-day money-back guarantee on all paid plans. If you're not satisfied, we'll refund you in full, no questions asked." },
  { q: "How does billing work?", a: "You're billed monthly or annually depending on your chosen cycle. Annual plans come with a 20% discount compared to monthly." },
  { q: "Can I change my plan later?", a: "Yes. You can upgrade, downgrade, or change your plan at any time. Changes take effect immediately and billing is prorated." },
];
 
const LOGOS = ["Stripe", "Notion", "Figma", "Slack", "Shopify", "Vercel", "Linear", "Loom"];
 
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  });
  return [ref, inView];
}
 
function AnimatedSection({ children, className = "", delay = 0 }) {
  const [ref, inView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
 
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
 
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);
 
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(8,8,20,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(12px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(255,255,255,0.07)" : "none",
      transition: "all 0.3s ease",
      padding: "0 5%",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 70 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #6C63FF, #A78BFA)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>N</span>
          </div>
          <span style={{ color: "#fff", fontWeight: 700, fontSize: 18, letterSpacing: "-0.3px" }}>Nexora</span>
        </div>
 
        <div style={{ display: "flex", gap: 32, alignItems: "center" }} className="nav-links-desktop">
          {NAV_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, "-")}`} style={{
              color: "rgba(255,255,255,0.7)", fontSize: 14, fontWeight: 500,
              textDecoration: "none", transition: "color 0.2s",
            }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.7)"}
            >{link}</a>
          ))}
        </div>
 
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <button style={{
            background: "transparent", border: "1px solid rgba(255,255,255,0.2)",
            color: "#fff", padding: "9px 20px", borderRadius: 8, fontSize: 14,
            cursor: "pointer", fontWeight: 500, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.08)"; }}
            onMouseLeave={e => { e.target.style.background = "transparent"; }}>
            Log in
          </button>
          <button style={{
            background: "linear-gradient(135deg, #6C63FF, #A78BFA)",
            border: "none", color: "#fff", padding: "9px 20px",
            borderRadius: 8, fontSize: 14, cursor: "pointer", fontWeight: 600,
            transition: "opacity 0.2s, transform 0.15s",
          }}
            onMouseEnter={e => { e.target.style.opacity = "0.88"; e.target.style.transform = "scale(1.02)"; }}
            onMouseLeave={e => { e.target.style.opacity = "1"; e.target.style.transform = "scale(1)"; }}>
            Get Started
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="menu-toggle" style={{
            background: "transparent", border: "none", color: "#fff",
            fontSize: 22, cursor: "pointer", padding: 4, display: "none",
          }}>☰</button>
        </div>
      </div>
      {menuOpen && (
        <div style={{
          background: "rgba(8,8,20,0.97)", padding: "20px 5% 24px",
          display: "flex", flexDirection: "column", gap: 16,
          borderTop: "1px solid rgba(255,255,255,0.07)",
        }}>
          {NAV_LINKS.map(link => (
            <a key={link} href={`#${link.toLowerCase().replace(/ /g, "-")}`}
              onClick={() => setMenuOpen(false)}
              style={{ color: "rgba(255,255,255,0.8)", fontSize: 15, textDecoration: "none", fontWeight: 500 }}>
              {link}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
 
function Hero() {
  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      background: "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(108,99,255,0.35) 0%, transparent 70%), #080814",
      padding: "120px 5% 80px", textAlign: "center", position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.04) 1px, transparent 0)",
        backgroundSize: "40px 40px",
      }} />
      <div style={{ position: "relative", maxWidth: 780, margin: "0 auto" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(108,99,255,0.15)", border: "1px solid rgba(108,99,255,0.3)",
          borderRadius: 100, padding: "6px 16px", marginBottom: 32,
          animation: "fadeInDown 0.6s ease both",
        }}>
          <span style={{ fontSize: 11, color: "#A78BFA", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            ✦ Now in Public Beta
          </span>
        </div>
 
        <h1 style={{
          fontSize: "clamp(42px, 7vw, 78px)", fontWeight: 800,
          color: "#fff", lineHeight: 1.1, letterSpacing: "-2px", margin: "0 0 24px",
          animation: "fadeInUp 0.7s ease 0.1s both",
        }}>
          Build faster.<br />
          <span style={{ background: "linear-gradient(90deg, #6C63FF, #A78BFA, #C4B5FD)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Ship with confidence.
          </span>
        </h1>
 
        <p style={{
          fontSize: "clamp(16px, 2.2vw, 20px)", color: "rgba(255,255,255,0.6)",
          lineHeight: 1.7, maxWidth: 580, margin: "0 auto 40px",
          animation: "fadeInUp 0.7s ease 0.2s both",
        }}>
          Nexora is the all-in-one platform for modern teams. Design, build, and deploy stunning products — all from one place.
        </p>
 
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap", animation: "fadeInUp 0.7s ease 0.3s both" }}>
          <button style={{
            background: "linear-gradient(135deg, #6C63FF, #A78BFA)",
            border: "none", color: "#fff", padding: "15px 32px",
            borderRadius: 10, fontSize: 16, cursor: "pointer", fontWeight: 700,
            boxShadow: "0 0 40px rgba(108,99,255,0.4)", transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 4px 50px rgba(108,99,255,0.55)"; }}
            onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 0 40px rgba(108,99,255,0.4)"; }}>
            Start for free →
          </button>
          <button style={{
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)",
            color: "#fff", padding: "15px 32px", borderRadius: 10,
            fontSize: 16, cursor: "pointer", fontWeight: 600, transition: "all 0.2s",
          }}
            onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.1)"; }}
            onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.06)"; }}>
            Watch demo ▶
          </button>
        </div>
 
        <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 13, marginTop: 20, animation: "fadeInUp 0.7s ease 0.4s both" }}>
          No credit card required · Free plan available · Setup in 60 seconds
        </p>
 
        <div style={{
          marginTop: 72, padding: "32px 0 0",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          animation: "fadeInUp 0.7s ease 0.5s both",
        }}>
          <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 24 }}>
            Trusted by teams at
          </p>
          <div style={{ display: "flex", gap: "clamp(20px, 4vw, 44px)", justifyContent: "center", flexWrap: "wrap", alignItems: "center" }}>
            {LOGOS.map(logo => (
              <span key={logo} style={{ color: "rgba(255,255,255,0.25)", fontSize: 15, fontWeight: 700, letterSpacing: "0.04em", transition: "color 0.2s", cursor: "default" }}
                onMouseEnter={e => e.target.style.color = "rgba(255,255,255,0.6)"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.25)"}>
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
 
function Features() {
  return (
    <section id="features" style={{ background: "#0c0c1e", padding: "100px 5%" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ color: "#6C63FF", fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Features</p>
          <h2 style={{ color: "#fff", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-1px", margin: "0 0 16px" }}>
            Everything you need to succeed
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 18, maxWidth: 520, margin: "0 auto" }}>
            A complete toolkit built for ambitious teams who refuse to compromise on quality.
          </p>
        </AnimatedSection>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {FEATURES.map((f, i) => (
            <AnimatedSection key={f.title} delay={i * 80}>
              <div style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 16, padding: "28px 28px", transition: "all 0.25s", cursor: "default",
              }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = "rgba(108,99,255,0.07)";
                  e.currentTarget.style.borderColor = "rgba(108,99,255,0.3)";
                  e.currentTarget.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{f.icon}</div>
                <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 700, margin: "0 0 10px", letterSpacing: "-0.3px" }}>{f.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
 
function HowItWorks() {
  return (
    <section id="how-it-works" style={{ background: "#080814", padding: "100px 5%" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection style={{ textAlign: "center", marginBottom: 72 }}>
          <p style={{ color: "#6C63FF", fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>How It Works</p>
          <h2 style={{ color: "#fff", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-1px", margin: "0 0 16px" }}>
            Up and running in minutes
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 18, maxWidth: 480, margin: "0 auto" }}>
            Four simple steps from zero to launched — no technical expertise required.
          </p>
        </AnimatedSection>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 32, position: "relative" }}>
          {STEPS.map((step, i) => (
            <AnimatedSection key={step.num} delay={i * 100}>
              <div style={{ textAlign: "center" }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 16, margin: "0 auto 20px",
                  background: "linear-gradient(135deg, rgba(108,99,255,0.2), rgba(167,139,250,0.1))",
                  border: "1px solid rgba(108,99,255,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontSize: 22, fontWeight: 800, color: "#A78BFA" }}>{step.num}</span>
                </div>
                <h3 style={{ color: "#fff", fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>{step.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 15, lineHeight: 1.65, margin: 0 }}>{step.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
 
function Testimonials() {
  return (
    <section id="testimonials" style={{ background: "#0c0c1e", padding: "100px 5%" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <AnimatedSection style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ color: "#6C63FF", fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Testimonials</p>
          <h2 style={{ color: "#fff", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-1px", margin: "0 0 16px" }}>
            Loved by thousands of teams
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 18, maxWidth: 440, margin: "0 auto" }}>
            Don't take our word for it — here's what our users say.
          </p>
        </AnimatedSection>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {TESTIMONIALS.map((t, i) => (
            <AnimatedSection key={t.name} delay={i * 100}>
              <div style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 16, padding: "28px", transition: "all 0.25s",
              }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(108,99,255,0.25)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ color: "#6C63FF", fontSize: 28, marginBottom: 16 }}>❝</div>
                <p style={{ color: "rgba(255,255,255,0.75)", fontSize: 15, lineHeight: 1.7, margin: "0 0 24px" }}>{t.quote}</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: "50%",
                    background: t.color, display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff",
                    flexShrink: 0,
                  }}>{t.avatar}</div>
                  <div>
                    <p style={{ color: "#fff", fontWeight: 700, fontSize: 14, margin: "0 0 2px" }}>{t.name}</p>
                    <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, margin: 0 }}>{t.role}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
 
function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <section id="pricing" style={{ background: "#080814", padding: "100px 5%" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <AnimatedSection style={{ textAlign: "center", marginBottom: 48 }}>
          <p style={{ color: "#6C63FF", fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>Pricing</p>
          <h2 style={{ color: "#fff", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-1px", margin: "0 0 16px" }}>
            Simple, transparent pricing
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 18, maxWidth: 440, margin: "0 auto 32px" }}>
            Start for free. Upgrade when you're ready.
          </p>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 100, padding: "6px 6px 6px 16px" }}>
            <span style={{ color: annual ? "rgba(255,255,255,0.4)" : "#fff", fontSize: 14, fontWeight: 500, transition: "color 0.2s" }}>Monthly</span>
            <button onClick={() => setAnnual(!annual)} style={{
              width: 44, height: 24, borderRadius: 12,
              background: annual ? "#6C63FF" : "rgba(255,255,255,0.15)",
              border: "none", cursor: "pointer", position: "relative", transition: "background 0.3s",
            }}>
              <div style={{
                width: 18, height: 18, borderRadius: "50%", background: "#fff",
                position: "absolute", top: 3, left: annual ? 23 : 3, transition: "left 0.3s",
              }} />
            </button>
            <span style={{ color: annual ? "#fff" : "rgba(255,255,255,0.4)", fontSize: 14, fontWeight: 500, marginRight: 6, transition: "color 0.2s" }}>Annual</span>
            <span style={{ background: "rgba(108,99,255,0.2)", border: "1px solid rgba(108,99,255,0.3)", color: "#A78BFA", fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 100 }}>Save 20%</span>
          </div>
        </AnimatedSection>
 
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20, alignItems: "start" }}>
          {PLANS.map((plan, i) => (
            <AnimatedSection key={plan.name} delay={i * 90}>
              <div style={{
                background: plan.highlighted ? "linear-gradient(160deg, rgba(108,99,255,0.15), rgba(108,99,255,0.05))" : "rgba(255,255,255,0.03)",
                border: plan.highlighted ? "1px solid rgba(108,99,255,0.45)" : "1px solid rgba(255,255,255,0.07)",
                borderRadius: 20, padding: "32px 28px",
                position: "relative", overflow: "hidden",
                transition: "transform 0.2s",
              }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                {plan.highlighted && (
                  <div style={{
                    position: "absolute", top: 0, left: 0, right: 0, height: 2,
                    background: "linear-gradient(90deg, #6C63FF, #A78BFA)",
                  }} />
                )}
                {plan.highlighted && (
                  <div style={{
                    display: "inline-block", background: "rgba(108,99,255,0.2)",
                    border: "1px solid rgba(108,99,255,0.3)", color: "#A78BFA",
                    fontSize: 11, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase",
                    padding: "4px 12px", borderRadius: 100, marginBottom: 16,
                  }}>Most Popular</div>
                )}
                <h3 style={{ color: "#fff", fontSize: 20, fontWeight: 700, margin: "0 0 8px" }}>{plan.name}</h3>
                <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, margin: "0 0 24px", lineHeight: 1.5 }}>{plan.desc}</p>
                <div style={{ marginBottom: 28 }}>
                  <span style={{ color: "#fff", fontSize: 46, fontWeight: 800, letterSpacing: "-2px" }}>
                    ${annual && plan.price > 0 ? Math.round(plan.price * 0.8) : plan.price}
                  </span>
                  <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 15, marginLeft: 4 }}>/ {plan.period}</span>
                </div>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px" }}>
                  {plan.features.map(f => (
                    <li key={f} style={{ color: "rgba(255,255,255,0.65)", fontSize: 14, padding: "7px 0", display: "flex", gap: 10, alignItems: "center", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                      <span style={{ color: "#6C63FF", fontWeight: 700, flexShrink: 0 }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                <button style={{
                  width: "100%", padding: "13px",
                  background: plan.highlighted ? "linear-gradient(135deg, #6C63FF, #A78BFA)" : "rgba(255,255,255,0.06)",
                  border: plan.highlighted ? "none" : "1px solid rgba(255,255,255,0.15)",
                  color: "#fff", borderRadius: 10, fontSize: 15, fontWeight: 700,
                  cursor: "pointer", transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.target.style.opacity = "0.85"; e.target.style.transform = "scale(1.01)"; }}
                  onMouseLeave={e => { e.target.style.opacity = "1"; e.target.style.transform = "scale(1)"; }}>
                  {plan.cta}
                </button>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
 
function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" style={{ background: "#0c0c1e", padding: "100px 5%" }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        <AnimatedSection style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ color: "#6C63FF", fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 12 }}>FAQ</p>
          <h2 style={{ color: "#fff", fontSize: "clamp(30px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-1px", margin: "0 0 16px" }}>
            Frequently asked questions
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 18, margin: 0 }}>
            Got more questions? Email us at <span style={{ color: "#A78BFA" }}>hello@nexora.io</span>
          </p>
        </AnimatedSection>
 
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {FAQS.map((faq, i) => (
            <AnimatedSection key={faq.q} delay={i * 60}>
              <div style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: 12, overflow: "hidden", transition: "border-color 0.2s",
                borderColor: open === i ? "rgba(108,99,255,0.3)" : "rgba(255,255,255,0.07)",
              }}>
                <button onClick={() => setOpen(open === i ? null : i)} style={{
                  width: "100%", background: "none", border: "none", padding: "20px 24px",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  cursor: "pointer", textAlign: "left", gap: 16,
                }}>
                  <span style={{ color: "#fff", fontSize: 16, fontWeight: 600 }}>{faq.q}</span>
                  <span style={{
                    color: "#6C63FF", fontSize: 20, fontWeight: 300,
                    transform: open === i ? "rotate(45deg)" : "rotate(0)", transition: "transform 0.3s",
                    flexShrink: 0,
                  }}>+</span>
                </button>
                <div style={{
                  maxHeight: open === i ? 200 : 0, overflow: "hidden",
                  transition: "max-height 0.35s ease",
                }}>
                  <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.7, margin: 0, padding: "0 24px 20px" }}>
                    {faq.a}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
 
function CTA() {
  return (
    <section style={{ background: "#080814", padding: "80px 5%" }}>
      <AnimatedSection>
        <div style={{
          maxWidth: 900, margin: "0 auto", textAlign: "center",
          background: "radial-gradient(ellipse 80% 100% at 50% 0%, rgba(108,99,255,0.25) 0%, transparent 70%), rgba(255,255,255,0.02)",
          border: "1px solid rgba(108,99,255,0.2)", borderRadius: 24, padding: "72px 40px",
          position: "relative", overflow: "hidden",
        }}>
          <h2 style={{ color: "#fff", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800, letterSpacing: "-1px", margin: "0 0 16px" }}>
            Ready to build something great?
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 18, maxWidth: 480, margin: "0 auto 40px" }}>
            Join over 12,000 teams already using Nexora to build faster and smarter.
          </p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{
              background: "linear-gradient(135deg, #6C63FF, #A78BFA)",
              border: "none", color: "#fff", padding: "15px 36px",
              borderRadius: 10, fontSize: 16, cursor: "pointer", fontWeight: 700,
              boxShadow: "0 0 40px rgba(108,99,255,0.5)", transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-2px)"; e.target.style.boxShadow = "0 6px 50px rgba(108,99,255,0.65)"; }}
              onMouseLeave={e => { e.target.style.transform = "translateY(0)"; e.target.style.boxShadow = "0 0 40px rgba(108,99,255,0.5)"; }}>
              Get started for free
            </button>
            <button style={{
              background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)",
              color: "#fff", padding: "15px 32px", borderRadius: 10,
              fontSize: 16, cursor: "pointer", fontWeight: 600, transition: "all 0.2s",
            }}
              onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.1)"; }}
              onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.06)"; }}>
              Talk to sales
            </button>
          </div>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, marginTop: 20 }}>No credit card · Cancel anytime · 24/7 support</p>
        </div>
      </AnimatedSection>
    </section>
  );
}
 
function Footer() {
  const cols = {
    Product: ["Features", "Pricing", "Changelog", "Roadmap"],
    Company: ["About", "Blog", "Careers", "Press"],
    Resources: ["Documentation", "API Reference", "Community", "Status"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
  };
  return (
    <footer style={{ background: "#050510", padding: "64px 5% 40px", borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr repeat(4, 1fr)", gap: 40, marginBottom: 56 }} className="footer-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16 }}>
              <div style={{ width: 32, height: 32, background: "linear-gradient(135deg, #6C63FF, #A78BFA)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>N</span>
              </div>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: 18 }}>Nexora</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, lineHeight: 1.65, marginBottom: 24 }}>
              The all-in-one platform for modern teams who build great products.
            </p>
            <div style={{ display: "flex", gap: 12 }}>
              {["𝕏", "in", "gh"].map(s => (
                <div key={s} style={{
                  width: 34, height: 34, borderRadius: 8, background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.09)", display: "flex", alignItems: "center",
                  justifyContent: "center", color: "rgba(255,255,255,0.5)", fontSize: 13, cursor: "pointer",
                  fontWeight: 700, transition: "all 0.2s",
                }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(108,99,255,0.15)"; e.currentTarget.style.color = "#A78BFA"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)"; }}>
                  {s}
                </div>
              ))}
            </div>
          </div>
          {Object.entries(cols).map(([title, links]) => (
            <div key={title}>
              <p style={{ color: "#fff", fontWeight: 700, fontSize: 14, margin: "0 0 16px" }}>{title}</p>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                {links.map(l => (
                  <li key={l}>
                    <a href="#" style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, textDecoration: "none", transition: "color 0.2s" }}
                      onMouseEnter={e => e.target.style.color = "rgba(255,255,255,0.8)"}
                      onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.4)"}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, margin: 0 }}>© 2026 Nexora, Inc. All rights reserved.</p>
          <p style={{ color: "rgba(255,255,255,0.2)", fontSize: 13, margin: 0 }}>Made with ♥ for builders everywhere</p>
        </div>
      </div>
    </footer>
  );
}
 
export default function App() {
  return (
    <>
      <style>{`
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; background: #080814; }
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeInDown { from { opacity: 0; transform: translateY(-16px); } to { opacity: 1; transform: translateY(0); } }
        html { scroll-behavior: smooth; }
        @media (max-width: 768px) {
          .nav-links-desktop { display: none !important; }
          .menu-toggle { display: block !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #080814; }
        ::-webkit-scrollbar-thumb { background: rgba(108,99,255,0.4); border-radius: 3px; }
      `}</style>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}