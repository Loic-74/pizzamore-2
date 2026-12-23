// Décor de Noël : neige et tas de neige sur toutes les pages + traîneau sur l'accueil.
// Disparaît tout seul le 1er janvier 2027 à minuit.
// Aperçu "après le 1er janvier" : ajouter ?apercu à la fin de l'adresse.
(function () {
  const apercu = new URLSearchParams(location.search).has('apercu');
  if (apercu || new Date() >= new Date('2027-01-01T00:00:00+01:00')) return;

  // Respecte les visiteurs qui ont désactivé les animations
  const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Neige ── */
  if (!calme) {
    const toile = document.createElement('canvas');
    toile.setAttribute('aria-hidden', 'true');
    toile.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;z-index:99;pointer-events:none';
    document.body.appendChild(toile);
    const ctx = toile.getContext('2d');
    let L, H, flocons = [], avant = 0;

    const flocon = (y) => ({
      x: Math.random() * L, y: y, r: 1 + Math.random() * 2.4,
      v: 25 + Math.random() * 45, d: Math.random() * 6.28, o: 0.35 + Math.random() * 0.5
    });
    const taille = () => {
      const e = Math.min(window.devicePixelRatio || 1, 2);
      L = window.innerWidth; H = window.innerHeight;
      toile.width = L * e; toile.height = H * e;
      ctx.setTransform(e, 0, 0, e, 0, 0);
      const n = L < 700 ? 45 : 110;
      while (flocons.length < n) flocons.push(flocon(Math.random() * H));
      flocons.length = n;
    };
    const tomber = (t) => {
      const s = Math.min((t - avant) / 1000, 0.05);
      avant = t;
      ctx.clearRect(0, 0, L, H);
      ctx.fillStyle = '#fff';
      flocons.forEach((f, i) => {
        f.y += f.v * s;
        f.x += Math.sin(t / 1500 + f.d) * 14 * s;
        if (f.y > H + 5) flocons[i] = f = flocon(-5);
        ctx.globalAlpha = f.o;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        ctx.fill();
      });
      requestAnimationFrame(tomber);
    };
    taille();
    window.addEventListener('resize', taille);
    requestAnimationFrame(tomber);
  }

  /* ── Tas de neige dans les coins du bas ── */
  const tas = (cote) => {
    const div = document.createElement('div');
    div.className = 'fetes-tas';
    div.setAttribute('aria-hidden', 'true');
    div.style.cssText = 'position:fixed;bottom:0;' + cote + ':0;width:clamp(105px,19vw,270px);z-index:98;pointer-events:none;line-height:0' +
      (cote === 'right' ? ';transform:scaleX(-1)' : '');
    div.innerHTML = `
    <svg viewBox="0 0 270 110" style="display:block;width:100%;height:auto;filter:drop-shadow(0 -2px 8px rgba(0,0,0,0.35))">
      <path d="M0 12 C40 14 62 44 98 56 C140 68 160 66 190 84 C214 98 240 106 270 110 H0 Z" fill="#f7fbff"/>
      <path d="M0 50 C34 50 56 72 96 80 C140 88 180 92 226 110 H0 Z" fill="#dce9f5"/>
      <path d="M0 80 C40 78 70 96 130 110 H0 Z" fill="#c9dbec"/>
      <g fill="#fff"><circle cx="26" cy="64" r="1.8"/><circle cx="64" cy="82" r="1.5"/><circle cx="112" cy="92" r="1.8"/><circle cx="160" cy="98" r="1.4"/></g>
    </svg>`;
    document.body.appendChild(div);
  };
  tas('left');
  tas('right');

  /* ── Traîneau (accueil seulement) ── */
  const hero = document.querySelector('.hero');
  if (!hero || !document.getElementById('locations')) return;

  const renne = (x) => `
    <g transform="translate(${x} 0)">
      <g stroke="#8a5a33" stroke-width="4.5" stroke-linecap="round" fill="none">
        <path d="M14 64 L4 76 L-4 74"/><path d="M19 66 L14 80 L6 82"/>
        <path d="M46 64 L58 72 L66 66"/><path d="M42 66 L52 79 L61 77"/>
      </g>
      <ellipse cx="30" cy="56" rx="22" ry="11.5" fill="#a06a3c"/>
      <path d="M40 54 L54 30 L64 37 L51 62 Z" fill="#a06a3c"/>
      <ellipse cx="64" cy="33" rx="11" ry="6.5" transform="rotate(14 64 33)" fill="#a06a3c"/>
      <path d="M55 29 L46 25 L53 34 Z" fill="#8a5a33"/>
      <circle cx="75" cy="36" r="3.4" fill="#e23b2e"/>
      <circle cx="64" cy="31" r="1.5" fill="#1c1008"/>
      <g stroke="#e3c590" stroke-width="2.4" stroke-linecap="round" fill="none">
        <path d="M58 28 Q56 16 46 10"/><path d="M55 18 L60 9"/><path d="M61 28 Q63 17 72 11"/><path d="M64 18 L61 10"/>
      </g>
      <path d="M8 52 L0 46 L6 58 Z" fill="#f5ede0"/>
      <path d="M45 46 L56 54" stroke="#c0392b" stroke-width="4"/>
      <circle cx="52" cy="54" r="2.6" fill="#f0c96a"/>
    </g>`;

  const ciel = document.createElement('div');
  ciel.setAttribute('role', 'img');
  ciel.setAttribute('aria-label', 'Belles fêtes à tous !');
  ciel.className = 'fetes-ciel';
  ciel.innerHTML = `
  <svg class="fetes-traineau" viewBox="0 0 580 112" aria-hidden="true">
    <path d="M206 58 H232" stroke="#f0c96a" stroke-width="2"/>
    <path d="M2 36 Q55 26 104 36 T206 36 V76 Q155 86 104 76 T2 76 L16 56 Z" fill="#c0392b" stroke="#f0c96a" stroke-width="2"/>
    <text x="112" y="64" text-anchor="middle" font-family="'Playfair Display',serif" font-style="italic" font-weight="700" font-size="25" fill="#fff">Belles fêtes !</text>
    <path d="M326 66 Q370 72 402 56 M402 56 Q450 62 496 54" stroke="#f0c96a" stroke-width="1.8" fill="none"/>
    <path d="M236 52 Q226 22 252 18 Q276 16 278 54 Z" fill="#7a4a24"/>
    <path d="M243 24 Q252 30 263 21" stroke="#f0c96a" stroke-width="2.5" fill="none"/>
    <path d="M272 64 Q270 34 291 34 Q311 36 310 64 Z" fill="#d63a2c"/>
    <path d="M296 45 L320 52" stroke="#d63a2c" stroke-width="9" stroke-linecap="round"/>
    <circle cx="322" cy="53" r="5" fill="#f5ede0"/>
    <circle cx="294" cy="25" r="10" fill="#f3c9a5"/>
    <path d="M284 26 Q287 45 299 43 Q308 39 304 27 Q297 32 284 26 Z" fill="#fff"/>
    <circle cx="299" cy="23" r="1.4" fill="#1c1008"/><circle cx="304" cy="27" r="2.2" fill="#e59a7c"/>
    <path d="M284 19 Q284 3 296 4 Q303 6 304 18 Z" fill="#d63a2c"/>
    <path d="M294 4 Q280 0 274 12" stroke="#d63a2c" stroke-width="6" fill="none" stroke-linecap="round"/>
    <circle cx="273" cy="14" r="4" fill="#fff"/>
    <path d="M283 19 L305 18" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M228 38 Q238 40 240 54 L318 58 Q328 56 330 44 Q340 84 308 88 L254 88 Q232 86 228 38 Z" fill="#a8261a" stroke="#f0c96a" stroke-width="2.5"/>
    <path d="M254 88 V98 M304 88 V98 M236 99 H326 Q344 98 342 84" stroke="#f0c96a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    ${renne(372)}${renne(474)}
  </svg>`;
  const style = document.createElement('style');
  style.textContent = `
    .fetes-ciel { position:absolute; inset:0; overflow:hidden; z-index:-1; pointer-events:none; }
    .fetes-traineau { position:absolute; top:1.2rem; left:0; width:clamp(400px, 46vw, 600px); height:auto;
      filter:drop-shadow(0 4px 10px rgba(0,0,0,0.6)); animation:fetesVol 20s linear -4s infinite; }
    @keyframes fetesVol {
      0%   { transform:translate(-100%, 14px) rotate(-1.5deg); }
      25%  { transform:translate(calc(-75% + 25vw), 0) rotate(1.5deg); }
      50%  { transform:translate(calc(-50% + 50vw), 14px) rotate(-1.5deg); }
      75%  { transform:translate(calc(-25% + 75vw), 0) rotate(1.5deg); }
      100% { transform:translate(100vw, 14px) rotate(-1.5deg); }
    }
    @media (prefers-reduced-motion: reduce) {
      .fetes-traineau { animation:none; width:min(92vw, 560px); left:50%; transform:translateX(-50%); }
    }`;
  document.head.appendChild(style);
  hero.style.isolation = 'isolate';
  hero.appendChild(ciel);
})();
