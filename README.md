# RehabTrack 🏥

**App de seguimiento y manejo del dolor para pacientes en rehabilitación.**

Diseñada como herramienta clínica para profesionales de Medicina Física y Rehabilitación. Interfaz mobile-first con UX comercial orientada al uso rápido en consulta.

---

## ✨ Funcionalidades

| Módulo | Descripción |
|--------|-------------|
| **Dashboard** | Vista resumen del paciente activo: dolor actual, media semanal, tendencia y adherencia |
| **Escala EVA** | Registro rápido de dolor 0-10 con emojis Wong-Baker y clasificación por tipo/desencadenante |
| **Mapa corporal** | Silueta SVG interactiva para localizar y registrar dolor por zona anatómica |
| **Gráfica evolutiva** | Evolución del dolor a 7, 30 y 90 días con curva bezier y código de colores |
| **Medicación** | Control de pauta farmacológica, adherencia y efectividad percibida por fármaco |
| **Plan terapéutico** | Ejercicios prescritos con estado de completado y notas del terapeuta |
| **Historial / Timeline** | Registro cronológico de dolor, medicación y ejercicios |
| **Gestión de pacientes** | Listado con búsqueda, indicador de dolor y filtros por estado |

## 🛠 Stack técnico

- **HTML5** + **CSS3** + **JavaScript** vanilla
- Zero dependencias externas (solo Google Fonts)
- Mobile-first responsive (max-width: 430px)
- PWA-ready con `manifest.json`
- SVG inline para gráficos y mapa corporal

## 📁 Estructura del proyecto

```
rehabtrack/
├── index.html          # App principal (SPA)
├── manifest.json       # PWA manifest
├── LICENSE             # MIT License
├── css/
│   └── styles.css      # Estilos completos
├── js/
│   └── app.js          # Lógica de la aplicación
├── assets/
│   └── favicon.svg     # Icono de la app
└── docs/
    └── CHANGELOG.md    # Registro de cambios
```

## 🚀 Instalación

### Opción 1: Abrir directamente
```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/rehabtrack.git
cd rehabtrack

# Abrir en navegador
open index.html
```

### Opción 2: Servidor local
```bash
# Con Python
python3 -m http.server 8080

# Con Node.js
npx serve .
```

Abrir `http://localhost:8080` en el navegador (recomendado: Chrome DevTools → modo dispositivo móvil).

### Opción 3: GitHub Pages
1. Ir a Settings → Pages
2. Source: Deploy from branch → `main` → `/ (root)`
3. Acceder en `https://tu-usuario.github.io/rehabtrack/`

## 📱 Uso como PWA

En dispositivos móviles, abrir la URL y seleccionar "Añadir a pantalla de inicio" para instalar como app nativa.

## 🎨 Paleta de colores

| Color | Hex | Uso |
|-------|-----|-----|
| Primary (Teal) | `#1B6B5A` | Navegación, acciones principales |
| Accent (Coral) | `#E8734A` | CTAs, botón central, gráficas |
| Background | `#F7F6F3` | Fondo general |
| Surface | `#FFFFFF` | Cards y contenedores |
| Danger | `#D94040` | Dolor severo, alertas críticas |
| Warning | `#E6A817` | Dolor moderado, pendientes |
| Success | `#2D8F6F` | Dolor leve, completados |

## 📋 Escalas de dolor soportadas

- **EVA** (Escala Visual Analógica) — Implementada
- **NRS** (Numeric Rating Scale) — Planificada
- **Wong-Baker FACES** — Emojis integrados en EVA

## 🗺 Roadmap

- [ ] Backend con API REST (Node.js/Express o FastAPI)
- [ ] Base de datos (PostgreSQL / Firebase)
- [ ] Autenticación de profesionales
- [ ] Exportación de informes PDF
- [ ] Notificaciones push para alertas de dolor
- [ ] Integración con historia clínica electrónica (HL7 FHIR)
- [ ] Modo offline con Service Worker
- [ ] Soporte multi-idioma

## 📄 Licencia

MIT License — ver [LICENSE](LICENSE)

---

Desarrollado por **NCompany** · 2026
