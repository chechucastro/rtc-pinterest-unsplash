# Pinterest Clone — Unsplash API

Réplica de Pinterest construida con **Vite** y **JavaScript vanilla**. Permite explorar y buscar imágenes obtenidas en tiempo real desde la [API de Unsplash](https://unsplash.com/developers).

**Producción:** [https://rtc-pinterest-unsplash.pages.dev/](https://rtc-pinterest-unsplash.pages.dev/)

**Diseño (Figma):** [PROYECTO3](https://www.figma.com/design/gLRrcetLfS9KkG2o43qpfB/PROYECTO3?node-id=1-442&t=cjnCEWOCzz7SEZ5D-0)

## Características

- Grid masonry responsive (2 columnas en móvil, hasta 5 en desktop)
- Búsqueda de imágenes por palabra clave
- Limpieza automática del input tras cada búsqueda
- Reset al estado inicial al hacer click en el logo o en "Inicio"
- Cards con imagen, avatar del autor, nombre, fecha y overlay en hover (vistas, descargas, botón "Visitar")
- Componentes reutilizables (Logo, SearchBar, Card, Avatar, Button, MasonryGrid, Header, Footer)
- Estados de carga, error y resultados vacíos

## Tecnologías

- [Vite](https://vitejs.dev/) 8
- JavaScript (ES modules)
- CSS vanilla con variables y media queries
- [Unsplash API](https://unsplash.com/documentation)

## Requisitos previos

- Node.js 18+
- Cuenta y Access Key en [Unsplash Developers](https://unsplash.com/developers)

## Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd Rtc-Pinterest-unsplash

# Instalar dependencias
npm install

# Configurar variables de entorno
cp .env.example .env
```

Edita `.env` y añade tu Access Key:

```env
VITE_UNSPLASH_ACCESS_KEY=tu_access_key_aqui
```

### Obtener la Access Key

1. Crea una cuenta en [unsplash.com/join](https://unsplash.com/join)
2. Registra una aplicación en [unsplash.com/oauth/applications](https://unsplash.com/oauth/applications)
3. Copia el **Access Key** en tu archivo `.env`

## Scripts

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Previsualiza el build localmente |

## Estructura del proyecto

```
src/
├── main.js                 # Punto de entrada
├── app.js                  # Estado y orquestación
├── style.css               # Estilos globales
├── services/
│   └── unsplashApi.js      # Peticiones a la API
├── utils/
│   └── formatDate.js       # Formato de fechas
├── components/
│   ├── Logo/
│   ├── SearchBar/
│   ├── Card/
│   ├── Button/
│   ├── Avatar/
│   └── MasonryGrid/
└── layout/
    ├── Header/
    └── Footer/
```

## API de Unsplash

| Endpoint | Uso |
|----------|-----|
| `GET /photos` | Carga inicial del feed |
| `GET /search/photos` | Búsqueda por el usuario |
| `GET /photos/:id/statistics` | Vistas y descargas en el overlay |

En modo demo, Unsplash limita a **50 peticiones/hora**. El proyecto usa `per_page=15` y cachea el resultado inicial para el reset del logo.

## Atribución

Las fotos son proporcionadas por [Unsplash](https://unsplash.com), conforme a sus [API Guidelines](https://unsplash.com/documentation#guidelines--crediting).
