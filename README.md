# MyBabyLove 👶❤️

> Transform your couple's photo into a beautiful family portrait. Upload a photo with your partner and let our AI seamlessly add your future baby to the scene.

---

## 🚀 Deploy en Vercel (recomendado)

### 1. Subir a GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/mybabylovev2.git
git push -u origin main
```

### 2. Importar en Vercel

1. Ve a [vercel.com](https://vercel.com) → **Add New Project**
2. Importa el repositorio desde GitHub
3. En **Environment Variables**, añade:
   - `GEMINI_API_KEY` → tu API key de Gemini
4. Click en **Deploy** ✅

Vercel detectará automáticamente Vite como framework y usará las funciones serverless en `/api`.

---

## 💻 Desarrollo local

### Requisitos
- Node.js 18+
- Una API key de Gemini ([obtener aquí](https://aistudio.google.com/app/apikey))

### Instalación

```bash
npm install
```

### Configuración

Copia `.env.example` a `.env` y completa tu API key:

```bash
cp .env.example .env
```

```env
GEMINI_API_KEY=tu_api_key_aqui
```

### Correr localmente

```bash
npm run dev
```

La app estará disponible en [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Estructura del proyecto

```
mybabylovev2/
├── api/                    # Serverless functions para Vercel
│   ├── generate.ts         # POST /api/generate — genera la imagen con Gemini
│   └── health.ts           # GET /api/health — health check
├── src/
│   ├── App.tsx             # Componente principal de la app
│   ├── main.tsx            # Entry point de React
│   └── index.css           # Estilos globales (Tailwind)
├── index.html              # HTML raíz
├── server.ts               # Servidor Express para desarrollo local
├── vite.config.ts          # Configuración de Vite
├── vercel.json             # Configuración de Vercel
└── package.json
```

---

## 🔑 Variables de entorno

| Variable | Descripción | Requerida |
|----------|-------------|-----------|
| `GEMINI_API_KEY` | API Key de Google Gemini | ✅ Sí |

---

## 🛠️ Stack tecnológico

- **Frontend:** React 19, TypeScript, Tailwind CSS v4, Framer Motion
- **Backend:** Express.js (dev) / Vercel Serverless Functions (prod)
- **IA:** Google Gemini 2.5 Flash Image
- **Deploy:** Vercel

---

© 2025 MyBabyLove.app — Designed with ❤️
