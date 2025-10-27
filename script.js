/* =========================
   Data (characters & weapons)
   ========================= */
const characters = {
  nathan: { title: 'Nathan Graves', desc: 'Protagonista principal. Investigador del Proyecto Omega, luchando contra su propia transformación en el corazón del experimento. Ubicación inicial: Nivel -5 del Complejo Subterráneo Omega-9.' },
  jonas:  { title: 'Jonas Reed', desc: 'Ingeniero de sistemas, viejo amigo de Nathan, cínico y mentalmente quebrado por lo que vio; guarda secretos sobre las criaturas. Reacciona a la señal del Núcleo y es absorbido por él.' },
  iris:   { title: 'Iris Valen', desc: 'Médica de campo, excompañera de Nathan en el Proyecto Lazarus; aún mantiene esperanza de revertir los experimentos. Intenta ayudar a Jonas pero es testigo del horror final.' },
  elias:  { title: 'Elías Ward', desc: 'Soldado asignado como seguridad del laboratorio, leal a Nathan, pero con miedo creciente a lo que el grupo desató. Dispara contra la masa pero se da cuenta de la futilidad.' },
  evelyn: { title: 'Dra. Évelyn Marek', desc: 'Científica principal del Proyecto Lazarus, fusionada con el núcleo del complejo. Revela que Nathan es la conciencia del experimento y da la bienvenida a "casa".' }
};

const weapons = {
  'fauce-omega':     { title: 'Fauce Omega', desc: 'Arma Biológica Experimental — “Fauce Omega”. Tipo: Pistola orgánico-mecánica de corto alcance. Recarga con biomasa. Efectos: mutación progresiva.' },
  'nodulo-infernal': { title: 'Nódulo Infernal', desc: 'Lanzador de energía orgánica pulsante. Proyectiles que explotan generando calor y alteraciones genéticas.' },
  'symbioblade':     { title: 'SymbioBlade', desc: 'Espada viva hecha de tejido muscular y metal orgánico que segrega ácido.' },
  'plaguespore':     { title: 'Plague Spore Grenade', desc: 'Granada que libera nubes de esporas corrosivas.' },
  'rifle-sonico':    { title: 'Rifle Sónico', desc: 'Arma que utiliza vibraciones para desorientar enemigos en combate cercano.' },
  'lanzador-plasma': { title: 'Lanzador de Plasma Térmico', desc: 'Arma tecnológica con sensores de calor.' }
};

/* =========================
   Character images (SVG data URIs)
   ========================= */
const characterSvgs = {
  nathan: (function(){
    const svg = `
<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'>
  <defs>
    <linearGradient id='gN' x1='0' x2='1'><stop offset='0' stop-color='#5B84F2'/><stop offset='1' stop-color='#A7D8FF'/></linearGradient>
  </defs>
  <rect rx='20' width='160' height='160' fill='url(%23gN)'/>
  <text x='50%' y='56%' dominant-baseline='middle' text-anchor='middle' font-family='Montserrat, sans-serif' font-size='64' font-weight='700' fill='%23030B0B'>N</text>
</svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  })(),
  jonas: (function(){
    const svg = `
<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'>
  <defs>
    <linearGradient id='gJ' x1='0' x2='1'><stop offset='0' stop-color='#FFB86B'/><stop offset='1' stop-color='#FF7A7A'/></linearGradient>
  </defs>
  <rect rx='20' width='160' height='160' fill='url(%23gJ)'/>
  <text x='50%' y='56%' dominant-baseline='middle' text-anchor='middle' font-family='Montserrat, sans-serif' font-size='64' font-weight='700' fill='%23030B0B'>J</text>
</svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  })(),
  iris: (function(){
    const svg = `
<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'>
  <defs>
    <linearGradient id='gI' x1='0' x2='1'><stop offset='0' stop-color='#8BF0C2'/><stop offset='1' stop-color='#3AC5A6'/></linearGradient>
  </defs>
  <rect rx='20' width='160' height='160' fill='url(%23gI)'/>
  <text x='50%' y='56%' dominant-baseline='middle' text-anchor='middle' font-family='Montserrat, sans-serif' font-size='64' font-weight='700' fill='%23030B0B'>I</text>
</svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  })(),
  elias: (function(){
    const svg = `
<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'>
  <defs>
    <linearGradient id='gE' x1='0' x2='1'><stop offset='0' stop-color='#D6C9FF'/><stop offset='1' stop-color='#A694FF'/></linearGradient>
  </defs>
  <rect rx='20' width='160' height='160' fill='url(%23gE)'/>
  <text x='50%' y='56%' dominant-baseline='middle' text-anchor='middle' font-family='Montserrat, sans-serif' font-size='64' font-weight='700' fill='%23030B0B'>E</text>
</svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  })(),
  evelyn: (function(){
    const svg = `
<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'>
  <defs>
    <linearGradient id='gV' x1='0' x2='1'><stop offset='0' stop-color='#FF9AD6'/><stop offset='1' stop-color='#FF6EB4'/></linearGradient>
  </defs>
  <rect rx='20' width='160' height='160' fill='url(%23gV)'/>
  <text x='50%' y='56%' dominant-baseline='middle' text-anchor='middle' font-family='Montserrat, sans-serif' font-size='48' font-weight='700' fill='%23030B0B'>É</text>
</svg>`;
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  })()
};

const defaultCharSvg = (function(){
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 160 160'><rect rx='20' width='160' height='160' fill='%23E0E0E0'/><text x='50%' y='56%' dominant-baseline='middle' text-anchor='middle' font-family='Montserrat, sans-serif' font-size='64' font-weight='700' fill='%23030B0B'>?</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
})();

function renderCharacterThumbs() {
  document.querySelectorAll('.card[data-char]').forEach(card => {
    const id = card.dataset.char;
    const img = card.querySelector('.card-thumb');
    if (img) {
      // intentar cargar imagen local primero (png), si falla usar data URI
      img.src = `img/characters/${id}.png`;
      img.onerror = () => { img.onerror = null; img.src = characterSvgs[id] || defaultCharSvg; };
    }
  });
}

/* =========================
   Tabs
   ========================= */
document.querySelectorAll('.tabs-nav .tab-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const target = btn.dataset.target;
    // toggle active button
    document.querySelectorAll('.tabs-nav .tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // show panels
    document.querySelectorAll('.tab-panel').forEach(panel => {
      if (panel.id === target) {
        panel.classList.add('active');
        panel.setAttribute('aria-hidden','false');
      } else {
        panel.classList.remove('active');
        panel.setAttribute('aria-hidden','true');
      }
    });

    // smooth scroll to content
    document.getElementById('home').scrollIntoView({behavior:'smooth'});
  });
});

/* =========================
   Modal helpers
   ========================= */
function openModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'flex';
  el.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.display = 'none';
  el.setAttribute('aria-hidden','true');
  document.body.style.overflow = 'auto';
}
window.addEventListener('click', (ev) => {
  // click outside to close
  if (ev.target.classList.contains('modal')) {
    closeModal(ev.target.id);
  }
});

/* Character / Weapon modals */
function openCharacterModal(id) {
  const char = characters[id];
  if (!char) return;
  const container = document.getElementById('characterDetails');
  container.innerHTML = ` <img class="modal-char-img" alt="${char.title}" width="200" height="200" style="display:block;margin:0 auto 12px;border-radius:12px;object-fit:cover"> <h3 id="characterTitle">${char.title}</h3><p>${char.desc}</p>`;
  openModal('characterModal');
  // set modal image: intenta cargar local (png) y si no existe usa data URI
  const modImg = container.querySelector('.modal-char-img');
  if (modImg) {
    modImg.src = `img/characters/${id}.png`;
    modImg.onerror = () => { modImg.onerror = null; modImg.src = characterSvgs[id] || defaultCharSvg; };
  }
}

function openWeaponModal(id) {
  const wep = weapons[id];
  if (!wep) return;
  const container = document.getElementById('weaponDetails');
  container.innerHTML = `<h3 id="weaponTitle">${wep.title}</h3><p>${wep.desc}</p>`;
  openModal('weaponModal');
}

/* =========================
   Speech synthesis for company
   ========================= */
function speakAboutCompany() {
  if (!('speechSynthesis' in window)) {
    alert('Tu navegador no soporta síntesis de voz.');
    return;
  }
  const t = `Titanium Pulse Games es una empresa dedicada al desarrollo de videojuegos innovadores con un enfoque en experiencias inmersivas y de alta calidad. Con un equipo multidisciplinario y el uso de tecnologías avanzadas, la compañía busca redefinir el género de terror RPG con The Last Experiment, combinando narrativa profunda, gráficos de última generación e inteligencia artificial adaptativa. Nace en 2025 como estudio independiente formado por desarrolladores con experiencia en arte 3D, narrativa interactiva y programación.`;
  const u = new SpeechSynthesisUtterance(t);
  u.lang = 'es-ES';
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

/* =========================
   Zoom controls
   ========================= */
let currentFontSize = 16;
function zoomIn() {
  currentFontSize = Math.min(22, currentFontSize + 2);
  document.documentElement.style.fontSize = currentFontSize + 'px';
}
function zoomOut() {
  currentFontSize = Math.max(12, currentFontSize - 2);
  document.documentElement.style.fontSize = currentFontSize + 'px';
}

/* =========================
   Contrast toggle
   ========================= */
let contrastMode = false;
function toggleContrast() {
  contrastMode = !contrastMode;
  document.body.classList.toggle('high-contrast', contrastMode);
  const btn = document.getElementById('contrastBtn');
  if (btn) btn.textContent = contrastMode ? 'NC' : 'HC';
}

/* =========================
   Auth handlers (placeholder)
   ========================= */
function handleLogin(e) {
  e.preventDefault();
  alert('¡Sesión iniciada exitosamente! (demo)');
  closeModal('loginModal');
}
function handleRegister(e) {
  e.preventDefault();
  alert('¡Registro completado! (demo)');
  closeModal('registerModal');
}

/* =========================
   Suggestion form handling
   ========================= */
const suggestionForm = document.getElementById('suggestionForm');
if (suggestionForm) {
  suggestionForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('sname').value.trim();
    const email = document.getElementById('semail').value.trim();
    const message = document.getElementById('smessage').value.trim();
    const cat = document.getElementById('scat').value;
    if (!name || !email || !message || !cat) {
      alert('Por favor completa todos los campos.');
      return;
    }
    // demo: guardar en localStorage como historial (puedes integrar con backend luego)
    const list = JSON.parse(localStorage.getItem('tpg_suggestions') || '[]');
    list.push({ name, email, message, cat, date: new Date().toISOString() });
    localStorage.setItem('tpg_suggestions', JSON.stringify(list));
    alert('¡Gracias por tu sugerencia! La hemos guardado localmente (demo).');
    suggestionForm.reset();
  });
}

/* =========================
   Keyboard accessibility (open card via Enter)
   ========================= */
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape') {
    // close any modal
    document.querySelectorAll('.modal').forEach(m => m.style.display = 'none');
    document.body.style.overflow = 'auto';
  }
});
document.querySelectorAll('.clickable-cards .card[role="button"]').forEach(card => {
  card.addEventListener('keydown', (ev) => {
    if (ev.key === 'Enter' || ev.key === ' ') card.click();
  });
});

/* =========================
   Init: ensure font-size baseline
   ========================= */
document.documentElement.style.fontSize = currentFontSize + 'px';

// initialize thumbs after DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function(){ renderCharacterThumbs(); convertPortfolioSvgsToPngs(); });
} else {
  renderCharacterThumbs();
  convertPortfolioSvgsToPngs();
}

/* =========================
   Convert portfolio SVGs to PNG data-URLs (client-side)
   - Attempts to fetch the SVG source, render it into a canvas and replace the <img> src with a PNG data URL.
   - This does not write files to disk but ensures PNG equivalents display even if .png files are not present.
   ========================= */
function svgTextToPngDataUrl(svgText, width, height) {
  return new Promise((resolve, reject) => {
    try {
      const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      const URLObj = window.URL || window.webkitURL;
      const url = URLObj.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        try {
          const canvas = document.createElement('canvas');
          canvas.width = width || img.width || 600;
          canvas.height = height || img.height || 400;
          const ctx = canvas.getContext('2d');
          // clear and draw
          ctx.clearRect(0,0,canvas.width,canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          URLObj.revokeObjectURL(url);
          const png = canvas.toDataURL('image/png');
          resolve(png);
        } catch (err) {
          URLObj.revokeObjectURL(url);
          reject(err);
        }
      };
      img.onerror = (e) => { URLObj.revokeObjectURL(url); reject(e); };
      img.src = url;
    } catch (err) {
      reject(err);
    }
  });
}

function convertPortfolioSvgsToPngs() {
  document.querySelectorAll('.portfolio-grid img').forEach(img => {
    const src = img.getAttribute('src');
    if (!src) return;
    // if the src already points to a .png or is a data URL, skip
    if (/\.png($|\?)/i.test(src) || src.startsWith('data:')) return;
    // if svg, try fetch and convert
    if (/\.svg($|\?)/i.test(src)) {
      fetch(src).then(resp => {
        if (!resp.ok) throw new Error('fetch failed');
        return resp.text();
      }).then(svgText => {
        // try to read viewBox for sizing
        let width = 800, height = 500;
        const vb = svgText.match(/viewBox=["']([\d\.\s\-]+)["']/);
        if (vb && vb[1]) {
          const parts = vb[1].trim().split(/\s+/);
          if (parts.length === 4) {
            width = parseInt(parts[2]) || width;
            height = parseInt(parts[3]) || height;
          }
        }
        // ensure xmlns present
        if (!/xmlns=/.test(svgText)) svgText = svgText.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
        return svgTextToPngDataUrl(svgText, width, height);
      }).then(pngDataUrl => {
        img.src = pngDataUrl;
      }).catch(() => {
        // leave original svg if conversion fails
      });
    } else {
      // not svg: try to request same name with .png extension first
      const pngCandidate = src.replace(/(\.[^.?#]+)?(\?|#|$)/, '.png$2');
      // attempt to preload candidate
      const testImg = new Image();
      testImg.onload = () => { img.src = pngCandidate; };
      testImg.onerror = () => { /* keep original src */ };
      testImg.src = pngCandidate;
    }
  });
}

// Portfolio viewer logic
const portfolioImages = Array.from(document.querySelectorAll('.portfolio-grid img'));
let pvIndex = 0;
function openPortfolioViewer(index){
  pvIndex = index || 0;
  const viewer = document.getElementById('portfolioViewer');
  const pvImage = document.getElementById('pvImage');
  const pvCaption = document.getElementById('pvCaption');
  const img = portfolioImages[pvIndex];
  if (!img) return;
  pvImage.src = img.src;
  pvCaption.textContent = img.alt || '';
  openModal('portfolioViewer');
}
function pvNext(){ pvIndex = (pvIndex + 1) % portfolioImages.length; openPortfolioViewer(pvIndex); }
function pvPrev(){ pvIndex = (pvIndex - 1 + portfolioImages.length) % portfolioImages.length; openPortfolioViewer(pvIndex); }

// attach events after DOM ready
function attachPortfolioListeners(){
  const imgs = document.querySelectorAll('.portfolio-grid img');
  imgs.forEach((im, i) => {
    im.style.cursor = 'zoom-in';
    im.addEventListener('click', () => openPortfolioViewer(i));
  });
  const nextBtn = document.getElementById('pvNext');
  const prevBtn = document.getElementById('pvPrev');
  if (nextBtn) nextBtn.addEventListener('click', pvNext);
  if (prevBtn) prevBtn.addEventListener('click', pvPrev);
}

// Trailer modal: abrir video en modal grande
function openTrailerModal(){
  const viewerId = 'portfolioViewer';
  const viewer = document.getElementById(viewerId);
  const pvImage = document.getElementById('pvImage');
  const pvCaption = document.getElementById('pvCaption');
  if (!viewer) return;

  // Reuse viewer modal but replace content with video element
  pvImage.style.display = 'none';
  pvCaption.style.display = 'none';

  // create video element
  let existingVideo = document.getElementById('pvVideo');
  if (!existingVideo){
    existingVideo = document.createElement('video');
    existingVideo.id = 'pvVideo';
    existingVideo.controls = true;
    existingVideo.style.maxWidth = '100%';
    existingVideo.style.height = 'auto';
    existingVideo.style.borderRadius = '8px';
    const source = document.createElement('source');
    source.src = 'imagenes/trailer.mp4';
    source.type = 'video/mp4';
    existingVideo.appendChild(source);
    const body = document.getElementById('portfolioBody');
    body.insertBefore(existingVideo, pvImage);
  }
  existingVideo.style.display = 'block';
  existingVideo.play().catch(()=>{});
  openModal(viewerId);
}

// close portfolio viewer: restore state
const originalClose = closeModal;
function closeModal(id){
  // pause trailer if open
  const vid = document.getElementById('pvVideo');
  if (vid){ try{ vid.pause(); vid.currentTime = 0; vid.remove(); }catch(e){} }
  // restore image display
  const pvImage = document.getElementById('pvImage');
  const pvCaption = document.getElementById('pvCaption');
  if (pvImage) pvImage.style.display = 'block';
  if (pvCaption) { pvCaption.style.display = 'block'; pvCaption.textContent = ''; }
  originalClose(id);
}

// attach after DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function(){ attachPortfolioListeners(); });
} else {
  attachPortfolioListeners();
}
