# Síndromes Lobares - Presentación Interactiva

Visualizador de presentación médica sobre Síndromes Lobares con animaciones y navegación interactiva.

**Autor:** Dr. Julian Martin Alonso
**Email:** drjulianmartinalonso@gmail.com

---

## 🎯 Características

- ✅ **18 slides** con contenido médico completo
- ✅ **Navegación con teclado** (flechas, espacio, Home, End)
- ✅ **Revelación progresiva** de bullets
- ✅ **Animaciones** con Framer Motion
- ✅ **5 layouts** diferentes (cover, center, split, content-image, two-columns)
- ✅ **Responsive** y optimizado para proyectores
- ✅ **Sin backend** - Solo frontend estático

---

## 🚀 Deploy Rápido

### Opción 1: Vercel (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/TU_USUARIO/sindrome-lobares-viewer)

**Pasos:**

1. Click en el botón "Deploy with Vercel"
2. Conecta tu cuenta de GitHub
3. Espera 2-3 minutos
4. ¡Listo! Tu presentación está en línea

**URL:** `https://sindrome-lobares-viewer.vercel.app` (o el nombre que elijas)

---

### Opción 2: GitHub Pages

1. **Subir a GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Síndromes Lobares viewer"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/sindrome-lobares-viewer.git
   git push -u origin main
   ```

2. **Configurar GitHub Pages:**
   - Ve a: `Settings` → `Pages`
   - Source: `GitHub Actions`
   - Crea el archivo `.github/workflows/deploy.yml`:

   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [ main ]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3

         - name: Setup Node.js
           uses: actions/setup-node@v3
           with:
             node-version: '18'

         - name: Install dependencies
           run: npm install

         - name: Build
           run: npm run build

         - name: Deploy to GitHub Pages
           uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./dist
   ```

3. **Acceder:**
   - URL: `https://TU_USUARIO.github.io/sindrome-lobares-viewer/`

---

### Opción 3: Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy)

**Pasos:**

1. Arrastra la carpeta del proyecto a [Netlify Drop](https://app.netlify.com/drop)
2. O conecta tu repositorio de GitHub
3. Build command: `npm run build`
4. Publish directory: `dist`

---

## 💻 Desarrollo Local

### Requisitos

- Node.js 18+
- npm o yarn

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Abrir en el navegador
http://localhost:5173/
```

### Build para producción

```bash
npm run build

# Preview del build
npm run preview
```

---

## 📁 Estructura del Proyecto

```
sindrome-lobares-viewer/
├── public/
│   └── images/          # Coloca aquí las imágenes
│       ├── imagen22.jpg
│       ├── imagen23.jpg
│       ├── imagen24.jpg
│       └── imagen25.jpg
├── src/
│   ├── App.jsx          # Componente principal con datos hardcoded
│   ├── Presentation.jsx # Componente de presentación
│   ├── main.jsx         # Entry point
│   └── index.css        # Estilos globales con Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── vercel.json          # Configuración para Vercel
└── README.md
```

---

## 🎨 Imágenes Necesarias

La presentación requiere estas imágenes en `public/images/`:

- ✅ `imagen22.jpg` - Lóbulo Frontal Sindromatico (Slide 5)
- ✅ `imagen23.jpg` - Lóbulo Frontal (Slide 3)
- ✅ `imagen24.jpg` - Lóbulo Parietal (Slide 6)
- ✅ `imagen25.jpg` - Síndrome de Negligencia (Slide 10)

**Si no tienes las imágenes:**
1. Edita `src/App.jsx`
2. Elimina el campo `image` de los slides correspondientes
3. O cambia el layout a `center` en lugar de `image-focus`/`split`/`content-image`

---

## ⌨️ Controles de Navegación

### Teclado

- **→** o **Espacio**: Siguiente paso (bullet) o slide
- **←**: Paso anterior
- **Home**: Ir al primer slide
- **End**: Ir al último slide

### Mouse

- **Botones on-screen**: Previous / Next / Home
- **Dots laterales**: Click para saltar a slide específico
- **Botón "Mostrar todos"**: Revelar todos los bullets del slide actual

---

## 🎓 Contenido de la Presentación

### Temas Cubiertos

1. **Introducción** - Definición de síndromes lobares
2. **Lóbulo Frontal** - Anatomía y funciones
3. **Lóbulo Parietal** - Síndromes clínicos y lateralización
4. **Síndrome de Gerstmann** - Manifestaciones clínicas
5. **Síndrome de Negligencia Contralateral**
6. **Lóbulo Temporal** - Funciones y trastornos
7. **Lóbulo Occipital** - Sistema visual
8. **Ceguera Cortical** y Síndrome de Anton
9. **Síndrome de la Arteria Cerebral Media**

**Total:** 18 slides con contenido médico completo

---

## 🔧 Personalización

### Modificar Contenido

Edita `src/App.jsx` - línea 5:

```javascript
const presentationData = {
  "name": "Síndromes Lobares",  // Cambia el título
  "slides": [
    // Modifica, añade o elimina slides aquí
  ]
};
```

### Cambiar Colores

Edita `tailwind.config.js` o `src/index.css`

### Añadir Más Slides

Copia el formato de un slide existente en `src/App.jsx`

---

## 📦 Dependencias

```json
{
  "react": "^18.3.1",
  "react-dom": "^18.3.1",
  "framer-motion": "^11.0.0",
  "lucide-react": "^0.344.0",
  "vite": "^5.2.0",
  "tailwindcss": "^3.4.3"
}
```

---

## 🐛 Troubleshooting

**Problema:** Las imágenes no se ven
- **Solución:** Verifica que las imágenes estén en `public/images/`
- Las rutas deben ser absolutas: `/images/nombre.jpg`

**Problema:** Error al hacer build
- **Solución:** Borra `node_modules` y `package-lock.json`, luego ejecuta `npm install`

**Problema:** Animaciones lentas
- **Solución:** Reduce la duración en `Presentation.jsx` o desactiva Framer Motion

---

## 📝 Changelog

### v1.0.0 - 29 de Octubre 2025
- ✨ Presentación inicial de 18 slides
- ✨ Navegación con teclado completa
- ✨ Revelación progresiva de bullets
- ✨ Animaciones con Framer Motion
- ✨ 5 layouts diferentes
- ✨ Responsive design
- ✨ Deploy-ready para Vercel/Netlify/GitHub Pages

---

## 📄 Licencia

Este proyecto es de uso educativo. El contenido médico es propiedad del Dr. Julian Martin Alonso.

---

## 🤝 Contribuir

Para reportar problemas o sugerir mejoras:
- Email: drjulianmartinalonso@gmail.com
- O abre un issue en el repositorio

---

## 🙏 Créditos

- **Contenido Médico:** Dr. Julian Martin Alonso
- **Desarrollo:** Creado con React + Vite + Tailwind CSS
- **Animaciones:** Framer Motion
- **Iconos:** Lucide React

---

**¡Gracias por usar este visualizador de presentaciones médicas!** 🎉

Para más presentaciones médicas interactivas, contacta: drjulianmartinalonso@gmail.com
