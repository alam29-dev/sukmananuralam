const { useState, useEffect, useRef } = React;

// HTML5 Canvas Background rendering floating space-time atom network
function BackgroundCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = Math.min(55, Math.floor((width * height) / 22000));
    const connectionDistance = 110;
    
    // Track mouse coordinates for subtle attraction lines
    let mouse = { x: null, y: null };
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.3; // Slow drifting movement
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 1.5 + 1; // Atom size between 1px and 2.5px
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Boundary collision / wrap around
        if (this.x < 0 || this.x > width) this.vx = -this.vx;
        if (this.y < 0 || this.y > height) this.vy = -this.vy;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
        ctx.fill();
      }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Update and draw connection lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw();

        // Connect to mouse pointer
        if (mouse.x !== null) {
          const dx = p1.x - mouse.x;
          const dy = p1.y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < connectionDistance * 1.3) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.12 * (1 - dist / (connectionDistance * 1.3))})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }

        // Connect to neighboring particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.08 * (1 - dist / connectionDistance)})`;
            ctx.lineWidth = 0.4;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="space-time-background" />;
}

function App() {
  const [entered, setEntered] = useState(false);
  const [activeTab, setActiveTab] = useState(null); // null means centered Atom Network
  const [copiedText, setCopiedText] = useState("");

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(""), 2000);
  };

  const services = [
    {
      icon: "fa-solid fa-pen-nib",
      title: "Desain Visual",
      desc: "Materi promosi digital/cetak seperti poster, Instagram feed, banner, dan presentasi brand.",
      tags: ["Feed", "Poster", "Presentasi"]
    },
    {
      icon: "fa-solid fa-video",
      title: "Produksi Konten",
      desc: "Foto & video event, dokumentasi kegiatan, serta pembuatan video pendek (Reels/TikTok).",
      tags: ["Videografi", "Fotografi", "Reels"]
    },
    {
      icon: "fa-solid fa-share-nodes",
      title: "Sosial Media",
      desc: "Kelola media sosial bulanan: kalender konten, copywriting caption, dan optimasi postingan.",
      tags: ["SMM", "Copywriting", "Scheduling"]
    },
    {
      icon: "fa-solid fa-handshake",
      title: "External Support",
      desc: "Mitra kreatif harian/bulanan yang terintegrasi fleksibel dengan tim internal brand Anda.",
      tags: ["On-Site", "Creative Partner", "Flexible"]
    }
  ];

  const projects = [
    {
      image: "assets/images/project_socca_growth.png",
      category: "Sosial Media",
      title: "Honda Berdikari Motor",
      desc: "Pengelolaan penuh Instagram, desain feed, dan dokumentasi event Berdikari Fest.",
      tech: ["SMM", "Event", "Desain"]
    },
    {
      image: "assets/images/project_luminary_brand.png",
      category: "Branding",
      title: "Niwatori Ebisu",
      desc: "Desain komunikasi visual, promosi produk, dan produksi video iklan kreatif.",
      tech: ["Branding", "Video Ad", "Desain"]
    },
    {
      image: "assets/images/project_autoflow.png",
      category: "AI & Tech",
      title: "Autoflow AI Tools",
      desc: "Eksperimen integrasi kecerdasan buatan untuk mengotomatisasi produksi konten.",
      tech: ["AI", "Workflow", "Automation"]
    },
    {
      image: "assets/images/project_aura_health.png",
      category: "UI/UX Concept",
      title: "Aura Health & Fitness",
      desc: "Riset antarmuka pengguna (UI/UX) dan perancangan identitas visual digital brand.",
      tech: ["UI/UX", "Mobile Mockup", "Identity"]
    }
  ];

  const rates = [
    { service: "Desain Visual Feed", price: "Mulai Rp 100rb / Desain", details: "Pengerjaan 1-2 hari, revisi maks 2x." },
    { service: "Video Pendek (Reels/TikTok)", price: "Mulai Rp 250rb / Video", details: "Durasi maks 60 detik, musik & teks." },
    { service: "Dokumentasi Event", price: "Mulai Rp 1.5jt / Event", details: "Liputan on-site, edit foto & video highlight." },
    { service: "Sosial Media Bulanan", price: "Mulai Rp 2.5jt / Bulan", details: "Riset konten, copywriting, desain feed, posting." }
  ];

  const contacts = [
    { icon: "fa-brands fa-whatsapp", label: "WhatsApp", value: "081779066855", link: "https://wa.me/6281779066855" },
    { icon: "fa-solid fa-envelope", label: "Email", value: "sukmananuralam@gmail.com", link: "mailto:sukmananuralam@gmail.com" },
    { icon: "fa-solid fa-location-dot", label: "Lokasi", value: "Bekasi, Pondok Gede", link: "#" }
  ];

  // Orbit parameters: center (200, 200), radius 135
  const satellites = [
    { id: "home", label: "Beranda", icon: "fa-solid fa-house", cx: 200, cy: 200, x: 200, y: 65, direction: "top" },
    { id: "layanan", label: "Layanan", icon: "fa-solid fa-circle-nodes", cx: 200, cy: 200, x: 328, y: 158, direction: "right" },
    { id: "karya", label: "Galeri", icon: "fa-solid fa-briefcase", cx: 200, cy: 200, x: 279, y: 309, direction: "bottom" },
    { id: "biaya", label: "Rate Card", icon: "fa-solid fa-tags", cx: 200, cy: 200, x: 121, y: 309, direction: "left" },
    { id: "kontak", label: "Kontak", icon: "fa-solid fa-paper-plane", cx: 200, cy: 200, x: 72, y: 158, direction: "center" }
  ];

  // Render Portal Splash Gate if the user has not entered yet
  if (!entered) {
    return (
      <div className="portal-gate" onClick={() => setEntered(true)}>
        <BackgroundCanvas />
        <div className="portal-box">
          <h1 className="portal-text">I trust You Alam</h1>
          <div className="portal-arrow-indicator">
            <span>Klik untuk Masuk Portal</span>
            <i className="fa-solid fa-chevron-down"></i>
          </div>
        </div>
      </div>
    );
  }

  // Get active class based on tab direction
  const activeClassMap = {
    home: "shift-down",
    layanan: "shift-left",
    karya: "shift-up",
    biaya: "shift-right",
    kontak: "shift-center"
  };

  const currentShiftClass = activeTab ? activeClassMap[activeTab] : "";

  return (
    <div className={`app-wrapper ${activeTab ? "tab-active" : ""}`}>
      {/* Dynamic space-time atom canvas background */}
      <BackgroundCanvas />

      {/* Toast Feedback */}
      {copiedText && (
        <div className="toast">
          <i className="fa-solid fa-circle-check"></i>
          <span>{copiedText} disalin!</span>
        </div>
      )}

      {/* Main Layout containing the shifted Atom Network */}
      <div className="main-content-layout">
        
        {/* Atom Network Section (shifts in opposite direction of opened panel) */}
        <div className={`network-section ${currentShiftClass}`}>
          <div className="atom-network">
            {/* SVG Connection Lines */}
            <svg className="network-lines" viewBox="0 0 400 400">
              {satellites.map((sat) => (
                <line
                  key={sat.id}
                  x1={sat.cx}
                  y1={sat.cy}
                  x2={sat.x}
                  y2={sat.y}
                  className={`connection-line ${activeTab === sat.id ? "line-active" : ""}`}
                />
              ))}
            </svg>

            {/* Center Node (Profile Picture) */}
            <div 
              className="center-node" 
              onClick={() => setActiveTab(null)}
              title="Kembali ke Tengah"
            >
              <div className="avatar-wrap">
                <img src="assets/images/profile_avatar.png" alt="Sukmana Nur Alam" className="avatar-img" />
              </div>
              <div className="center-glow"></div>
            </div>

            {/* Satellite Nodes */}
            {satellites.map((sat) => (
              <div
                key={sat.id}
                className={`satellite-node node-${sat.id} ${activeTab === sat.id ? "node-active" : ""}`}
                style={{ left: `${sat.x}px`, top: `${sat.y}px` }}
                onClick={() => setActiveTab(sat.id)}
              >
                <div className="satellite-circle">
                  <i className={sat.icon}></i>
                </div>
                <span className="satellite-label">{sat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Edge & Corner Directional Panels */}
        {activeTab === "home" && (
          <div className="directional-panel panel-top slide-in-top">
            <button className="close-panel-btn" onClick={() => setActiveTab(null)} title="Tutup">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="panel-inner horizontal-panel-inner">
              <span className="subtitle-badge">CREATIVE VISUAL SUPPORT</span>
              <h1 className="view-title">Sukmana Nur Alam</h1>
              <p className="lead-text">
                Saya membantu brand menyampaikan identitas dan aktivitas mereka secara konsisten serta menarik melalui desain visual, dokumentasi event, dan SMM harian.
              </p>
              <div className="cta-group">
                <a href="https://wa.me/6281779066855" target="_blank" rel="noopener noreferrer" className="action-btn btn-fill">
                  <span>Hubungi via WhatsApp</span>
                  <i className="fa-brands fa-whatsapp"></i>
                </a>
              </div>
              <div className="quick-info-grid">
                {contacts.map((item, idx) => (
                  <div key={idx} className="info-tile" onClick={() => item.link === "#" ? null : window.open(item.link, "_blank")}>
                    <i className={item.icon}></i>
                    <div className="info-text">
                      <span className="info-label">{item.label}</span>
                      <span className="info-value">{item.value}</span>
                    </div>
                    {item.link !== "#" && (
                      <button className="copy-icon" onClick={(e) => { e.stopPropagation(); handleCopy(item.value, item.label); }} title="Salin">
                        <i className="fa-regular fa-copy"></i>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "layanan" && (
          <div className="directional-panel panel-right slide-in-right">
            <button className="close-panel-btn" onClick={() => setActiveTab(null)} title="Tutup">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="panel-inner">
              <span className="subtitle-badge">KEAHLIAN & SOLUSI</span>
              <h1 className="view-title">Layanan Utama</h1>
              <div className="grid-services">
                {services.map((item, idx) => (
                  <div key={idx} className="card-service">
                    <div className="icon-wrap">
                      <i className={item.icon}></i>
                    </div>
                    <h3 className="card-title">{item.title}</h3>
                    <p className="card-desc">{item.desc}</p>
                    <div className="card-chips">
                      {item.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="chip">{tag}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "karya" && (
          <div className="directional-panel panel-bottom slide-in-bottom">
            <button className="close-panel-btn" onClick={() => setActiveTab(null)} title="Tutup">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="panel-inner full-width-panel-inner">
              <div className="panel-header-centered">
                <span className="subtitle-badge">GALERI & PROYEK</span>
                <h1 className="view-title">Galeri Terpilih</h1>
              </div>
              <div className="grid-works">
                {projects.map((item, idx) => (
                  <div key={idx} className="card-work">
                    <div className="work-image-box">
                      <img src={item.image} alt={item.title} className="work-image" />
                    </div>
                    <div className="work-body">
                      <span className="work-cat">{item.category}</span>
                      <h3 className="work-title">{item.title}</h3>
                      <p className="work-desc">{item.desc}</p>
                      <div className="work-tech">
                        {item.tech.map((t, tIdx) => (
                          <span key={tIdx} className="mini-chip">{t}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "biaya" && (
          <div className="directional-panel panel-left slide-in-left">
            <button className="close-panel-btn" onClick={() => setActiveTab(null)} title="Tutup">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="panel-inner">
              <span className="subtitle-badge">ESTIMASI INVESTASI</span>
              <h1 className="view-title">Rate Card Jasa</h1>
              <div className="table-wrapper">
                <table className="rates-card-table">
                  <thead>
                    <tr>
                      <th>Layanan</th>
                      <th>Tarif Jasa</th>
                      <th>Detail</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rates.map((rate, idx) => (
                      <tr key={idx}>
                        <td className="col-service">{rate.service}</td>
                        <td className="col-price">{rate.price}</td>
                        <td className="col-details">{rate.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "kontak" && (
          <div className="directional-panel panel-center scale-in-center">
            <button className="close-panel-btn" onClick={() => setActiveTab(null)} title="Tutup">
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="panel-inner">
              <span className="subtitle-badge">HUBUNGI SAYA</span>
              <h1 className="view-title">Mari Berkolaborasi</h1>
              <p className="contact-intro">
                Butuh support visual kreatif harian atau untuk event khusus? Hubungi saya di bawah ini.
              </p>
              <div className="contact-buttons-group">
                <a href="https://wa.me/6281779066855" target="_blank" rel="noopener noreferrer" className="contact-tile-btn">
                  <div className="tile-icon-box whatsapp-color">
                    <i className="fa-brands fa-whatsapp"></i>
                  </div>
                  <div className="tile-text">
                    <span className="tile-label">WhatsApp</span>
                    <span className="tile-val">081779066855</span>
                  </div>
                  <i className="fa-solid fa-arrow-up-right-from-square arrow-link"></i>
                </a>
                <a href="mailto:sukmananuralam@gmail.com" className="contact-tile-btn">
                  <div className="tile-icon-box email-color">
                    <i className="fa-solid fa-envelope"></i>
                  </div>
                  <div className="tile-text">
                    <span className="tile-label">Email</span>
                    <span className="tile-val">sukmananuralam@gmail.com</span>
                  </div>
                  <i className="fa-solid fa-arrow-up-right-from-square arrow-link"></i>
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

// Render the application to the root container
const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(<App />);
