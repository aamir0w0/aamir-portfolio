import { useState, useEffect, useRef, useCallback } from "react";
import emailjs from '@emailjs/browser';
// ─── GLOBAL STYLES ───────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css" />
    <style>{`
      *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
      :root {
        --bg: #050508;
        --bg2: #080810;
        --bg3: #0c0c18;
        --cyan: #00f5ff;
        --violet: #7c3aed;
        --pink: #f472b6;
        --green: #00ff88;
        --border: rgba(255,255,255,0.06);
        --text: rgba(255,255,255,0.85);
        --muted: rgba(255,255,255,0.4);
        --card: rgba(255,255,255,0.03);
      }
      html { scroll-behavior: smooth; }
      body { font-family: 'Space Grotesk', sans-serif; background: var(--bg); color: var(--text); overflow-x: hidden; }
      h1,h2,h3,h4,h5 { font-family: 'Syne', sans-serif; }
      code, .mono { font-family: 'JetBrains Mono', monospace; }
      a { text-decoration: none; color: inherit; }
      input, textarea, select { font-family: 'Space Grotesk', sans-serif; }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: var(--bg); }
      ::-webkit-scrollbar-thumb { background: var(--cyan); border-radius: 2px; }

      @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-18px)} }
      @keyframes pulse-glow { 0%,100%{opacity:0.4} 50%{opacity:1} }
      @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
      @keyframes slide-up { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
      @keyframes fade-in { from{opacity:0} to{opacity:1} }
      @keyframes scan { 0%{top:-100%} 100%{top:100%} }
      @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      @keyframes gradient-move {
        0%{background-position:0% 50%}
        50%{background-position:100% 50%}
        100%{background-position:0% 50%}
      }
      @keyframes particle-drift {
        0%{transform:translateY(0) translateX(0); opacity:0}
        10%{opacity:1}
        90%{opacity:1}
        100%{transform:translateY(-100vh) translateX(50px); opacity:0}
      }
      @keyframes typewriter {
        from{width:0} to{width:100%}
      }
      @keyframes border-spin {
        from{transform:rotate(0deg)} to{transform:rotate(360deg)}
      }

      .animate-float { animation: float 4s ease-in-out infinite; }
      .animate-pulse-glow { animation: pulse-glow 2s ease-in-out infinite; }
      .animate-spin-slow { animation: spin-slow 12s linear infinite; }
      .animate-slide-up { animation: slide-up 0.7s ease forwards; }
      .animate-fade-in { animation: fade-in 0.5s ease forwards; }

      .reveal { opacity:0; transform:translateY(32px); transition:opacity 0.7s ease, transform 0.7s ease; }
      .reveal.visible { opacity:1; transform:translateY(0); }
      .reveal-left { opacity:0; transform:translateX(-32px); transition:opacity 0.7s ease, transform 0.7s ease; }
      .reveal-left.visible { opacity:1; transform:translateX(0); }
      .reveal-right { opacity:0; transform:translateX(32px); transition:opacity 0.7s ease, transform 0.7s ease; }
      .reveal-right.visible { opacity:1; transform:translateX(0); }

      .glow-cyan { text-shadow: 0 0 20px rgba(0,245,255,0.6), 0 0 40px rgba(0,245,255,0.3); }
      .glow-violet { text-shadow: 0 0 20px rgba(124,58,237,0.6); }
      .glow-green { text-shadow: 0 0 20px rgba(0,255,136,0.6); }

      .gradient-text {
        background: linear-gradient(135deg, #00f5ff 0%, #7c3aed 50%, #f472b6 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        background-size: 200% 200%;
        animation: gradient-move 4s ease infinite;
      }

      .card-hover {
        transition: transform 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease;
      }
      .card-hover:hover {
        transform: translateY(-6px);
        border-color: rgba(0,245,255,0.3) !important;
        box-shadow: 0 20px 60px rgba(0,245,255,0.08);
      }

      .btn-primary {
        background: linear-gradient(135deg, #00f5ff, #7c3aed);
        color: #000;
        border: none;
        border-radius: 8px;
        padding: 12px 28px;
        font-weight: 700;
        font-size: 14px;
        cursor: pointer;
        font-family: 'Syne', sans-serif;
        letter-spacing: 0.05em;
        transition: opacity 0.2s, transform 0.2s;
        position: relative;
        overflow: hidden;
      }
      .btn-primary:hover { opacity: 0.9; transform: translateY(-2px); }
      .btn-ghost {
        background: transparent;
        color: var(--cyan);
        border: 1px solid rgba(0,245,255,0.3);
        border-radius: 8px;
        padding: 11px 26px;
        font-weight: 600;
        font-size: 14px;
        cursor: pointer;
        font-family: 'Syne', sans-serif;
        letter-spacing: 0.05em;
        transition: all 0.2s;
      }
      .btn-ghost:hover { background: rgba(0,245,255,0.05); border-color: var(--cyan); transform: translateY(-2px); }

      .section-label {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        background: rgba(0,245,255,0.05);
        border: 1px solid rgba(0,245,255,0.2);
        border-radius: 20px;
        padding: 5px 16px;
        font-size: 11px;
        font-weight: 700;
        letter-spacing: 0.15em;
        text-transform: uppercase;
        color: var(--cyan);
        margin-bottom: 20px;
      }

      .noise-overlay {
        position: fixed;
        inset: 0;
        background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
        opacity: 0.025;
        pointer-events: none;
        z-index: 1000;
      }

      .tab-active {
        color: var(--cyan) !important;
        border-bottom: 2px solid var(--cyan) !important;
      }

      @media(max-width:768px){
        .hide-mobile { display: none !important; }
        .grid-1-mobile { grid-template-columns: 1fr !important; }
      }
      @media(min-width:769px){
        .show-mobile { display: none !important; }
      }
    `}</style>
  </>
);

// ─── INITIAL DATA ────────────────────────────────────────────────────────────
const INITIAL_DATA = {
  hero: {
    name: "Aamir",
    title: "Full Stack Developer",
    subtitle: "Building scalable web applications with MongoDB, Node.js, PHP & MySQL",
    available: true,
  },
  about: {
    bio: "I'm a passionate Full Stack Developer currently working at CFE Solutions, specializing in end-to-end web development. I bring ideas to life using modern tech stacks — from crafting intuitive frontends to architecting robust backends. With hands-on experience in MongoDB, Node.js, PHP, and MySQL, I deliver solutions that are fast, scalable, and built to last.",
    education: "BS Software Engineering",
    university: "University",
    certificate: "Full Stack Web Development Certificate",
    internship: "2-Month Internship at Ideoversity",
    currentJob: "Full Stack Developer at CFE Solutions",
  },
  resume: {
    title: "My Resume",
    subtitle: "Download my latest resume to explore my experience, projects, technical skills, and certifications.",
    file: "/Resume_2026.pdf",
    previewTitle: "Muhammad Aamir Khalil Resume",
    buttonText: "Download Resume",
  },
  skills: [
    { name: "MongoDB", level: 85, icon: "fa-database", color: "#47A248" },
    { name: "Node.js", level: 88, icon: "fa-node-js", color: "#68A063" },
    { name: "React", level: 82, icon: "fa-react", color: "#00f5ff" },
    { name: "PHP", level: 80, icon: "fa-php", color: "#777BB4" },
    { name: "MySQL", level: 83, icon: "fa-database", color: "#4479A1" },
    { name: "JavaScript", level: 90, icon: "fa-js", color: "#F7DF1E" },
    { name: "HTML/CSS", level: 92, icon: "fa-html5", color: "#E34F26" },
    { name: "Git", level: 78, icon: "fa-git-alt", color: "#F05032" },
  ],
  projects: [
    {
      id: 1,
      title: "Stress Prediction System",
      description: "An AI-powered system that predicts stress levels using machine learning algorithms. Analyses user inputs and physiological data patterns to provide real-time stress assessments and personalised recommendations.",
      tech: ["Python", "Machine Learning", "Flask", "React", "MongoDB"],
      type: "solo",
      status: "deployed",
      github: "#",
      live: "#",
      icon: "fa-brain",
      color: "#f472b6",
      featured: true,
    },
    {
      id: 2,
      title: "Elite Marketing",
      description: "A comprehensive digital marketing platform with campaign management, analytics dashboard, client reporting tools, and automated email workflows. Designed for marketing agencies to manage multiple clients.",
      tech: ["Node.js", "MongoDB", "React", "Express", "Tailwind CSS"],
      type: "collaborated",
      status: "deployed",
      github: "https://github.com/aamir0w0/",
      live: "#",
      icon: "fa-chart-line",
      color: "#00f5ff",
      featured: true,
    },
    {
      id: 3,
      title: "SmartPayment Solutions",
      description: "A secure, multi-gateway payment processing platform supporting various payment methods. Features real-time transaction monitoring, fraud detection, detailed financial reporting, and merchant dashboard.",
      tech: ["PHP", "MySQL", "JavaScript", "Stripe API", "Bootstrap"],
      type: "solo",
      status: "deployed",
      github: "https://github.com/aamir0w0/smartpayment-solutions",
      live: "https://smartpayment-solutions.vercel.app/",
      icon: "fa-credit-card",
      color: "#00ff88",
      featured: true,
    },
    {
      id: 4,
      title: "Manchester City Council",
      description: "A fully responsive civic website for Manchester City Council, converted from static HTML/CSS to a modern React + Tailwind application. Features service cards, event carousel, and an accessibility settings panel.",
      tech: ["React", "Tailwind CSS", "Vite", "Font Awesome"],
      type: "solo",
      status: "deployed",
      github: "https://github.com/aamir0w0/manchester-council",
      live: "https://manchester-council.vercel.app/",
      icon: "fa-building-columns",
      color: "#7c3aed",
      featured: false,
    },
    {
      id: 5,
      title: "LondonLocal",
      description: "A community social network and guide for international students and tourists arriving in London. Multi-page React SPA with attractions, transport guide, student deals, contact forms and scroll animations.",
      tech: ["React", "Vite", "Tailwind CSS", "JavaScript"],
      type: "solo",
      status: "deployed",
      github: "https://github.com/aamir0w0/",
      live: "https://london-local.vercel.app/",
      icon: "fa-map-location-dot",
      color: "#C9A84C",
      featured: false,
    },
    {
      id: 6,
      title: "Apex",
      description: "Developed a modern and responsive website for Apex using React. Created interactive UI components and supported database management tasks using MySQL/phpMyAdmin.",
      tech: ["React", "Vite", "Tailwind CSS", "JavaScript"],
      type: "collaborated",
      status: "deployed",
      github: "https://github.com/aamir0w0/",
      live: "https://apexibf.com/",
      icon: "fa-globe", // 🌐 website
      color: "#C9A84C",
      featured: false,
    },
    {
      id: 7,
      title: "Royal Catering",
      description: "A dynamic catering management system built with PHP and MySQL. It allows package selection, event customization, and real-time cost calculation.",
      tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      type: "solo", // ✅ fixed
      status: "live on company server",
      github: "https://github.com/aamir0w0/",
      live: "https://zeeshanr157.sg-host.com/index.php",
      icon: "fa-utensils", // 🍽️ catering related
      color: "#C9A84C",
      featured: true, // ⭐ make this featured (recommended)
    },
    {
      id: 8,
      title: "AMW-Works Website",
      description: "A modern React-based website with responsive UI, smooth navigation, and optimized performance.",
      tech: ["React", "Tailwind CSS", "JavaScript"], // ✅ fixed
      type: "solo", // ✅ fixed
      status: "deployed on vercel",
      github: "https://github.com/aamir0w0/",
      live: "https://amw-works.vercel.app/",
      icon: "fa-code", // 💻 dev project
      color: "#C9A84C",
      featured: true, // ⭐ highlight it
    }

  ],
  experience: [
    {
      id: 1,
      role: "Full Stack Developer",
      company: "CFE Solutions",
      period: "JAN 2026 – Present",
      type: "job",
      description: "Building and maintaining full-stack web applications using MongoDB, Node.js, PHP, and MySQL. Working on client projects across various industries, delivering scalable and performant solutions.",
      icon: "fa-briefcase",
      color: "#00f5ff",
    },
    {
      id: 2,
      role: "Full Stack Web Development Intern",
      company: "Ideoversity",
      period: "2025 · 2 Months",
      type: "internship",
      description: "Completed an intensive 2-month internship working on real-world projects. Gained hands-on experience with MERN stack development, RESTful APIs, and agile development workflows.",
      icon: "fa-laptop-code",
      color: "#7c3aed",
    },
    {
      id: 3,
      role: "BS Software Engineering",
      company: "University",
      period: "2021 – 2025",
      type: "education",
      description: "Bachelor's degree in Software Engineering covering data structures, algorithms, database systems, software architecture, web development, and project management.",
      icon: "fa-graduation-cap",
      color: "#f472b6",
    },
    {
      id: 4,
      role: "Full Stack Web Development",
      company: "Certificate Course",
      period: "2025",
      type: "certificate",
      description: "Completed a comprehensive full-stack web development certification covering modern JavaScript, React, Node.js, Express, MongoDB, and deployment workflows.",
      icon: "fa-certificate",
      color: "#00ff88",
    },
  ],
  contact: {
    email: "aamirkhalil034@gmail.com",
    github: "github.com/aamir0w0",
    linkedin: "https://www.linkedin.com/in/muhammad-aamir-khalil-67484a20b",
    location: "Pakistan",
  },
};

// ─── HOOKS ───────────────────────────────────────────────────────────────────
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) el.classList.add("visible"); }, { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

function useTypewriter(words, speed = 100) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    const timer = setTimeout(() => {
      if (!deleting) {
        if (charIndex < current.length) {
          setDisplayed(current.slice(0, charIndex + 1));
          setCharIndex(c => c + 1);
        } else {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        if (charIndex > 0) {
          setDisplayed(current.slice(0, charIndex - 1));
          setCharIndex(c => c - 1);
        } else {
          setDeleting(false);
          setWordIndex(w => (w + 1) % words.length);
        }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timer);
  }, [charIndex, deleting, wordIndex, words, speed]);

  return displayed;
}

// ─── ANIMATED BACKGROUND ─────────────────────────────────────────────────────
function AnimatedBackground() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animId;
    let particles = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener("resize", resize);
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: [
          "rgba(0,245,255,",
          "rgba(124,58,237,",
          "rgba(0,255,136,",
          "rgba(244,114,182,"
        ][Math.floor(Math.random() * 4)],
      });
    }
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color + p.opacity + ")";
        ctx.fill();
      });
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p.x - p2.x, dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(0,245,255,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });
      animId = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(animId); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none" }} />;
}

// ─── NAVBAR ──────────────────────────────────────────────────────────────────
function Navbar({ section, setSection, isAdmin, setIsAdmin, data }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = ["home", "about", "projects", "experience", "resume", "contact"];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
      background: scrolled ? "rgba(5,5,8,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "none",
      transition: "all 0.4s ease",
      padding: "0 24px",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", height: 68, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={() => setSection("home")} style={{ background: "none", border: "none", cursor: "pointer" }}>
          <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 22, fontWeight: 800, color: "#fff" }}>
            <span className="gradient-text">AM</span>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, marginLeft: 6, fontWeight: 400 }}>dev</span>
          </span>
        </button>

        <div className="hide-mobile" style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {navItems.map(item => (
            <button key={item} onClick={() => setSection(item)}
              style={{
                background: "none", border: "none", cursor: "pointer",
                padding: "8px 16px", borderRadius: 6,
                fontSize: 13, fontWeight: 500, fontFamily: "'Space Grotesk', sans-serif",
                color: section === item ? "var(--cyan)" : "var(--muted)",
                borderBottom: section === item ? "2px solid var(--cyan)" : "2px solid transparent",
                transition: "all 0.2s", textTransform: "capitalize",
              }}>
              {item}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {isAdmin ? (
            <button onClick={() => setSection("admin")}
              style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.4)", color: "#a78bfa", borderRadius: 6, padding: "7px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Syne',sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
              <i className="fa-solid fa-shield-halved" style={{ fontSize: 11 }} /> Admin
            </button>
          ) : (
            <button onClick={() => setSection("login")}
              style={{ background: "rgba(0,245,255,0.05)", border: "1px solid rgba(0,245,255,0.2)", color: "var(--cyan)", borderRadius: 6, padding: "7px 14px", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "'Syne',sans-serif" }}>
              Login
            </button>
          )}
          <button className="show-mobile" onClick={() => setMenuOpen(!menuOpen)}
            style={{ background: "none", border: "none", color: "#fff", fontSize: 18, cursor: "pointer" }}>
            <i className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"}`} />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div style={{ background: "rgba(5,5,8,0.97)", borderTop: "1px solid var(--border)", padding: "12px 24px 16px" }}>
          {navItems.map(item => (
            <button key={item} onClick={() => { setSection(item); setMenuOpen(false); }}
              style={{ display: "block", width: "100%", textAlign: "left", background: "none", border: "none", color: section === item ? "var(--cyan)" : "var(--muted)", padding: "12px 0", fontSize: 15, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", borderBottom: "1px solid var(--border)", textTransform: "capitalize" }}>
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── HERO SECTION ────────────────────────────────────────────────────────────
function HeroSection({ data, setSection }) {
  const typed = useTypewriter(["Full Stack Developer", "Familiar with MongoDB", "React Developer", "Working knowledge of MySQL and phpMyAdmin"], 80);

  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 24px 60px", position: "relative" }}>
      <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        {/* Status badge */}
        {data.hero.available && (
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,255,136,0.06)", border: "1px solid rgba(0,255,136,0.25)", borderRadius: 20, padding: "6px 18px", fontSize: 12, color: "#00ff88", marginBottom: 32, fontWeight: 600 }}>
            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#00ff88", display: "inline-block", animation: "pulse-glow 1.5s infinite" }} />
            Available for opportunities
          </div>
        )}

        <h1 style={{ fontSize: "clamp(3rem,10vw,7rem)", fontWeight: 800, lineHeight: 1.05, marginBottom: 24, letterSpacing: "-0.02em" }}>
          <span style={{ display: "block", color: "rgba(255,255,255,0.9)" }}>Hi, I'm</span>
          <span className="gradient-text" style={{ display: "block" }}>{data.hero.name}</span>
        </h1>

        <div style={{ fontSize: "clamp(1.2rem,3vw,1.8rem)", color: "var(--muted)", marginBottom: 16, minHeight: 44, fontFamily: "'JetBrains Mono',monospace", fontWeight: 400 }}>
          <span style={{ color: "var(--cyan)" }}>{">"}</span>{" "}
          <span style={{ color: "#fff" }}>{typed}</span>
          <span style={{ animation: "blink 1s infinite", color: "var(--cyan)" }}>|</span>
        </div>

        <p style={{ fontSize: 16, color: "var(--muted)", maxWidth: 560, margin: "0 auto 48px", lineHeight: 1.8 }}>
          {data.hero.subtitle}
        </p>

        <div style={{ display: "flex", justifyContent: "center", gap: 14, flexWrap: "wrap", marginBottom: 64 }}>
          <button className="btn-primary" onClick={() => setSection("projects")}>
            View Projects <i className="fa-solid fa-arrow-right" style={{ marginLeft: 8 }} />
          </button>
          <button className="btn-ghost" onClick={() => setSection("contact")}>
            <i className="fa-solid fa-envelope" style={{ marginRight: 8 }} />Get in Touch
          </button>
        </div>

        {/* Tech stack pills */}
        <div style={{ display: "flex", justifyContent: "center", gap: 10, flexWrap: "wrap" }}>
          {["MongoDB", "Node.js", "React", "PHP", "MySQL", "JavaScript"].map(tech => (
            <span key={tech} style={{ background: "var(--card)", border: "var(--border) 1px solid", borderRadius: 6, padding: "5px 14px", fontSize: 12, color: "var(--muted)", fontFamily: "'JetBrains Mono',monospace" }}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT SECTION ───────────────────────────────────────────────────────────
function AboutSection({ data }) {
  const r1 = useReveal(), r2 = useReveal();

  const stats = [
    { num: "5+", label: "Projects Built" },
    { num: "6+", label: "Months Experience" },
    { num: "6+", label: "Tech Stacks" },
    { num: "1", label: "Current Job" },
  ];

  return (
    <section style={{ padding: "100px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={r1} className="reveal" style={{ textAlign: "center", marginBottom: 72 }}>
          <div className="section-label"><i className="fa-solid fa-user" /> About Me</div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, color: "#fff", marginBottom: 16 }}>
            The Developer <span className="gradient-text">Behind the Code</span>
          </h2>
        </div>

        <div ref={r2} className="reveal" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
          {/* Left */}
          <div>
            <p style={{ fontSize: 16, color: "var(--muted)", lineHeight: 1.9, marginBottom: 28 }}>{data.about.bio}</p>

            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: "fa-graduation-cap", color: "#f472b6", label: data.about.education },
                { icon: "fa-certificate", color: "#00ff88", label: data.about.certificate },
                { icon: "fa-laptop-code", color: "#7c3aed", label: data.about.internship },
                { icon: "fa-briefcase", color: "#00f5ff", label: data.about.currentJob },
              ].map(item => (
                <div key={item.label} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 18px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: `${item.color}18`, border: `1px solid ${item.color}33`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <i className={`fa-solid ${item.icon}`} style={{ color: item.color, fontSize: 14 }} />
                  </div>
                  <span style={{ color: "rgba(255,255,255,0.75)", fontSize: 14 }}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right - Stats + Skills */}
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
              {stats.map(s => (
                <div key={s.label} style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, padding: "24px 20px", textAlign: "center" }}>
                  <div style={{ fontFamily: "'Syne',sans-serif", fontSize: 36, fontWeight: 800, color: "var(--cyan)", marginBottom: 6 }}>{s.num}</div>
                  <div style={{ color: "var(--muted)", fontSize: 12, letterSpacing: "0.06em" }}>{s.label}</div>
                </div>
              ))}
            </div>

            <div>
              {data.skills.map((skill, i) => (
                <div key={skill.name} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 13, color: "var(--muted)", display: "flex", alignItems: "center", gap: 8 }}>
                      <i className={`fa-brands ${skill.icon}`} style={{ color: skill.color, fontSize: 14 }} />
                      {skill.name}
                    </span>
                    <span style={{ fontSize: 12, color: skill.color, fontFamily: "'JetBrains Mono',monospace" }}>{skill.level}%</span>
                  </div>
                  <div style={{ height: 4, background: "rgba(255,255,255,0.06)", borderRadius: 2, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${skill.level}%`, background: `linear-gradient(90deg, ${skill.color}, ${skill.color}88)`, borderRadius: 2, transition: "width 1s ease 0.3s" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS SECTION ────────────────────────────────────────────────────────
function ProjectsSection({ data, setSection }) {
  const [filter, setFilter] = useState("all");
  const r1 = useReveal();

  const filtered = filter === "all" ? data.projects
    : filter === "solo" ? data.projects.filter(p => p.type === "solo")
      : data.projects.filter(p => p.type === "collaborated");

  return (
    <section style={{ padding: "100px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div ref={r1} className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="section-label"><i className="fa-solid fa-code" /> Projects</div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, color: "#fff", marginBottom: 16 }}>
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 15 }}>A mix of solo builds and team collaborations</p>
        </div>

        {/* Filter tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: 4, marginBottom: 48, background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10, padding: 4, width: "fit-content", margin: "0 auto 48px" }}>
          {[["all", "All Projects"], ["solo", "Solo Builds"], ["collaborated", "Collaborated"]].map(([val, label]) => (
            <button key={val} onClick={() => setFilter(val)}
              style={{ background: filter === val ? "rgba(0,245,255,0.1)" : "transparent", border: filter === val ? "1px solid rgba(0,245,255,0.3)" : "1px solid transparent", color: filter === val ? "var(--cyan)" : "var(--muted)", borderRadius: 7, padding: "8px 18px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", transition: "all 0.2s" }}>
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
          {filtered.map((proj, i) => (
            <ProjectCard key={proj.id} proj={proj} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ proj, delay }) {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal card-hover"
      style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", position: "relative", transitionDelay: `${delay}s` }}>
      {/* Top bar */}
      <div style={{ background: `${proj.color}10`, borderBottom: `1px solid ${proj.color}22`, padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ width: 44, height: 44, borderRadius: 10, background: `${proj.color}18`, border: `1px solid ${proj.color}33`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <i className={`fa-solid ${proj.icon}`} style={{ color: proj.color, fontSize: 18 }} />
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ background: proj.type === "solo" ? "rgba(0,255,136,0.1)" : "rgba(124,58,237,0.1)", border: `1px solid ${proj.type === "solo" ? "rgba(0,255,136,0.3)" : "rgba(124,58,237,0.3)"}`, color: proj.type === "solo" ? "#00ff88" : "#a78bfa", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {proj.type === "solo" ? "Solo" : "Collab"}
          </span>
          {proj.featured && (
            <span style={{ background: "rgba(244,114,182,0.1)", border: "1px solid rgba(244,114,182,0.3)", color: "#f472b6", fontSize: 10, fontWeight: 700, padding: "3px 10px", borderRadius: 12, letterSpacing: "0.08em", textTransform: "uppercase" }}>
              Featured
            </span>
          )}
        </div>
      </div>

      <div style={{ padding: "24px" }}>
        <h3 style={{ fontSize: 19, fontWeight: 700, color: "#fff", marginBottom: 10 }}>{proj.title}</h3>
        <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7, marginBottom: 18 }}>{proj.description}</p>

        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
          {proj.tech.map(t => (
            <span key={t} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)", fontSize: 11, padding: "3px 10px", borderRadius: 5, fontFamily: "'JetBrains Mono',monospace" }}>
              {t}
            </span>
          ))}
        </div>

        <div style={{ display: "flex", gap: 10 }}>
          <a href={proj.github}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 7, padding: "9px", color: "var(--muted)", fontSize: 13, transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "var(--muted)"; }}>
            <i className="fa-brands fa-github" /> Code
          </a>
          <a href={proj.live}
            style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6, background: `${proj.color}10`, border: `1px solid ${proj.color}33`, borderRadius: 7, padding: "9px", color: proj.color, fontSize: 13, transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = `${proj.color}20`; }}
            onMouseLeave={e => { e.currentTarget.style.background = `${proj.color}10`; }}>
            <i className="fa-solid fa-arrow-up-right-from-square" /> Live
          </a>
        </div>
      </div>
    </div>
  );
}

// ─── EXPERIENCE SECTION ──────────────────────────────────────────────────────
function ExperienceSection({ data }) {
  const r1 = useReveal();
  return (
    <section style={{ padding: "100px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <div ref={r1} className="reveal" style={{ textAlign: "center", marginBottom: 72 }}>
          <div className="section-label"><i className="fa-solid fa-timeline" /> Experience</div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, color: "#fff", marginBottom: 16 }}>
            My <span className="gradient-text">Journey</span>
          </h2>
        </div>

        <div style={{ position: "relative", paddingLeft: 32 }}>
          <div style={{ position: "absolute", left: 10, top: 0, bottom: 0, width: 1, background: "linear-gradient(to bottom, var(--cyan), var(--violet), var(--pink), var(--green))" }} />

          {data.experience.map((exp, i) => {
            const ref = useReveal();
            return (
              <div key={exp.id} ref={ref} className="reveal" style={{ marginBottom: 40, transitionDelay: `${i * 0.1}s` }}>
                <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                  <div style={{ position: "absolute", left: 0, width: 20, height: 20, borderRadius: "50%", background: exp.color, border: "3px solid var(--bg)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 4 }}>
                    <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#000" }} />
                  </div>
                  <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 14, padding: "22px 24px", flex: 1 }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = `${exp.color}44`}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "var(--border)"}>
                    <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
                      <div>
                        <h3 style={{ fontSize: 17, fontWeight: 700, color: "#fff", marginBottom: 3 }}>{exp.role}</h3>
                        <span style={{ color: exp.color, fontSize: 13, fontWeight: 600 }}>{exp.company}</span>
                      </div>
                      <span style={{ background: `${exp.color}12`, border: `1px solid ${exp.color}30`, color: exp.color, fontSize: 11, fontWeight: 700, padding: "4px 12px", borderRadius: 8, height: "fit-content", whiteSpace: "nowrap", fontFamily: "'JetBrains Mono',monospace" }}>
                        {exp.period}
                      </span>
                    </div>
                    <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7 }}>{exp.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// ─── RESUME SECTION ──────────────────────────────────────────────────────────
function ResumeSection({ data }) {
  const r1 = useReveal();
  const r2 = useReveal();

  return (
    <section style={{ padding: "100px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div ref={r1} className="reveal" style={{ textAlign: "center", marginBottom: 56 }}>
          <div className="section-label"><i className="fa-solid fa-file-lines" /> Resume</div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, color: "#fff", marginBottom: 16 }}>
            My <span className="gradient-text">Resume</span>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 15, maxWidth: 650, margin: "0 auto" }}>
            {data.resume.subtitle}
          </p>
        </div>

        <div
          ref={r2}
          className="reveal card-hover"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            borderRadius: 18,
            overflow: "hidden",
          }}
        >
          <div
            className="grid-1-mobile"
            style={{
              display: "grid",
              gridTemplateColumns: "1.1fr 0.9fr",
              gap: 0,
            }}
          >
            <div
              style={{
                padding: "32px",
                borderRight: "1px solid var(--border)",
                background: "linear-gradient(135deg, rgba(0,245,255,0.04), rgba(124,58,237,0.04))",
              }}
            >
              <div
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 16,
                  padding: "18px",
                  minHeight: 500,
                }}
              >
                <iframe
                  src={data.resume.file}
                  title={data.resume.previewTitle}
                  style={{
                    width: "100%",
                    height: "460px",
                    border: "none",
                    borderRadius: 12,
                    background: "#fff",
                  }}
                />
              </div>
            </div>

            <div style={{ padding: "32px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 16,
                  background: "rgba(0,245,255,0.08)",
                  border: "1px solid rgba(0,245,255,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 24,
                }}
              >
                <i className="fa-solid fa-file-arrow-down" style={{ color: "var(--cyan)", fontSize: 26 }} />
              </div>

              <h3 style={{ fontSize: 26, fontWeight: 800, color: "#fff", marginBottom: 14 }}>
                {data.resume.title}
              </h3>

              <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.8, marginBottom: 28 }}>
                Download my latest resume to explore my professional experience, technical skills,
                certifications, and recent development projects.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 28 }}>
                {["React", "Full Stack", "Projects", "Experience", "Certificates"].map((item) => (
                  <span
                    key={item}
                    style={{
                      background: "rgba(255,255,255,0.04)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.6)",
                      fontSize: 12,
                      padding: "6px 12px",
                      borderRadius: 6,
                      fontFamily: "'JetBrains Mono',monospace",
                    }}
                  >
                    {item}
                  </span>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a
                  href={data.resume.file}
                  download
                  className="btn-primary"
                  style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
                >
                  <i className="fa-solid fa-download" style={{ marginRight: 8 }} />
                  {data.resume.buttonText}
                </a>

                <a
                  href={data.resume.file}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-ghost"
                  style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
                >
                  <i className="fa-solid fa-eye" style={{ marginRight: 8 }} />
                  View Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT SECTION ─────────────────────────────────────────────────────────
function ContactSection({ data }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const r1 = useReveal();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await emailjs.send(
        'service_b3im1o4',    // from EmailJS dashboard
        'template_0zucnmj',   // from EmailJS dashboard
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        'O37Ws6WgZ4PX52xQs'     // from EmailJS dashboard
      );

      setSent(true);           // you already have this state
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      alert('Failed to send message. Please try again.');
    }
  };

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 8, padding: "12px 16px", color: "#fff", fontSize: 14,
    fontFamily: "'Space Grotesk',sans-serif", outline: "none", transition: "border-color 0.2s",
  };

  return (
    <section style={{ padding: "100px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div ref={r1} className="reveal" style={{ textAlign: "center", marginBottom: 72 }}>
          <div className="section-label"><i className="fa-solid fa-envelope" /> Contact</div>
          <h2 style={{ fontSize: "clamp(2rem,5vw,3.2rem)", fontWeight: 800, color: "#fff", marginBottom: 16 }}>
            Let's <span className="gradient-text">Work Together</span>
          </h2>
          <p style={{ color: "var(--muted)", fontSize: 15 }}>Have a project in mind? I'd love to hear about it.</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 48 }}>
          <div>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 24 }}>Get in Touch</h3>
            {[
              { icon: "fa-envelope", label: "Email", value: data.contact.email, color: "#00f5ff" },
              { icon: "fa-brands fa-github", label: "GitHub", value: data.contact.github, color: "#fff" },
              { icon: "fa-brands fa-linkedin", label: "LinkedIn", value: data.contact.linkedin, color: "#0077B5" },
              { icon: "fa-map-pin", label: "Location", value: data.contact.location, color: "#f472b6" },
            ].map(item => (
              <div key={item.label} style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 18, padding: "16px 18px", background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10 }}>
                <div style={{ width: 38, height: 38, borderRadius: 8, background: `${item.color}12`, border: `1px solid ${item.color}25`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className={`fa-solid ${item.icon}`} style={{ color: item.color, fontSize: 15 }} />
                </div>
                <div>
                  <div style={{ color: "var(--muted)", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 2 }}>{item.label}</div>
                  <div style={{ color: "#fff", fontSize: 14 }}>{item.value}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: 16, padding: "32px" }}>
            <h3 style={{ fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 24 }}>Send a Message</h3>
            {sent && (
              <div style={{ background: "rgba(0,255,136,0.08)", border: "1px solid rgba(0,255,136,0.3)", borderRadius: 8, padding: "12px 16px", marginBottom: 20, color: "#00ff88", fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
                <i className="fa-solid fa-check-circle" /> Message sent! I'll reply soon.
              </div>
            )}
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", color: "var(--muted)", fontSize: 12, fontWeight: 600, marginBottom: 7, letterSpacing: "0.08em", textTransform: "uppercase" }}>Name</label>
                <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" required style={inputStyle}
                  onFocus={e => e.target.style.borderColor = "rgba(0,245,255,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
              </div>
              <div style={{ marginBottom: 16 }}>
                <label style={{ display: "block", color: "var(--muted)", fontSize: 12, fontWeight: 600, marginBottom: 7, letterSpacing: "0.08em", textTransform: "uppercase" }}>Email</label>
                <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="your@email.com" required style={inputStyle}
                  onFocus={e => e.target.style.borderColor = "rgba(0,245,255,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", color: "var(--muted)", fontSize: 12, fontWeight: 600, marginBottom: 7, letterSpacing: "0.08em", textTransform: "uppercase" }}>Message</label>
                <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Tell me about your project..." required rows={5} style={{ ...inputStyle, resize: "vertical" }}
                  onFocus={e => e.target.style.borderColor = "rgba(0,245,255,0.4)"}
                  onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.08)"} />
              </div>
              <button type="submit" className="btn-primary" style={{ width: "100%" }}>
                Send Message <i className="fa-solid fa-paper-plane" style={{ marginLeft: 8 }} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer({ setSection }) {
  return (
    <footer style={{ borderTop: "1px solid var(--border)", padding: "32px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
        <span style={{ fontFamily: "'Syne',sans-serif", fontWeight: 800, fontSize: 18 }}>
          <span className="gradient-text">AM</span><span style={{ color: "var(--muted)", fontSize: 13, marginLeft: 6, fontWeight: 400 }}>dev</span>
        </span>
        <span style={{ color: "var(--muted)", fontSize: 13 }}>All Rights Are Reserved· © 2026 Aamir</span>
        <button onClick={() => setSection("login")} style={{ background: "none", border: "none", color: "var(--muted)", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          <i className="fa-solid fa-lock" style={{ fontSize: 10 }} /> Admin
        </button>
      </div>
    </footer>
  );
}

// ─── LOGIN PAGE ──────────────────────────────────────────────────────────────
function LoginPage({ setSection, setIsAdmin }) {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      if (form.username === "admin" && form.password === "aamir") {
        setIsAdmin(true);
        setSection("admin");
      } else {
        setError("Invalid username or password.");
      }
      setLoading(false);
    }, 800);
  };

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 8, padding: "13px 16px", color: "#fff", fontSize: 14,
    fontFamily: "'Space Grotesk',sans-serif", outline: "none", transition: "border-color 0.2s",
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px", position: "relative", zIndex: 1 }}>
      <div style={{ width: "100%", maxWidth: 420 }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <div style={{ width: 60, height: 60, borderRadius: 16, background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.4)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <i className="fa-solid fa-shield-halved" style={{ color: "#a78bfa", fontSize: 24 }} />
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 800, color: "#fff", marginBottom: 8 }}>Admin Login</h2>
          <p style={{ color: "var(--muted)", fontSize: 14 }}>Enter credentials to access the admin panel</p>
        </div>

        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, padding: "36px" }}>
          {error && (
            <div style={{ background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)", borderRadius: 8, padding: "11px 16px", marginBottom: 20, color: "#ff8080", fontSize: 13, display: "flex", alignItems: "center", gap: 8 }}>
              <i className="fa-solid fa-circle-exclamation" /> {error}
            </div>
          )}
          <form onSubmit={handleLogin}>
            <div style={{ marginBottom: 18 }}>
              <label style={{ display: "block", color: "var(--muted)", fontSize: 12, fontWeight: 600, marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>Username</label>
              <input type="text" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="admin" required style={inputStyle}
                onFocus={e => e.target.style.borderColor = "rgba(124,58,237,0.6)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
            </div>
            <div style={{ marginBottom: 28 }}>
              <label style={{ display: "block", color: "var(--muted)", fontSize: 12, fontWeight: 600, marginBottom: 8, letterSpacing: "0.08em", textTransform: "uppercase" }}>Password</label>
              <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} placeholder="••••••" required style={inputStyle}
                onFocus={e => e.target.style.borderColor = "rgba(124,58,237,0.6)"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
            </div>
            <button type="submit" disabled={loading}
              style={{ width: "100%", background: "linear-gradient(135deg,#7c3aed,#a78bfa)", color: "#fff", border: "none", borderRadius: 8, padding: "13px", fontWeight: 700, fontSize: 15, cursor: "pointer", fontFamily: "'Syne',sans-serif", opacity: loading ? 0.7 : 1 }}>
              {loading ? <><i className="fa-solid fa-spinner fa-spin" style={{ marginRight: 8 }} />Verifying...</> : <><i className="fa-solid fa-arrow-right-to-bracket" style={{ marginRight: 8 }} />Login</>}
            </button>
          </form>
        </div>

        <button onClick={() => setSection("home")} style={{ display: "block", margin: "20px auto 0", background: "none", border: "none", color: "var(--muted)", fontSize: 13, cursor: "pointer" }}>
          ← Back to portfolio
        </button>
      </div>
    </div>
  );
}

// ─── ADMIN PANEL ─────────────────────────────────────────────────────────────
function AdminPanel({ data, setData, setSection, setIsAdmin }) {
  const [tab, setTab] = useState("hero");
  const [saved, setSaved] = useState(false);

  const save = (key, value) => {
    setData(prev => ({ ...prev, [key]: value }));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const tabs = [
    { key: "hero", icon: "fa-house", label: "Hero" },
    { key: "about", icon: "fa-user", label: "About" },
    { key: "skills", icon: "fa-code", label: "Skills" },
    { key: "projects", icon: "fa-folder", label: "Projects" },
    { key: "experience", icon: "fa-timeline", label: "Experience" },
    { key: "contact", icon: "fa-envelope", label: "Contact" },
  ];

  const inputStyle = {
    width: "100%", background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 8, padding: "11px 14px", color: "#fff", fontSize: 14,
    fontFamily: "'Space Grotesk',sans-serif", outline: "none", marginBottom: 14,
  };
  const labelStyle = { display: "block", color: "var(--muted)", fontSize: 11, fontWeight: 600, marginBottom: 6, letterSpacing: "0.1em", textTransform: "uppercase" };

  return (
    <div style={{ minHeight: "100vh", paddingTop: 68, position: "relative", zIndex: 1 }}>
      {/* Admin header */}
      <div style={{ background: "rgba(124,58,237,0.08)", borderBottom: "1px solid rgba(124,58,237,0.2)", padding: "20px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <div>
            <h1 style={{ fontFamily: "'Syne',sans-serif", fontSize: 22, fontWeight: 800, color: "#fff", marginBottom: 4 }}>
              <i className="fa-solid fa-shield-halved" style={{ color: "#a78bfa", marginRight: 10 }} />
              Admin Panel
            </h1>
            <p style={{ color: "var(--muted)", fontSize: 13 }}>Edit every section of your portfolio in real time</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {saved && (
              <span style={{ background: "rgba(0,255,136,0.1)", border: "1px solid rgba(0,255,136,0.3)", color: "#00ff88", borderRadius: 6, padding: "7px 14px", fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", gap: 6 }}>
                <i className="fa-solid fa-check" /> Saved!
              </span>
            )}
            <button onClick={() => setSection("home")}
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", color: "#fff", borderRadius: 7, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
              <i className="fa-solid fa-eye" style={{ fontSize: 11 }} /> Preview Site
            </button>
            <button onClick={() => { setIsAdmin(false); setSection("home"); }}
              style={{ background: "rgba(255,80,80,0.08)", border: "1px solid rgba(255,80,80,0.25)", color: "#ff8080", borderRadius: 7, padding: "8px 16px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", display: "flex", alignItems: "center", gap: 6 }}>
              <i className="fa-solid fa-arrow-right-from-bracket" style={{ fontSize: 11 }} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px", display: "grid", gridTemplateColumns: "220px 1fr", gap: 28 }}>
        {/* Sidebar */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: 14, padding: "12px", height: "fit-content", position: "sticky", top: 80 }}>
          {tabs.map(t => (
            <button key={t.key} onClick={() => setTab(t.key)}
              style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", background: tab === t.key ? "rgba(0,245,255,0.08)" : "none", border: tab === t.key ? "1px solid rgba(0,245,255,0.25)" : "1px solid transparent", color: tab === t.key ? "var(--cyan)" : "var(--muted)", borderRadius: 8, padding: "11px 14px", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Space Grotesk',sans-serif", marginBottom: 4, textAlign: "left", transition: "all 0.2s" }}>
              <i className={`fa-solid ${t.icon}`} style={{ width: 16, fontSize: 13 }} />
              {t.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: 14, padding: "28px" }}>

          {/* HERO TAB */}
          {tab === "hero" && (
            <AdminHeroTab data={data.hero} save={val => save("hero", val)} inputStyle={inputStyle} labelStyle={labelStyle} />
          )}

          {/* ABOUT TAB */}
          {tab === "about" && (
            <AdminAboutTab data={data.about} save={val => save("about", val)} inputStyle={inputStyle} labelStyle={labelStyle} />
          )}

          {/* SKILLS TAB */}
          {tab === "skills" && (
            <AdminSkillsTab data={data.skills} save={val => save("skills", val)} inputStyle={inputStyle} labelStyle={labelStyle} />
          )}

          {/* PROJECTS TAB */}
          {tab === "projects" && (
            <AdminProjectsTab data={data.projects} save={val => save("projects", val)} inputStyle={inputStyle} labelStyle={labelStyle} />
          )}

          {/* EXPERIENCE TAB */}
          {tab === "experience" && (
            <AdminExperienceTab data={data.experience} save={val => save("experience", val)} inputStyle={inputStyle} labelStyle={labelStyle} />
          )}

          {/* CONTACT TAB */}
          {tab === "contact" && (
            <AdminContactTab data={data.contact} save={val => save("contact", val)} inputStyle={inputStyle} labelStyle={labelStyle} />
          )}
        </div>
      </div>
    </div>
  );
}

// ─── ADMIN TABS ──────────────────────────────────────────────────────────────
function AdminHeroTab({ data, save, inputStyle, labelStyle }) {
  const [local, setLocal] = useState(data);
  return (
    <div>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 24 }}>Hero Section</h2>
      <label style={labelStyle}>Your Name</label>
      <input style={inputStyle} value={local.name} onChange={e => setLocal({ ...local, name: e.target.value })} />
      <label style={labelStyle}>Main Title</label>
      <input style={inputStyle} value={local.title} onChange={e => setLocal({ ...local, title: e.target.value })} />
      <label style={labelStyle}>Subtitle / Tagline</label>
      <input style={inputStyle} value={local.subtitle} onChange={e => setLocal({ ...local, subtitle: e.target.value })} />
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <input type="checkbox" id="available" checked={local.available} onChange={e => setLocal({ ...local, available: e.target.checked })} style={{ width: 16, height: 16, accentColor: "var(--cyan)" }} />
        <label htmlFor="available" style={{ color: "var(--muted)", fontSize: 14 }}>Show "Available for opportunities" badge</label>
      </div>
      <button className="btn-primary" onClick={() => save(local)}>Save Hero Section</button>
    </div>
  );
}

function AdminAboutTab({ data, save, inputStyle, labelStyle }) {
  const [local, setLocal] = useState(data);
  return (
    <div>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 24 }}>About Section</h2>
      <label style={labelStyle}>Bio</label>
      <textarea style={{ ...inputStyle, resize: "vertical" }} rows={5} value={local.bio} onChange={e => setLocal({ ...local, bio: e.target.value })} />
      <label style={labelStyle}>Education</label>
      <input style={inputStyle} value={local.education} onChange={e => setLocal({ ...local, education: e.target.value })} />
      <label style={labelStyle}>University</label>
      <input style={inputStyle} value={local.university} onChange={e => setLocal({ ...local, university: e.target.value })} />
      <label style={labelStyle}>Certificate</label>
      <input style={inputStyle} value={local.certificate} onChange={e => setLocal({ ...local, certificate: e.target.value })} />
      <label style={labelStyle}>Internship</label>
      <input style={inputStyle} value={local.internship} onChange={e => setLocal({ ...local, internship: e.target.value })} />
      <label style={labelStyle}>Current Job</label>
      <input style={inputStyle} value={local.currentJob} onChange={e => setLocal({ ...local, currentJob: e.target.value })} />
      <button className="btn-primary" onClick={() => save(local)}>Save About Section</button>
    </div>
  );
}

function AdminSkillsTab({ data, save, inputStyle, labelStyle }) {
  const [skills, setSkills] = useState(data);
  const update = (i, field, value) => {
    const updated = skills.map((s, idx) => idx === i ? { ...s, [field]: value } : s);
    setSkills(updated);
  };
  const add = () => setSkills([...skills, { name: "New Skill", level: 50, icon: "fa-code", color: "#00f5ff" }]);
  const remove = (i) => setSkills(skills.filter((_, idx) => idx !== i));
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff" }}>Skills</h2>
        <button className="btn-ghost" onClick={add} style={{ padding: "7px 16px", fontSize: 13 }}>+ Add Skill</button>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {skills.map((skill, i) => (
          <div key={i} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 80px 80px auto", gap: 10, alignItems: "center" }}>
              <div>
                <label style={{ ...labelStyle, marginBottom: 4 }}>Name</label>
                <input style={{ ...inputStyle, marginBottom: 0 }} value={skill.name} onChange={e => update(i, "name", e.target.value)} />
              </div>
              <div>
                <label style={{ ...labelStyle, marginBottom: 4 }}>Icon Class</label>
                <input style={{ ...inputStyle, marginBottom: 0 }} value={skill.icon} onChange={e => update(i, "icon", e.target.value)} />
              </div>
              <div>
                <label style={{ ...labelStyle, marginBottom: 4 }}>Level %</label>
                <input style={{ ...inputStyle, marginBottom: 0 }} type="number" min={0} max={100} value={skill.level} onChange={e => update(i, "level", Number(e.target.value))} />
              </div>
              <div>
                <label style={{ ...labelStyle, marginBottom: 4 }}>Color</label>
                <input style={{ ...inputStyle, marginBottom: 0, padding: "6px" }} type="color" value={skill.color} onChange={e => update(i, "color", e.target.value)} />
              </div>
              <button onClick={() => remove(i)} style={{ background: "rgba(255,80,80,0.1)", border: "1px solid rgba(255,80,80,0.3)", color: "#ff8080", borderRadius: 6, padding: "8px 12px", cursor: "pointer", alignSelf: "flex-end" }}>
                <i className="fa-solid fa-trash" style={{ fontSize: 12 }} />
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24 }}>
        <button className="btn-primary" onClick={() => save(skills)}>Save Skills</button>
      </div>
    </div>
  );
}

function AdminProjectsTab({ data, save, inputStyle, labelStyle }) {
  const [projects, setProjects] = useState(data);
  const [editing, setEditing] = useState(null);

  const update = (id, field, value) => {
    setProjects(projects.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const add = () => {
    const newProj = { id: Date.now(), title: "New Project", description: "Project description", tech: ["React"], type: "solo", status: "deployed", github: "#", live: "#", icon: "fa-code", color: "#00f5ff", featured: false };
    setProjects([...projects, newProj]);
    setEditing(newProj.id);
  };

  const remove = (id) => { setProjects(projects.filter(p => p.id !== id)); if (editing === id) setEditing(null); };

  const editProj = editing ? projects.find(p => p.id === editing) : null;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff" }}>Projects</h2>
        <button className="btn-ghost" onClick={add} style={{ padding: "7px 16px", fontSize: 13 }}>+ Add Project</button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: editing ? "1fr" : "1fr", gap: 12 }}>
        {!editing ? (
          projects.map(proj => (
            <div key={proj.id} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flex: 1 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: `${proj.color}18`, border: `1px solid ${proj.color}33`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className={`fa-solid ${proj.icon}`} style={{ color: proj.color, fontSize: 14 }} />
                </div>
                <div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{proj.title}</div>
                  <div style={{ color: "var(--muted)", fontSize: 12 }}>{proj.type === "solo" ? "Solo" : "Collaborated"} · {proj.tech.slice(0, 3).join(", ")}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setEditing(proj.id)} style={{ background: "rgba(0,245,255,0.08)", border: "1px solid rgba(0,245,255,0.25)", color: "var(--cyan)", borderRadius: 6, padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>
                  <i className="fa-solid fa-pen" />
                </button>
                <button onClick={() => remove(proj.id)} style={{ background: "rgba(255,80,80,0.08)", border: "1px solid rgba(255,80,80,0.25)", color: "#ff8080", borderRadius: 6, padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>
                  <i className="fa-solid fa-trash" />
                </button>
              </div>
            </div>
          ))
        ) : editProj ? (
          <div>
            <button onClick={() => setEditing(null)} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 13, marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}>
              ← Back to all projects
            </button>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div>
                <label style={labelStyle}>Title</label>
                <input style={inputStyle} value={editProj.title} onChange={e => update(editProj.id, "title", e.target.value)} />
              </div>
              <div>
                <label style={labelStyle}>Icon (FA class)</label>
                <input style={inputStyle} value={editProj.icon} onChange={e => update(editProj.id, "icon", e.target.value)} />
              </div>
              <div>
                <label style={labelStyle}>Type</label>
                <select style={{ ...inputStyle, cursor: "pointer" }} value={editProj.type} onChange={e => update(editProj.id, "type", e.target.value)}>
                  <option value="solo">Solo</option>
                  <option value="collaborated">Collaborated</option>
                </select>
              </div>
              <div>
                <label style={labelStyle}>Color</label>
                <input type="color" style={{ ...inputStyle, padding: "6px" }} value={editProj.color} onChange={e => update(editProj.id, "color", e.target.value)} />
              </div>
              <div style={{ gridColumn: "1/-1" }}>
                <label style={labelStyle}>Description</label>
                <textarea style={{ ...inputStyle, resize: "vertical" }} rows={4} value={editProj.description} onChange={e => update(editProj.id, "description", e.target.value)} />
              </div>
              <div>
                <label style={labelStyle}>Tech Stack (comma separated)</label>
                <input style={inputStyle} value={editProj.tech.join(", ")} onChange={e => update(editProj.id, "tech", e.target.value.split(",").map(t => t.trim()))} />
              </div>
              <div>
                <label style={labelStyle}>GitHub URL</label>
                <input style={inputStyle} value={editProj.github} onChange={e => update(editProj.id, "github", e.target.value)} />
              </div>
              <div>
                <label style={labelStyle}>Live URL</label>
                <input style={inputStyle} value={editProj.live} onChange={e => update(editProj.id, "live", e.target.value)} />
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
              <input type="checkbox" id="featured" checked={editProj.featured} onChange={e => update(editProj.id, "featured", e.target.checked)} style={{ accentColor: "var(--cyan)", width: 16, height: 16 }} />
              <label htmlFor="featured" style={{ color: "var(--muted)", fontSize: 14 }}>Featured project</label>
            </div>
            <button className="btn-primary" onClick={() => { save(projects); setEditing(null); }}>Save Project</button>
          </div>
        ) : null}
      </div>

      {!editing && (
        <div style={{ marginTop: 24 }}>
          <button className="btn-primary" onClick={() => save(projects)}>Save All Projects</button>
        </div>
      )}
    </div>
  );
}

function AdminExperienceTab({ data, save, inputStyle, labelStyle }) {
  const [items, setItems] = useState(data);
  const [editing, setEditing] = useState(null);

  const update = (id, field, value) => setItems(items.map(i => i.id === id ? { ...i, [field]: value } : i));
  const remove = (id) => { setItems(items.filter(i => i.id !== id)); if (editing === id) setEditing(null); };
  const add = () => {
    const newItem = { id: Date.now(), role: "New Role", company: "Company", period: "2024", type: "job", description: "Description", icon: "fa-briefcase", color: "#00f5ff" };
    setItems([...items, newItem]);
    setEditing(newItem.id);
  };

  const editItem = editing ? items.find(i => i.id === editing) : null;

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff" }}>Experience & Education</h2>
        <button className="btn-ghost" onClick={add} style={{ padding: "7px 16px", fontSize: 13 }}>+ Add Entry</button>
      </div>

      {!editing ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {items.map(item => (
            <div key={item.id} style={{ background: "rgba(255,255,255,0.02)", border: "1px solid var(--border)", borderRadius: 10, padding: "14px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 34, height: 34, borderRadius: 8, background: `${item.color}18`, border: `1px solid ${item.color}33`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <i className={`fa-solid ${item.icon}`} style={{ color: item.color, fontSize: 13 }} />
                </div>
                <div>
                  <div style={{ color: "#fff", fontWeight: 600, fontSize: 14 }}>{item.role}</div>
                  <div style={{ color: "var(--muted)", fontSize: 12 }}>{item.company} · {item.period}</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8 }}>
                <button onClick={() => setEditing(item.id)} style={{ background: "rgba(0,245,255,0.08)", border: "1px solid rgba(0,245,255,0.25)", color: "var(--cyan)", borderRadius: 6, padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>
                  <i className="fa-solid fa-pen" />
                </button>
                <button onClick={() => remove(item.id)} style={{ background: "rgba(255,80,80,0.08)", border: "1px solid rgba(255,80,80,0.25)", color: "#ff8080", borderRadius: 6, padding: "6px 12px", fontSize: 12, cursor: "pointer" }}>
                  <i className="fa-solid fa-trash" />
                </button>
              </div>
            </div>
          ))}
          <div style={{ marginTop: 16 }}>
            <button className="btn-primary" onClick={() => save(items)}>Save Experience</button>
          </div>
        </div>
      ) : editItem ? (
        <div>
          <button onClick={() => setEditing(null)} style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer", fontSize: 13, marginBottom: 20, display: "flex", alignItems: "center", gap: 6 }}>← Back</button>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div>
              <label style={labelStyle}>Role / Title</label>
              <input style={inputStyle} value={editItem.role} onChange={e => update(editItem.id, "role", e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Company / Institution</label>
              <input style={inputStyle} value={editItem.company} onChange={e => update(editItem.id, "company", e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Period</label>
              <input style={inputStyle} value={editItem.period} onChange={e => update(editItem.id, "period", e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Type</label>
              <select style={{ ...inputStyle, cursor: "pointer" }} value={editItem.type} onChange={e => update(editItem.id, "type", e.target.value)}>
                {["job", "internship", "education", "certificate"].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Icon (FA class)</label>
              <input style={inputStyle} value={editItem.icon} onChange={e => update(editItem.id, "icon", e.target.value)} />
            </div>
            <div>
              <label style={labelStyle}>Color</label>
              <input type="color" style={{ ...inputStyle, padding: "6px" }} value={editItem.color} onChange={e => update(editItem.id, "color", e.target.value)} />
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <label style={labelStyle}>Description</label>
              <textarea style={{ ...inputStyle, resize: "vertical" }} rows={4} value={editItem.description} onChange={e => update(editItem.id, "description", e.target.value)} />
            </div>
          </div>
          <button className="btn-primary" onClick={() => { save(items); setEditing(null); }}>Save Entry</button>
        </div>
      ) : null}
    </div>
  );
}

function AdminContactTab({ data, save, inputStyle, labelStyle }) {
  const [local, setLocal] = useState(data);
  return (
    <div>
      <h2 style={{ fontFamily: "'Syne',sans-serif", fontSize: 20, fontWeight: 700, color: "#fff", marginBottom: 24 }}>Contact Info</h2>
      <label style={labelStyle}>Email</label>
      <input style={inputStyle} value={local.email} onChange={e => setLocal({ ...local, email: e.target.value })} />
      <label style={labelStyle}>GitHub URL</label>
      <input style={inputStyle} value={local.github} onChange={e => setLocal({ ...local, github: e.target.value })} />
      <label style={labelStyle}>LinkedIn URL</label>
      <input style={inputStyle} value={local.linkedin} onChange={e => setLocal({ ...local, linkedin: e.target.value })} />
      <label style={labelStyle}>Location</label>
      <input style={inputStyle} value={local.location} onChange={e => setLocal({ ...local, location: e.target.value })} />
      <button className="btn-primary" onClick={() => save(local)}>Save Contact Info</button>
    </div>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [section, setSection] = useState("home");
  const [isAdmin, setIsAdmin] = useState(false);
  const [data, setData] = useState(INITIAL_DATA);

  const handleSetSection = (s) => {
    setSection(s);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderSection = () => {
    if (section === "login") return <LoginPage setSection={handleSetSection} setIsAdmin={setIsAdmin} />;
    if (section === "admin") {
      if (!isAdmin) { handleSetSection("login"); return null; }
      return <AdminPanel data={data} setData={setData} setSection={handleSetSection} setIsAdmin={setIsAdmin} />;
    }
    return (
      <>
        {section === "home" && <HeroSection data={data} setSection={handleSetSection} />}
        {section === "about" && <AboutSection data={data} />}
        {section === "projects" && <ProjectsSection data={data} setSection={handleSetSection} />}
        {section === "experience" && <ExperienceSection data={data} />}
        {section === "resume" && <ResumeSection data={data} />}
        {section === "contact" && <ContactSection data={data} />}
        <Footer setSection={handleSetSection} />
      </>
    );
  };

  return (
    <>
      <GlobalStyles />
      <div className="noise-overlay" />
      <AnimatedBackground />
      <div style={{ position: "relative", zIndex: 2 }}>
        {section !== "login" && (
          <Navbar section={section} setSection={handleSetSection} isAdmin={isAdmin} setIsAdmin={setIsAdmin} data={data} />
        )}
        <main style={{ paddingTop: (section === "login" || section === "admin") ? 0 : 0 }}>
          {renderSection()}
        </main>
      </div>
    </>
  );
}
