# 🧠 Portfolio — Rayan Diatsa

Portfolio personnel orienté **Machine Learning, Deep Learning & Data Science**, construit avec React + TypeScript + TailwindCSS + DaisyUI + Framer Motion.

## 🎨 Design

**Charte graphique** : White / Night — fond papier clair, encre profonde, accents slate.

- Background : `#FAFAF8`
- Surface : `#FFFFFF`
- Ink / accents : `#111827` → `#475569`
- Bordures : `rgba(17, 24, 39, 0.10)`

**Polices** :

- Display & body : **Outfit**
- Code & labels : **JetBrains Mono**

## 🚀 Stack

| Technologie | Usage |
|-------------|-------|
| React 18 + TypeScript | UI Framework |
| Vite | Build tool |
| TailwindCSS 3 | Styling |
| DaisyUI 4 | UI Components (thème `whitenight`) |
| Framer Motion | Animations |
| React Router DOM 6 | Routing |
| Lucide React | Icons |
| react-intersection-observer | Scroll animations |

## 📦 Installation avec pnpm

Le projet utilise **pnpm** (voir `packageManager` dans `package.json` et `pnpm-lock.yaml`).

### Prérequis

- Node.js **20+** (`.nvmrc` fournit la version conseillée)
- pnpm **10+**

### Activer pnpm via Corepack

```bash
corepack enable
corepack prepare pnpm@12.26.0 --activate
```

### Installer et lancer

```bash
# Installer les dépendances (lockfile respecté)
pnpm install

# Lancer le serveur de développement
pnpm dev

# Vérifier les types
pnpm typecheck

# Build de production
pnpm build

# Prévisualiser le build
pnpm preview
```

> En CI ou sur Vercel, utilisez `pnpm install --frozen-lockfile` pour garantir une installation reproductible.

### Scripts disponibles

| Script | Description |
|--------|-------------|
| `pnpm dev` | Serveur Vite en développement |
| `pnpm build` | Typecheck + build de production |
| `pnpm typecheck` | Vérification TypeScript sans émission |
| `pnpm lint` | ESLint |
| `pnpm preview` | Prévisualisation du build |
| `pnpm clean` | Supprime `dist` et le cache Vite |

### Si vous utilisiez npm

Supprimez l'ancien `node_modules` puis réinstallez avec pnpm :

```bash
rm -rf node_modules
pnpm install
```

### Dépannage pnpm

```bash
# Vérifier la version et la configuration
pnpm --version
pnpm config list

# Réparer un store local corrompu
pnpm store prune

# Réinstaller proprement
rm -rf node_modules
pnpm install

# Autoriser explicitement un paquet à exécuter ses scripts de build
pnpm approve-builds
```

Si le registre npm est lent ou inaccessible depuis votre réseau, configurez un miroir :

```bash
pnpm config set registry https://registry.npmmirror.com
# ou revenir au registre officiel
pnpm config set registry https://registry.npmjs.org
```

## 📁 Structure

```
src/
├── components/
│   ├── NeuralBackground.tsx  ← Canvas neural network animation
│   ├── ScrollProgress.tsx    ← Progress bar scroll
│   ├── Navbar.tsx            ← Navigation responsive
│   ├── Hero.tsx              ← Section hero avec typing effect
│   ├── About.tsx             ← À propos + éducation
│   ├── Skills.tsx            ← Skills avec barres animées
│   ├── Projects.tsx          ← Grid projets avec filtres
│   ├── Experience.tsx        ← Timeline expériences
│   ├── Publications.tsx      ← Publications recherche
│   ├── Community.tsx         ← Vie associative (timeline + galerie)
│   ├── Certifications.tsx    ← Certifications (cards + modales)
│   ├── Contact.tsx           ← Formulaire + réseaux
│   └── Footer.tsx
├── pages/
│   ├── Home.tsx              ← Page principale
│   └── NotFound.tsx          ← Page 404
├── data/
│   ├── index.ts              ← Données du portfolio (track IA)
│   └── web.ts                ← Données du track Web
├── types/
│   └── index.ts              ← Types TypeScript
├── utils/
│   └── animations.ts         ← Variants Framer Motion
├── hooks/
│   ├── useInView.ts          ← Hooks personnalisés
│   └── usePortfolioData.ts   ← Sélection des données selon le track
└── styles/
    └── globals.css           ← CSS global + animations
```

## ✏️ Personnalisation

### 1. Modifier vos infos personnelles

Éditez `src/data/index.ts` → `personalInfo`

### 2. Ajouter des projets

Éditez `src/data/index.ts` → tableau `projects`

### 3. Mettre à jour l'expérience

Éditez `src/data/index.ts` → tableau `experiences`

### 4. Ajouter des publications

Éditez `src/data/index.ts` → tableau `publications`

### 5. Vie associative & certifications

- Activités : `src/data/index.ts` → tableau `communityActivities`
- Certifications : `src/data/index.ts` → tableau `certifications`
- Fichiers PDF/images : `public/certifications/`

### 6. Modifier la charte graphique

Éditez `tailwind.config.ts` → sections `colors`, `fontFamily` et `daisyui.themes`.

## 🔧 Sections

| Section | Description |
|---------|-------------|
| **Hero** | Intro avec typing animation, code snippet animé, stats |
| **About** | Bio, éducation, intérêts |
| **Skills** | Catégories de compétences avec barres de progression |
| **Projects** | Grid avec filtres par catégorie (NLP, CV, MLOps...) |
| **Experience** | Timeline interactive avec détails |
| **Publications** | Liste de papers avec venue, citations, liens |
| **Community** | Vie associative : événements, compétitions, hackathons |
| **Certifications** | Certifications avec aperçu et liens vers les fichiers |
| **Contact** | Formulaire + liens sociaux |

## ☁️ Déploiement Vercel

Le fichier `vercel.json` configure Vercel pour utiliser pnpm :

- Installation : `pnpm install --frozen-lockfile`
- Build : `pnpm run build`
- Output : `dist`

## 🎭 Fonctionnalités

- ✅ Canvas neural network animé en background
- ✅ Scroll progress bar
- ✅ Typing animation dans le Hero
- ✅ Animations Framer Motion sur scroll
- ✅ Filtres projets par catégorie
- ✅ Timeline expérience interactive
- ✅ Vie associative avec galerie et modales
- ✅ Certifications avec aperçu des fichiers
- ✅ Formulaire de contact avec états
- ✅ Design responsive mobile-first
- ✅ Thème DaisyUI personnalisé `whitenight`
- ✅ Custom scrollbar
- ✅ Grid overlay neural
