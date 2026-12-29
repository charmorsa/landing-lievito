# Corrección de Lievito — 29 de diciembre de 2026

La Action fallaba en la comprobación de la publicación con `fetch failed`. Al revisar el repositorio se encontró una redirección de la dirección principal hacia sí misma:

```text
lievito-pasteleria.cjherrera-trabajo.workers.dev
    → lievito-pasteleria.cjherrera-trabajo.workers.dev
    → ...
```

Una petición pública devolvía HTTP 301 con `Location` igual a la URL solicitada. El cliente agotaba el límite de redirecciones y no podía verificar `deployment.json`.

## Qué se cambió

1. Se eliminó esa redirección de `worker.js`. El dominio principal ahora sirve directamente los archivos de `env.ASSETS`.
2. Se conservó `workers_dev: true` en `wrangler.json`. Ese campo habilita la dirección asignada por Cloudflare.
3. Se eliminó la entrada `routes` que trataba `workers.dev` como un dominio personalizado.
4. Se declaró la URL principal una sola vez en `vars.SITE_URL`, conservando la dirección que ya utilizan el canonical, sitemap y robots.
5. Los scripts de build y verificación leen `config.vars.SITE_URL` en lugar de buscar un dominio personalizado en `routes`.
6. El verificador identifica su cliente HTTP con un User-Agent propio y muestra la causa de los errores de conexión, cuando está disponible.

## Para repetir en otra landing

Si usás su dirección `workers.dev` como principal, conservá `workers_dev: true`, configurá `vars.SITE_URL` con esa dirección y serví sus archivos directamente. No la redirijas hacia sí misma ni la declares como `custom_domain: true`.

Si usás un dominio propio, como `info.falta1.net`, configurá ese dominio como ruta personalizada y usalo como `SITE_URL`. Solo corresponde una redirección cuando la dirección de origen y la dirección de destino son diferentes.

Después de guardar los cambios, subí un commit nuevo a `main`. Cloudflare publicará el commit y la Action comprobará esa publicación antes de crear su release. Un reintento de una ejecución antigua conserva el código del commit antiguo.
