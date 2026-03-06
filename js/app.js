/**
 * RehabTrack — Pain Management App
 * Application Logic v1.0
 */

// ============ NAVIGATION ============
function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + id).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navItem = document.querySelector(`.nav-item[data-screen="${id}"]`);
  if (navItem) navItem.classList.add('active');
  window.scrollTo(0, 0);
}

// ============ PAIN SCALE ============
function selectPain(el) {
  document.querySelectorAll('.pain-btn').forEach(b => b.classList.remove('selected'));
  el.classList.add('selected');
}

// ============ TOGGLE CHIPS ============
function toggleChip(el) {
  el.classList.toggle('active');
}

// ============ MODAL ============
function openNewEntry() {
  document.getElementById('newEntryModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('newEntryModal').classList.remove('open');
  document.body.style.overflow = '';
}

function saveEntry() {
  closeModal();
  showToast('✓ Registro guardado correctamente');
}

// ============ TOAST NOTIFICATIONS ============
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.style.transform = 'translateX(-50%) translateY(0)';
  setTimeout(() => {
    t.style.transform = 'translateX(-50%) translateY(-100px)';
  }, 2500);
}

// ============ PAIN CHART ============
function setChartRange(el, range) {
  document.querySelectorAll('.chart-pill').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  drawChart(range);
}

function drawChart(range) {
  const datasets = {
    '7d':  [3, 5, 4, 6, 7, 5, 8],
    '30d': [6, 7, 5, 6, 4, 5, 3, 5, 4, 6, 7, 5, 4, 3, 5, 6, 4, 5, 7, 6, 5, 4, 5, 6, 5, 4, 6, 7, 5, 8],
    '90d': [8, 7, 7, 6, 7, 6, 5, 6, 5, 5, 6, 5, 4, 5, 4, 5, 4, 5, 6, 5, 4, 5, 4, 3, 5, 4, 6, 7, 5, 8]
  };
  range = range || '7d';
  const data = datasets[range] || datasets['7d'];
  
  const container = document.getElementById('painChart');
  if (!container) return;
  
  const w = container.offsetWidth;
  const h = 180;
  const padY = 20;
  const padX = 30;
  const maxVal = 10;
  
  const points = data.map((v, i) => ({
    x: padX + (i / (data.length - 1)) * (w - padX * 2),
    y: padY + ((maxVal - v) / maxVal) * (h - padY * 2)
  }));

  // Build smooth bezier curve
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const cp1x = points[i].x + (points[i + 1].x - points[i].x) / 3;
    const cp2x = points[i].x + 2 * (points[i + 1].x - points[i].x) / 3;
    pathD += ` C ${cp1x} ${points[i].y}, ${cp2x} ${points[i + 1].y}, ${points[i + 1].x} ${points[i + 1].y}`;
  }

  // Area fill path
  const areaD = pathD + ` L ${points[points.length - 1].x} ${h} L ${points[0].x} ${h} Z`;

  // Grid lines + Y-axis labels
  let gridLines = '';
  for (let i = 0; i <= 10; i += 2) {
    const y = padY + ((maxVal - i) / maxVal) * (h - padY * 2);
    gridLines += `<line x1="${padX}" y1="${y}" x2="${w - padX}" y2="${y}" stroke="#E2DED8" stroke-width="0.5" stroke-dasharray="4,4"/>`;
    gridLines += `<text x="${padX - 8}" y="${y + 4}" fill="#9E9890" font-size="10" text-anchor="end" font-family="DM Sans">${i}</text>`;
  }

  // Data point dots with color coding
  const dots = points.map((p, i) => {
    const color = data[i] <= 3 ? '#4CAF50' : data[i] <= 6 ? '#FFC107' : '#F44336';
    return `<circle cx="${p.x}" cy="${p.y}" r="5" fill="${color}" stroke="white" stroke-width="2.5"/>`;
  }).join('');

  container.innerHTML = `
    <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      <defs>
        <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#E8734A" stop-opacity="0.2"/>
          <stop offset="100%" stop-color="#E8734A" stop-opacity="0.02"/>
        </linearGradient>
      </defs>
      ${gridLines}
      <path d="${areaD}" fill="url(#areaGrad)"/>
      <path d="${pathD}" fill="none" stroke="#E8734A" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      ${dots}
    </svg>`;
}

// ============ BODY MAP ============
function toggleZone(el) {
  const zone = el.getAttribute('data-zone');
  const infoBox = document.getElementById('zoneInfo');
  const nameEl = document.getElementById('zoneInfoName');
  const tagEl = document.getElementById('zoneInfoTag');
  const detailEl = document.getElementById('zoneInfoDetail');

  const zoneData = {
    'Zona lumbar': {
      pain: 8,
      tag: 'Severo',
      color: 'var(--danger)',
      bg: 'var(--danger-light)',
      detail: 'Último registro: 8/10 hace 25 min. Dolor punzante irradiado. Tendencia ascendente esta semana.'
    },
    'Cervical': {
      pain: 3,
      tag: 'Leve',
      color: 'var(--success)',
      bg: 'var(--success-light)',
      detail: 'Último registro: 3/10 esta mañana. Post-ejercicios. Tendencia estable.'
    },
  };

  const info = zoneData[zone] || {
    pain: '—',
    tag: 'Sin datos',
    color: 'var(--text-tertiary)',
    bg: 'var(--surface-alt)',
    detail: 'No hay registros para esta zona. Toca "Registrar dolor" para añadir.'
  };

  nameEl.textContent = zone;
  tagEl.textContent = info.tag;
  tagEl.style.background = info.bg;
  tagEl.style.color = info.color;
  detailEl.textContent = info.detail;
  infoBox.style.display = 'block';
}

// ============ PATIENT SEARCH ============
function filterPatients(q) {
  const items = document.querySelectorAll('.patient-list-item');
  items.forEach(item => {
    const name = item.querySelector('.pl-name').textContent.toLowerCase();
    item.style.display = name.includes(q.toLowerCase()) ? 'flex' : 'none';
  });
}

function selectPatient(name) {
  showScreen('home');
  showToast('Paciente: ' + name);
}

// ============ INITIALIZATION ============
window.addEventListener('load', () => {
  setTimeout(drawChart, 100);
});

window.addEventListener('resize', () => drawChart());

// Close modal on overlay tap
document.getElementById('newEntryModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});
