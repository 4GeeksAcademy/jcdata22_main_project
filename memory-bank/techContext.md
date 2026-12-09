# Tech Context — TrackFlow

## Con qué estoy trabajando
- Trabajo en **GitHub Codespaces**, que es como tener VS Code en el navegador.
  Ya viene configurado con el archivo `.devcontainer` de la plantilla.
- **Python 3.12**: lo voy a usar para la API y para trabajar con datos.
- **Node 22**: para las páginas web.
- **Docker**: para poder correr los servicios en mi entorno.
- **n8n**: para automatizaciones (ya lo usé en el prework).
- **GitHub Copilot** en modo Agent: es el agente que me ayuda a programar.
- Puertos que usa el proyecto: 3000 (web), 8000 (API) y 5678 (n8n).

## Ubicación
La plantilla ya tiene carpetas para todo, así que no hay que crear otras nuevas:
- La página pública va en `uis/website/`.
- La app interna va en `uis/backoffice/`.
- Las APIs van en `services/`, cada una en su propia carpeta y con su README.
- El agente de devoluciones irá en `agents/`.
- Las reglas y skills para Copilot van en `.agents/`.
- La memoria del proyecto está en `memory-bank/`.
## Decisiones 
Seguí las indicaciones de la academia (4Geeks) para la configuración inicial:
- Usé el repo que me creó 4Geeks a partir de la plantilla, en lugar de hacer otro fork.
- Trabajo en GitHub Codespaces con la configuración que ya traía la plantilla.
- Uso GitHub Copilot como agente, con sus instrucciones en `AGENTS.md`.
  Lo probé en un chat nuevo y funcionó.
- Trabajo en una rama y entrego con un PR, sin tocar `main` directamente.
- Respeto las carpetas de la plantilla y no creo carpetas nuevas.
## Consideraciones
- TrackFlow trabaja en **dos países** (Estados Unidos y España), así que cada
  dato tiene que decir de qué país es (`US` o `ES`) y de qué almacén
  (`LAX` en Los Ángeles o `ZAZ` en Zaragoza).
- Cada almacén usa un sistema distinto, y uno de ellos es solo una hoja de
  cálculo. Por eso los datos no siempre vienen en el mismo formato.
- Hay que pensar en **español e inglés**. Voy a empezar con uno, pero
  dejando espacio para el otro.
- El seguimiento de paquetes y la atención tienen que funcionar todo el día,
  todos los días.
- Las contraseñas y claves van en un archivo `.env` y nunca se suben a GitHub.