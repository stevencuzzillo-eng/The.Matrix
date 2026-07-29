const cfg = window.SITE_CONFIG;
const $ = id => document.getElementById(id);
const screens = [...document.querySelectorAll('.screen')];
const ring = $('phone-ring');
const music = $('background-music');
const params = new URLSearchParams(location.search);
const guestName = (params.get('name') || cfg.defaultGuestName || 'GUEST').trim().toUpperCase();

document.querySelectorAll('[data-guest-name]').forEach(node => { node.textContent = guestName; });

function showScreen(id, blip = false) {
  screens.forEach(screen => screen.classList.remove('screen--active'));
  const target = $(id);
  if (!target) return;
  target.classList.add('screen--active');
  if (blip) {
    target.classList.remove('glitch-blip');
    void target.offsetWidth;
    target.classList.add('glitch-blip');
  }
}

const wait = ms => new Promise(resolve => setTimeout(resolve, ms));

async function cinematicGlitch(duration = 1050) {
  document.body.classList.remove('glitching');
  void document.body.offsetWidth;
  document.body.classList.add('glitching');
  await wait(duration);
  document.body.classList.remove('glitching');
}

async function matrixTransport(duration = 1450) {
  document.body.classList.add('transporting', 'rain-strong');
  await wait(duration);
  document.body.classList.remove('transporting');
}
async function typeInto(element, text, speed = 45) {
  element.textContent = '';
  for (const character of text) {
    element.textContent += character;
    await wait(speed);
  }
}

async function playRing() {
  if (!ring) return;
  try {
    ring.loop = true;
    ring.volume = cfg.ringtoneVolume;
    ring.currentTime = 0;
    await ring.play();
  } catch (error) {
    console.warn('Ringtone could not start. Check assets/audio/phone-ring.mp3', error);
  }
}
function stopRing() { if (ring) { ring.pause(); ring.currentTime = 0; } }
function startMusic() { if (music) { music.volume = cfg.musicVolume; music.play().catch(() => {}); } }
function setMusicVolume(volume) { if (music) music.volume = Math.max(0, Math.min(1, volume)); }

async function boot() {
  await typeInto($('boot-line-1'), `WAKE UP, ${guestName}...`, 72);
  await wait(650);
  await typeInto($('boot-line-2'), 'THE MATRIX HAS YOU...', 70);
  await wait(700);
  await typeInto($('boot-line-3'), 'FOLLOW THE WHITE RABBIT...', 70);
  await wait(550);
  $('connect-call').hidden = false;
}

boot();

$('connect-call').addEventListener('click', async () => {
  await cinematicGlitch(900);
  showScreen('first-call');
  await playRing();
}, { once: true });

$('answer-first').addEventListener('click', () => {
  stopRing();
  startMusic();
  showScreen('opening-choice', true);
});

$('opening-red').addEventListener('click', async () => {
  await cinematicGlitch(850);
  showScreen('transport');
  document.body.classList.add('rain-strong');
  const box = $('transport-copy');
  box.innerHTML = '';
  for (const [text, pause] of [['SIGNAL ACQUIRED...', 280], ['DISCONNECTING FROM SIMULATION...', 380], ['ENTERING THE MATRIX...', 500]]) {
    const p = document.createElement('p');
    box.appendChild(p);
    await typeInto(p, text, 24);
    await wait(pause);
  }
  await matrixTransport(1350);
  screens.forEach(screen => screen.classList.remove('screen--active'));
  $('invitation').classList.add('is-visible');
  window.scrollTo({ top: 0, behavior: 'auto' });
  document.body.classList.remove('rain-strong');
});

$('opening-blue').addEventListener('click', () => showScreen('blue-opening-result', true));
$('return-to-choice').addEventListener('click', () => showScreen('opening-choice', true));
$('summon-operator').addEventListener('click', async () => { showScreen('second-call', true); await playRing(); });
$('answer-second').addEventListener('click', () => { stopRing(); setMusicVolume(.25); showScreen('final-choice', true); });
$('final-red').addEventListener('click', enterMatrix);
$('final-blue').addEventListener('click', remainAsleep);
$('reconsider').addEventListener('click', async () => { showScreen('second-call', true); await playRing(); });
$('rsvp-link').href = cfg.rsvpUrl;

async function enterMatrix() {
  await cinematicGlitch(950);
  showScreen('verification');
  document.body.classList.add('rain-strong');
  setMusicVolume(.65);
  const box = $('verification-copy');
  box.innerHTML = '';
  for (const [text, pause] of [['CONNECTING...', 420], ['JACKING INTO THE MATRIX...', 520], ['VERIFYING IDENTITY...', 620], [`IDENTITY VERIFIED: ${guestName}`, 520], ['PRESENCE CONFIRMED', 540]]) {
    const p = document.createElement('p');
    box.appendChild(p);
    await typeInto(p, text, 26);
    await wait(pause);
  }
  await matrixTransport(1500);

  // Do not cut straight to the still image. Build the final construct first:
  // code rushes past, perspective rows fly in, and the environment boots around the guest.
  showScreen('construct-load');
  document.body.classList.add('rain-strong', 'constructing');
  const constructLines = [
    ['LOADING CONSTRUCT...', 20, 260],
    ['RENDERING ENVIRONMENT...', 18, 320],
    ['WELCOME, ' + guestName + '.', 30, 620]
  ];
  for (let i = 0; i < constructLines.length; i += 1) {
    const [text, speed, pause] = constructLines[i];
    await typeInto($(`construct-line-${i + 1}`), text, speed);
    await wait(pause);
  }
  await wait(1350);
  await cinematicGlitch(650);
  showScreen('red-outcome');
  $('red-outcome').classList.add('outcome--materialized');
  document.body.classList.remove('rain-strong', 'constructing');
}
function remainAsleep() { stopRing(); setMusicVolume(0); showScreen('blue-outcome', true); }

$('event-date').textContent = cfg.displayDate;
$('event-time').textContent = cfg.displayTime;
$('event-address').textContent = cfg.address;
$('dress-code').textContent = cfg.dressCode;
function updateCountdown() {
  const diff = new Date(cfg.eventDate) - new Date();
  if (diff <= 0) { $('countdown').textContent = 'THE MATRIX IS OPEN'; return; }
  const d = Math.floor(diff / 864e5), h = Math.floor(diff / 36e5) % 24, m = Math.floor(diff / 6e4) % 60, s = Math.floor(diff / 1e3) % 60;
  $('countdown').textContent = `${d} DAYS : ${String(h).padStart(2,'0')} HOURS : ${String(m).padStart(2,'0')} MIN : ${String(s).padStart(2,'0')} SEC`;
}
updateCountdown(); setInterval(updateCountdown, 1000);

const canvas = $('matrix-rain');
const ctx = canvas.getContext('2d', { alpha: true });
let rainWidth = 0;
let rainHeight = 0;
let rainColumns = [];
let lastRainFrame = 0;

const rainGlyphs = 'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function makeRainColumn(x, fontSize) {
  return {
    x,
    y: -Math.random() * rainHeight * 1.4,
    speed: 0.65 + Math.random() * 0.85,
    trail: 9 + Math.floor(Math.random() * 18),
    fontSize,
    flicker: Math.random() * 100,
    resetGap: 0.975 + Math.random() * 0.02
  };
}

function sizeRain() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  rainWidth = window.innerWidth;
  rainHeight = window.innerHeight;
  canvas.width = Math.floor(rainWidth * ratio);
  canvas.height = Math.floor(rainHeight * ratio);
  canvas.style.width = `${rainWidth}px`;
  canvas.style.height = `${rainHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const fontSize = rainWidth < 700 ? 15 : 17;
  const spacing = rainWidth < 700 ? 17 : 20;
  const count = Math.ceil(rainWidth / spacing) + 1;
  rainColumns = Array.from({ length: count }, (_, index) =>
    makeRainColumn(index * spacing + (Math.random() * 5 - 2.5), fontSize)
  );
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, rainWidth, rainHeight);
}

function randomGlyph() {
  return rainGlyphs[Math.floor(Math.random() * rainGlyphs.length)];
}

function drawRain(time = 0) {
  const transporting = document.body.classList.contains('transporting');
  const strong = document.body.classList.contains('rain-strong');
  const frameInterval = transporting ? 22 : 34;

  if (time - lastRainFrame >= frameInterval) {
    lastRainFrame = time;

    // A translucent veil preserves long, liquid trails instead of erasing each frame.
    ctx.shadowBlur = 0;
    ctx.fillStyle = transporting ? 'rgba(0,0,0,.075)' : 'rgba(0,0,0,.105)';
    ctx.fillRect(0, 0, rainWidth, rainHeight);

    rainColumns.forEach(column => {
      const step = column.fontSize;
      const headY = column.y;
      const visibleTrail = transporting ? column.trail + 10 : column.trail;

      for (let j = visibleTrail; j >= 0; j -= 1) {
        const y = headY - j * step;
        if (y < -step || y > rainHeight + step) continue;

        const fade = 1 - j / Math.max(visibleTrail, 1);
        const flicker = ((column.flicker + j + Math.floor(time / 90)) % 13) === 0;
        const isHead = j === 0;

        ctx.font = `${column.fontSize}px "IBM Plex Mono", monospace`;
        ctx.textBaseline = 'top';

        if (isHead) {
          ctx.fillStyle = transporting ? '#f2fff3' : '#d6ffda';
          ctx.shadowColor = '#6dff7c';
          ctx.shadowBlur = transporting ? 15 : 9;
        } else {
          const alpha = Math.max(0.05, fade * (transporting ? 0.96 : strong ? 0.84 : 0.72));
          ctx.fillStyle = flicker
            ? `rgba(151,255,165,${Math.min(1, alpha + .18)})`
            : `rgba(37,238,70,${alpha})`;
          ctx.shadowColor = '#22ff4f';
          ctx.shadowBlur = transporting ? 8 : 3;
        }

        ctx.fillText(randomGlyph(), column.x, y);
      }

      const speedMultiplier = transporting ? 6.2 : strong ? 1.7 : 1;
      column.y += column.speed * step * speedMultiplier;
      column.flicker += 0.2;

      if (column.y - visibleTrail * step > rainHeight && Math.random() > column.resetGap) {
        column.y = -Math.random() * rainHeight * 0.75 - step;
        column.speed = 0.65 + Math.random() * 0.85;
        column.trail = 9 + Math.floor(Math.random() * 18);
      }
    });
  }

  requestAnimationFrame(drawRain);
}

addEventListener('resize', sizeRain);
sizeRain();
requestAnimationFrame(drawRain);
