# VerboVivo en iPhone

1. Abre [VerboVivo](https://verbovivo.vercel.app/) en Safari.
2. Pulsa **Compartir → Añadir a pantalla de inicio**. Activa **Abrir como app web** si aparece y pulsa **Añadir**.
3. Con internet, abre VerboVivo desde el icono nuevo. Espera el aviso de que ya puedes usarlo sin conexión.
4. Cierra la app, activa el modo avión y vuelve a abrirla desde el icono. Prueba una consulta como «Juan 3:16».

El estudio con los textos instalados, el historial y las notas funcionan localmente. Se necesita conexión para la instalación inicial, las actualizaciones, las descargas y los servidores de IA externos. El modelo local es opcional y depende de la memoria disponible.

Safari y la app instalada pueden tener almacenes distintos. Usa siempre el mismo icono, conserva copias de tus estudios y evita borrar los datos del sitio. Los datos no se sincronizan con Android.

Para actualizar, abre la aplicación con conexión, espera a que termine la descarga, cierra todas las ventanas de VerboVivo y vuelve a entrar. Si la conexión se corta durante una actualización, sigue disponible la última versión instalada.

## Compilación

- Vercel ejecuta `npm run build:web` y sirve `dist-web/` en la raíz del dominio. El proceso genera la lista de recursos para uso sin conexión a partir de la propia compilación.
- Capacitor mantiene `npm run build` y `dist/`. No sincronizar `dist-web/` con Android.
- Para probar cambios de la PWA usa un origen HTTPS de prueba. La página desactiva el service worker en `localhost` y `127.0.0.1` durante el desarrollo.
