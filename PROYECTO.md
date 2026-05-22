# Pocha 3D - Proyecto de Sitio Web

## Estado Actual

### Tech Stack
- React + Vite
- CSS (tema claro tipo crema/blanco hueso)
- Componentes modulares

### Estructura de Componentes
```
src/
├── components/
│   ├── Header.jsx / Header.css
│   ├── Hero.jsx / Hero.css
│   ├── Catalogo.jsx / Catalogo.css
│   ├── Servicios.jsx / Servicios.css
│   ├── Galeria.jsx / Galeria.css
│   ├── Contacto.jsx / Contacto.css
│   ├── Footer.jsx / Footer.css
│   └── ImageModal.jsx / ImageModal.css
├── App.jsx / App.css
└── index.css
```

### Imágenes de Productos
Las imágenes están en: `public/soportes/`

Carpetas de productos:
- **Soporte de gato** - 2 imágenes
- **Soporte Auriculares** - 3 imágenes
- **Soporte de Perrito** - 3 imágenes

### Catálogo Actual (Precios en Bs)
- Figuras Decorativas: Desde 150 Bs
- **Soporte de Gato**: 30 Bs
- **Soporte Auriculares**: 50 Bs
- **Soporte de Perrito**: 25 Bs
- Lámparas 3D: Desde 350 Bs
- Prototipos: Desde 500 Bs
- Joyería: Desde 200 Bs
- Repuestos: Desde 100 Bs

### Funcionalidades Implementadas
1. Tema claro crema (suave para los ojos)
2. Catálogo con filtro por categorías
3. Modal para ver imágenes en tamaño completo
4. Galería con navegación (flechas) para productos con múltiples imágenes
5. Formulario de contacto funcional
6. Diseño responsivo (móvil)

### Colores
- Fondo: #faf8f5 (crema/blanco hueso)
- Texto: #2d2a26
- Acento: #e85d04 (naranja)
- Footer: #1a1a1a (oscuro)

### Fuentes
- Chakra Petch (títulos)
- Space Mono (texto)

---

## Para Continuar Mañana

### Pendientes Sugeridos:
1. Agregar más productos al catálogo
2. Crear más carpetas de modelos 3D en `public/soportes/`
3. Mejorar la sección de galería
4. Agregar funcionalidad real al formulario de contacto
5. Agregar más servicios

### Cómo agregar nueva carpeta de productos:
1. Crear carpeta en `public/soportes/Nombre-del-producto/`
2. Agregar imágenes
3. En `Catalogo.jsx`:
   - Agregar producto a `productosCarpeta`
   - Agregar rutas de imágenes a `imagenesPorCarpeta`

### Ejecutar el proyecto:
```bash
cd pocha-3d
npm run dev
```
Luego abrir http://localhost:5173