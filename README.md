# Tecport Webinars

Aplicación landing page de webinars desarrollada con React, Vite y Tailwind CSS. Está diseñada para presentar eventos, resaltar ponentes, gestionar registros y ofrecer soporte multilenguaje.

## Características principales

- Landing page responsiva para webinars
- Registro de asistentes con formulario validado
- Múltiples secciones: héroe, agenda, audiencia, ponentes, partners y contacto
- Navegación fluida con rutas de React Router
- Soporte i18n para español, inglés y portugués
- Animaciones y efectos modernos con GSAP

## Tecnologías

- React 19
- Vite
- Tailwind CSS
- React Router DOM
- i18next / react-i18next
- GSAP
- react-phone-input-2
- ESLint

## Instalación

```bash
npm install
```

## Ejecución en desarrollo

```bash
npm run dev
```

Abre el enlace que indique Vite para ver la app en el navegador.

## Compilación para producción

```bash
npm run build
```

## Linting

```bash
npm run lint
```

## Estructura del proyecto

- `src/App.jsx` — componente principal de la aplicación
- `src/pages/` — páginas principales: `LandingPage`, `WebinarDetailPage`, `WebinarsHubPage`
- `src/components/` — componentes reutilizables y secciones de la UI
- `src/data/` — contenido de webinars y datos estáticos
- `src/i18n/` — configuración e idiomas para internacionalización
- `src/services/` — lógica de registro y servicios externos
- `src/utils/` — utilidades compartidas

## Notas

Este proyecto está configurado como aplicación privada con `type: module` en `package.json`. Ajusta la configuración de producción y despliegue según tu proveedor final.

## Contribuir

Para contribuir:

1. Haz un fork del repositorio
2. Crea una rama con tu cambio
3. Abre un pull request explicando la mejora
