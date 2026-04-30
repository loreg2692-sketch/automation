# Sign In E2E automation (Cucumber + Playwright + TypeScript)

Ubicacion del proyecto: C:\ProyectoPrueba\automatizacion-signin

## Stack

- Node.js 20+
- TypeScript 5 + ts-node
- Playwright 1.59 (Chromium)
- Cucumber 12 (Gherkin ES)

## Primer uso

1. npm install
2. npx playwright install chromium

## Demo local (sin SUT)

Levanta la pagina estatica de prueba:

```
npm run serve:test-app
```

Abre BASE_URL por defecto: http://127.0.0.1:4173/login.html

Con el servidor ya arriba:

```
npm run test:p0
```

## CI rapido sin app externa

```
npm run test:ci
```

El script scripts/run-ci.cjs arranca http-server, espera HTTP 200 y ejecuta Cucumber @p0.

Contra staging: define BASE_URL (.env), ajusta selectores si la UI cambia etiquetas/accesibilidad.

## Documentacion fuente

- C:\ProyectoPrueba\Documentacion\documento_funcional_signin.md
- C:\ProyectoPrueba\Documentacion\test_plan_signin.md
- C:\ProyectoPrueba\Documentacion\features_signin.feature (este repo incluye un feature minimo ejecutable).

## Notas

Evita editar este proyecto desde herramientas que guarden package.json/ts como UTF-16; npm requiere JSON UTF-8.
Puerto CI: scripts/run-ci.cjs usa un puerto libre efimero si no definis E2E_HTTP_PORT. Para fijarlo: E2E_HTTP_PORT=4173 npm run test:ci
