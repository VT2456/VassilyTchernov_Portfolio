import { PROFILE, PROJECTS } from '../data/portfolioData';

export function generateStandaloneHtml(): string {
  const projectsJson = JSON.stringify(
    PROJECTS.map((p) => ({
      id: p.id,
      title: p.title,
      course: p.course,
      date: p.date,
      category: p.category,
      featured: p.featured,
      summary: p.summary,
      paragraphs: p.paragraphs,
      images: p.images.map((img) => ({
        src: img.originalUrl,
        caption: img.caption,
      })),
      videoUrl: p.videoUrl || null,
      reportUrl: p.id === 'dc-shunt-motor'
        ? 'https://f1a9b046-5071-40a3-a51c-37911948b5c1.filesusr.com/ugd/a3cc1d_40de8570723e44aa94fe27bc95f313b1.pdf'
        : null,
    })),
    null,
    2
  );

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${PROFILE.name} — Electrical Engineering Portfolio</title>
  <meta name="description" content="Electrical Engineering portfolio of ${PROFILE.name} (${PROFILE.university}, Expected Graduation: ${PROFILE.expectedGraduation})." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&family=Outfit:wght@500;600;700&display=swap" rel="stylesheet" />
  <style>
    :root {
      --bg: #F8F8FC;
      --surface: #FFFDFC;
      --ink: #1A1C2A;
      --muted: #4A5073;
      --border: #DCDEE9;
      --accent: #1044FA;
      --dark-bg: #0E111E;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      font-family: 'IBM Plex Sans', system-ui, sans-serif;
      background: var(--bg);
      color: var(--ink);
      line-height: 1.6;
    }
    h1, h2, h3 { font-family: 'Outfit', system-ui, sans-serif; line-height: 1.15; }
    .mono { font-family: 'JetBrains Mono', monospace; }
    .container { max-width: 1120px; margin: 0 auto; padding: 0 24px; }

    header {
      position: sticky; top: 0; z-index: 40;
      background: rgba(255, 253, 252, 0.92);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
    }
    .nav-inner {
      height: 64px; display: flex; align-items: center; justify-content: space-between; gap: 32px;
    }
    .brand { font-family: 'Outfit', sans-serif; font-weight: 600; font-size: 18px; color: var(--ink); text-decoration: none; white-space: nowrap; }
    nav { display: flex; gap: 28px; }
    nav a { font-size: 14px; font-weight: 500; color: var(--muted); text-decoration: none; }
    nav a:hover { color: var(--ink); text-decoration: underline; text-underline-offset: 4px; }
    .btn {
      display: inline-flex; align-items: center; justify-content: center;
      padding: 10px 18px; border-radius: 8px; font-size: 13px; font-weight: 500;
      text-decoration: none; cursor: pointer; border: 1px solid transparent; transition: 150ms ease;
    }
    .btn-primary { background: var(--accent); color: #fff; }
    .btn-primary:hover { background: #0D36C9; }
    .btn-outline { background: transparent; color: #fff; border-color: rgba(255,255,255,0.28); }
    .btn-outline:hover { background: rgba(255,255,255,0.08); }

    .hero {
      position: relative; background: var(--dark-bg); color: #fff;
      padding: 80px 0; overflow: hidden;
    }
    .hero-bg {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.28;
    }
    .hero-grid {
      position: relative; z-index: 2;
      display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 48px; align-items: center;
    }
    .kicker { font-size: 13px; color: #9FB3FF; margin-bottom: 14px; }
    .hero h1 { font-size: clamp(2.5rem, 4.5vw, 3.75rem); letter-spacing: -0.02em; margin-bottom: 18px; }
    .hero p { font-size: 17px; color: #DCDEE9; max-width: 540px; margin-bottom: 28px; }
    .hero-actions { display: flex; gap: 12px; flex-wrap: wrap; }
    .hero-card {
      background: rgba(26, 28, 42, 0.78); border: 1px solid rgba(220, 222, 233, 0.18);
      border-radius: 16px; padding: 16px;
    }
    .hero-card img { width: 100%; border-radius: 10px; display: block; }

    section { padding: 72px 0; }
    .section-head { margin-bottom: 32px; }
    .section-head h2 { font-size: 32px; margin-bottom: 8px; }
    .section-head p { color: var(--muted); max-width: 640px; }

    .filter-bar { display: inline-flex; flex-wrap: wrap; gap: 6px; padding: 4px; background: #ECEEF6; border-radius: 10px; margin-bottom: 28px; }
    .filter-btn {
      border: none; background: transparent; padding: 8px 14px; border-radius: 7px;
      font-size: 13px; font-weight: 500; color: var(--muted); cursor: pointer;
    }
    .filter-btn.active { background: #fff; color: var(--ink); box-shadow: 0 1px 2px rgba(0,0,0,0.06); }

    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 20px; }
    .card {
      background: var(--surface); border: 1px solid var(--border); border-radius: 14px;
      overflow: hidden; display: flex; flex-direction: column; cursor: pointer; transition: border-color 150ms ease, transform 150ms ease;
    }
    .card:hover { border-color: var(--accent); transform: translateY(-2px); }
    .card-thumb { height: 210px; background: #fff; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: center; padding: 12px; }
    .card-thumb img { max-width: 100%; max-height: 100%; object-fit: contain; }
    .card-body { padding: 20px; display: flex; flex-direction: column; flex: 1; }
    .card-meta { font-size: 12px; color: var(--muted); margin-bottom: 8px; }
    .card-title { font-size: 19px; font-weight: 600; margin-bottom: 8px; }
    .card-summary { font-size: 14px; color: var(--muted); margin-bottom: 16px; flex: 1; }
    .card-link { font-size: 13px; font-weight: 500; color: var(--accent); }

    .about-grid { display: grid; grid-template-columns: 320px 1fr; gap: 48px; align-items: start; }
    .portrait { width: 100%; border-radius: 16px; border: 1px solid var(--border); object-fit: cover; }

    .contact-box {
      background: var(--surface); border: 1px solid var(--border); border-radius: 16px;
      padding: 36px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px;
    }

    dialog {
      margin: auto; border: 1px solid var(--border); border-radius: 16px; max-width: 880px; width: 92vw;
      max-height: 88vh; overflow: auto; padding: 28px; background: var(--surface); color: var(--ink);
    }
    dialog::backdrop { background: rgba(14, 17, 30, 0.72); }

    footer { border-top: 1px solid var(--border); padding: 28px 0; font-size: 13px; color: var(--muted); }
    @media (max-width: 820px) {
      .hero-grid, .about-grid { grid-template-columns: 1fr; }
      nav { display: none; }
    }
  </style>
</head>
<body>
  <header>
    <div class="container nav-inner">
      <a href="#home" class="brand">${PROFILE.name}</a>
      <nav>
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href="${PROFILE.originalResumeUrl}" target="_blank" rel="noopener" class="btn btn-primary">Resume</a>
    </div>
  </header>

  <section id="home" class="hero">
    <img class="hero-bg" src="https://static.wixstatic.com/media/a3cc1d_9015d139b2bd41509080e41594cfd480f000.jpg" alt="" />
    <div class="container hero-grid">
      <div>
        <div class="kicker mono">EXPECTED GRADUATION: ${PROFILE.expectedGraduation.toUpperCase()}</div>
        <h1>${PROFILE.name}</h1>
        <p>${PROFILE.heroSubtitle}</p>
        <div class="hero-actions">
          <a href="#projects" class="btn btn-primary">View Projects</a>
          <a href="${PROFILE.originalResumeUrl}" target="_blank" rel="noopener" class="btn btn-outline">Resume</a>
        </div>
      </div>
      <div class="hero-card">
        <img src="https://static.wixstatic.com/media/a3cc1d_229614b0346f4516926fc1ab5a086722~mv2.png" alt="Custom 4-layer RF amplifier PCB layout" />
      </div>
    </div>
  </section>

  <section id="projects">
    <div class="container">
      <div class="section-head">
        <h2>Projects</h2>
        <p>Hardware builds, embedded robotics, analog IC simulations, and power systems analysis.</p>
      </div>
      <div id="filters" class="filter-bar"></div>
      <div id="grid" class="projects-grid"></div>
    </div>
  </section>

  <section id="about" style="background:#FFFDFC; border-top:1px solid var(--border); border-bottom:1px solid var(--border);">
    <div class="container about-grid">
      <img class="portrait" src="https://static.wixstatic.com/media/a3cc1d_1b52f92fddab4daaa9660840ef4bedea~mv2.jpg" alt="${PROFILE.name}" />
      <div>
        <div class="mono" style="font-size:12px; color:var(--muted); margin-bottom:8px;">ABOUT · ${PROFILE.location.toUpperCase()}</div>
        <h2 style="font-size:32px; margin-bottom:16px;">Who am I?</h2>
        ${PROFILE.aboutParagraphs.map((p) => `<p style="margin-bottom:14px; color:#2C3047;">${p}</p>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section id="contact">
    <div class="container">
      <div class="contact-box">
        <div>
          <h2 style="font-size:28px; margin-bottom:6px;">Contact</h2>
          <p style="color:var(--muted);">${PROFILE.email} · ${PROFILE.linkedinLabel}</p>
        </div>
        <div style="display:flex; gap:12px; flex-wrap:wrap;">
          <a href="mailto:${PROFILE.email}" class="btn btn-primary">Email</a>
          <a href="${PROFILE.linkedin}" target="_blank" rel="noopener" class="btn btn-outline" style="color:var(--ink); border-color:var(--border);">LinkedIn</a>
          <a href="${PROFILE.originalResumeUrl}" target="_blank" rel="noopener" class="btn btn-outline" style="color:var(--ink); border-color:var(--border);">Resume</a>
        </div>
      </div>
    </div>
  </section>

  <footer>
    <div class="container" style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px;">
      <span>© ${new Date().getFullYear()} ${PROFILE.name}</span>
      <span>Electrical Engineering · ${PROFILE.university}</span>
    </div>
  </footer>

  <dialog id="modal"></dialog>

  <script>
    const PROJECTS = ${projectsJson};
    const categories = ['All', 'Power & Signals', 'Robotics & Embedded', 'Hardware & PCB', 'Analog & VLSI'];
    let activeCat = 'All';

    const filtersEl = document.getElementById('filters');
    const gridEl = document.getElementById('grid');
    const modalEl = document.getElementById('modal');

    function renderFilters() {
      filtersEl.innerHTML = categories.map(c =>
        '<button class="filter-btn ' + (activeCat === c ? 'active' : '') + '" data-cat="' + c + '">' + c + '</button>'
      ).join('');
      filtersEl.querySelectorAll('button').forEach(btn => {
        btn.onclick = () => { activeCat = btn.dataset.cat; renderFilters(); renderGrid(); };
      });
    }

    function renderGrid() {
      const list = activeCat === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === activeCat);
      gridEl.innerHTML = list.map(p => \`
        <article class="card" data-id="\${p.id}">
          <div class="card-thumb"><img src="\${p.images[0].src}" alt="\${p.title}" loading="lazy" /></div>
          <div class="card-body">
            <div class="card-meta mono">\${p.course} · \${p.date}</div>
            <h3 class="card-title">\${p.title}</h3>
            <p class="card-summary">\${p.summary}</p>
            <span class="card-link">View case study →</span>
          </div>
        </article>
      \`).join('');
      gridEl.querySelectorAll('.card').forEach(card => {
        card.onclick = () => openProject(card.dataset.id);
      });
    }

    function openProject(id) {
      const p = PROJECTS.find(x => x.id === id);
      if (!p) return;
      modalEl.innerHTML = \`
        <div style="display:flex; justify-content:space-between; align-items:start; gap:16px; margin-bottom:18px;">
          <div>
            <div class="mono" style="font-size:12px; color:var(--muted); margin-bottom:4px;">\${p.course} · \${p.date}</div>
            <h2 style="font-size:24px;">\${p.title}</h2>
          </div>
          <button id="closeModal" class="btn" style="border-color:var(--border);">Close</button>
        </div>
        \${p.paragraphs.map(t => '<p style="margin-bottom:12px;">' + t + '</p>').join('')}
        <div style="display:grid; gap:16px; margin-top:20px;">
          \${p.images.map(img => '<figure style="border:1px solid var(--border); border-radius:10px; padding:10px; background:#fff;"><img src="' + img.src + '" style="width:100%; max-height:420px; object-fit:contain;" /><figcaption style="font-size:12px; color:var(--muted); margin-top:8px;">' + img.caption + '</figcaption></figure>').join('')}
        </div>
        \${p.videoUrl ? '<div style="margin-top:20px;"><video src="' + p.videoUrl + '" controls style="width:100%; border-radius:10px;"></video></div>' : ''}
        \${p.reportUrl ? '<div style="margin-top:16px;"><a href="' + p.reportUrl + '" target="_blank" class="btn btn-primary">Download Full Report (PDF)</a></div>' : ''}
      \`;
      document.getElementById('closeModal').onclick = () => modalEl.close();
      modalEl.showModal();
    }

    modalEl.addEventListener('click', (e) => { if (e.target === modalEl) modalEl.close(); });
    renderFilters();
    renderGrid();
  </script>
</body>
</html>`;
}

export function generateExtractedJson(): string {
  return JSON.stringify(
    {
      sourceSite: 'https://vassilytchernov.wixsite.com/vassily-tchernov',
      extractedAt: new Date().toISOString(),
      palette: {
        canvas: '#F8F8FC',
        surface: '#FFFDFC',
        ink: '#1A1C2A',
        muted: '#6970A1',
        border: '#DCDEE9',
        accent: '#1044FA',
        heroDark: '#0E111E',
      },
      profile: PROFILE,
      projects: PROJECTS,
    },
    null,
    2
  );
}
