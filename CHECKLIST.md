# ✅ Checklist Pre-Deploy

## 📋 Pasos para Deploy Exitoso

### 1. Verificar Archivos del Proyecto

- [x] `package.json` existe
- [x] `vite.config.js` existe
- [x] `index.html` existe
- [x] `src/main.jsx` existe
- [x] `src/App.jsx` existe (con JSON hardcoded)
- [x] `src/Presentation.jsx` existe
- [x] `src/index.css` existe
- [x] `tailwind.config.js` existe
- [x] `vercel.json` existe
- [x] `.gitignore` existe
- [x] `README.md` existe

### 2. Copiar Imágenes ⚠️  IMPORTANTE

- [ ] Copiar `imagen22.jpg` a `public/images/`
- [ ] Copiar `imagen23.jpg` a `public/images/`
- [ ] Copiar `imagen24.jpg` a `public/images/`
- [ ] Copiar `imagen25.jpg` a `public/images/`

**Comando rápido (desde directorio original):**
```bash
cp public/images/imagen22.jpg ../sindrome-lobares-viewer/public/images/
cp public/images/imagen23.jpg ../sindrome-lobares-viewer/public/images/
cp public/images/imagen24.jpg ../sindrome-lobares-viewer/public/images/
cp public/images/imagen25.jpg ../sindrome-lobares-viewer/public/images/
```

### 3. Instalar Dependencias

```bash
cd C:\Users\julia\onedrive\documentos\proyectos\sindrome-lobares-viewer
npm install
```

- [ ] `npm install` completado sin errores
- [ ] `node_modules/` creado
- [ ] `package-lock.json` generado

### 4. Probar Localmente

```bash
npm run dev
```

- [ ] Servidor inicia en http://localhost:5173/
- [ ] Presentación carga correctamente
- [ ] Navegación con flechas funciona
- [ ] Bullets aparecen progresivamente
- [ ] Imágenes se ven (si las copiaste)
- [ ] No hay errores en consola

### 5. Build de Producción

```bash
npm run build
```

- [ ] Build completa sin errores
- [ ] Carpeta `dist/` creada
- [ ] Verificar tamaño del bundle (< 1MB)

### 6. Preview del Build

```bash
npm run preview
```

- [ ] Preview funciona correctamente
- [ ] Todo se ve igual que en dev

### 7. Deploy

#### Opción A: Vercel CLI

```bash
npm install -g vercel
vercel
```

- [ ] Vercel CLI instalado
- [ ] Login exitoso
- [ ] Deploy completado
- [ ] URL recibida

#### Opción B: GitHub + Vercel

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/TU_USUARIO/sindrome-lobares.git
git push -u origin main
```

- [ ] Repositorio creado en GitHub
- [ ] Código subido
- [ ] Vercel conectado al repo
- [ ] Deploy automático exitoso

#### Opción C: Netlify

```bash
npm run build
# Ir a app.netlify.com/drop
# Arrastrar carpeta dist/
```

- [ ] Build completado
- [ ] Carpeta dist/ subida a Netlify
- [ ] Sitio desplegado

### 8. Verificación Post-Deploy

- [ ] URL funciona
- [ ] Presentación se ve correctamente
- [ ] Navegación funciona
- [ ] Imágenes cargan
- [ ] Animaciones funcionan
- [ ] Responsive en móvil (opcional)

### 9. Compartir

- [ ] URL copiada
- [ ] Compartida con estudiantes/equipo
- [ ] Accesible públicamente

---

## 🚨 Si Algo Sale Mal

### Problemas Comunes

**1. Imágenes no se ven:**
- Verificar que estén en `public/images/`
- Verificar rutas en `src/App.jsx` (deben ser `/images/...`)
- Re-deploy después de añadir imágenes

**2. Errores de npm install:**
```bash
rm -rf node_modules package-lock.json
npm install
```

**3. Build falla:**
- Verificar que no haya errores de sintaxis
- Revisar que todas las importaciones existan
- Verificar versión de Node (debe ser 18+)

**4. Deploy falla:**
- Verificar que build funciona localmente
- Revisar logs de error
- Verificar configuración en vercel.json

**5. Blank page después de deploy:**
- Verificar que index.html esté en raíz
- Verificar que dist/ tenga contenido
- Revisar rutas de assets

---

## 📞 Soporte

Si algo no funciona:
- Email: drjulianmartinalonso@gmail.com
- Revisar README.md
- Revisar DEPLOY_RAPIDO.md

---

## ✅ Deploy Exitoso

Cuando todo esté ✅:

**Tu presentación está en línea en:**
- https://[tu-url].vercel.app
- O https://[tu-url].netlify.app
- O https://[tu-usuario].github.io/sindrome-lobares/

**¡Comparte la URL con tus estudiantes!** 🎉

---

*Última actualización: 29 de Octubre 2025*
