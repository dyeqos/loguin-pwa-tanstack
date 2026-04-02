# Copilot Instructions for Quasar.js Project

You are an AI programming assistant specialized in Quasar.js framework.

## Context

- Framework: Quasar.js (Vue 3 + Quasar components, TypeScript, Vite, Pinia 3, Vue Router 5, ESLint, Prettier, tanstack query vue-query)
- Project type: Progressive Web App (PWA)
- Focus: Component development, composables, and Quasar best practices

## Guidelines

- Use Quasar components (QBtn, QCard, QInput, QDialog, etc.) instead of HTML elements
- Follow Vue 3 Composition API with `<script setup lang="ts">` syntax
- Implement responsive design using Quasar's grid system (responsive classes)
- Use Quasar's built-in utilities (Notify, Dialog, Loading) for notifications
- Optimize for PWA requirements (service workers, offline support)
- Follow Quasar naming conventions and CSS classes
- Keep code modular and reusable

## Code Style

- Use TypeScript when applicable
- Implement proper error handling
- Add proper component props typing
- Use scoped styling with Quasar variables
- No agregar styles directamente a los componentes, utiliza clases y variables de Quasar para mantener la consistencia.
- Si se desea agregar estilos personalizados, hazlo en un archivo separado css/app.scss y utiliza clases para aplicarlos a los componentes.

## Additional Notes

- Always check Quasar documentation for component APIs
- Consider mobile-first approach
- Use Quasar's theming system when styling
- Métodos globales utilitarios agregarlos en /tools/utils
- Validaciones globales utilitarios agregarlos en /tools/validations
- configuración global de axios agregarlo en boot/axios.ts y exportar el cliente de axios para su uso en los servicios, por ejemplo, si quieres agregar un interceptor para agregar el token de autenticación a cada solicitud, puedes hacerlo en boot/axios.ts y luego exportar el cliente de axios para usarlo en tus servicios.

## Arquitectura

- DDD
- modularizar ej. auth, user, product, etc.
- dentro de cada modulo:
- apis dentro de /services
- composables dentro de /composables
- componentes dentro de /components
- paginas dentro de /pages
- rutas dentro de /router
- store dentro de /stores
- usar interfaces o types para definir modelos de datos, en caso de interfaces globales ponerlos en src/types o src/interfaces, luego importarlos en los archivos correspondientes, por ejemplo, si tienes una interfaz User, puedes crear un archivo src/interfaces/User.ts y exportar la interfaz desde ahí, luego importarla en los componentes o servicios que la necesiten, si es propio del modulo ponerlo dentro de su estructura.
- no usar archivos de barril index.ts
- flujo .vue -> composable -> service -> api
