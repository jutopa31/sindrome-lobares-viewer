# 🚀 Deploy Rápido - 5 Minutos

## Opción 1: Vercel (MÁS RÁPIDO)

1. **Instalar Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   cd sindrome-lobares-viewer
   vercel
   ```

3. **Seguir los prompts:**
   - `? Set up and deploy "..."`? **Y**
   - `? Which scope do you want to deploy to?` → Elige tu cuenta
   - `? Link to existing project?` **N**
   - `? What's your project's name?` → `sindrome-lobares`
   - `? In which directory is your code located?` → `./` (presiona Enter)
   - `? Want to override the settings?` **N**

4. **¡Listo!** Tu presentación está en línea en la URL que te proporciona Vercel

**Tiempo:** ~2 minutos

---

## Opción 2: GitHub + Vercel (Web UI)

1. **Subir a GitHub:**
   ```bash
   cd sindrome-lobares-viewer
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/sindrome-lobares.git
   git push -u origin main
   ```

2. **Deploy en Vercel:**
   - Ve a [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Conecta tu repo de GitHub
   - Click "Deploy"

**Tiempo:** ~5 minutos

---

## Opción 3: Netlify Drop (SIN GIT)

1. **Build local:**
   ```bash
   cd sindrome-lobares-viewer
   npm install
   npm run build
   ```

2. **Deploy:**
   - Ve a [app.netlify.com/drop](https://app.netlify.com/drop)
   - Arrastra la carpeta `dist/` a la página

**Tiempo:** ~3 minutos

---

## 📋 Checklist Pre-Deploy

- [x] JSON hardcoded en `src/App.jsx`
- [ ] Imágenes copiadas a `public/images/`
- [ ] `npm install` ejecutado
- [ ] `npm run build` funciona sin errores
- [ ] Probado localmente con `npm run dev`

---

## 🖼️ Imágenes Necesarias

Copia estas imágenes desde el proyecto original:

```bash
# Desde la carpeta del proyecto original
cp public/images/imagen22.jpg ../sindrome-lobares-viewer/public/images/
cp public/images/imagen23.jpg ../sindrome-lobares-viewer/public/images/
cp public/images/imagen24.jpg ../sindrome-lobares-viewer/public/images/
cp public/images/imagen25.jpg ../sindrome-lobares-viewer/public/images/
```

O manualmente:
- `imagen22.jpg` → Lóbulo Frontal Sindromatico
- `imagen23.jpg` → Lóbulo Frontal
- `imagen24.jpg` → Lóbulo Parietal
- `imagen25.jpg` → Síndrome de Negligencia

---

## ⚡ Deploy con Un Comando

```bash
# Vercel
cd sindrome-lobares-viewer && npm install && vercel --prod

# O con Netlify CLI
cd sindrome-lobares-viewer && npm install && npm run build && netlify deploy --prod
```

---

## 🔗 URLs de Deploy

Después del deploy, tu presentación estará disponible en:

- **Vercel:** `https://sindrome-lobares-XXXXXXXX.vercel.app`
- **Netlify:** `https://sindrome-lobares-XXXXXXXX.netlify.app`
- **GitHub Pages:** `https://TU_USUARIO.github.io/sindrome-lobares/`

---

## 💡 Tips

- **URL Custom:** Configura un dominio personalizado en Vercel/Netlify
- **Updates:** Solo haz `git push` y el deploy es automático
- **Preview:** Cada branch nuevo crea un preview automático en Vercel

---

**¿Problemas?** → drjulianmartinalonso@gmail.com
