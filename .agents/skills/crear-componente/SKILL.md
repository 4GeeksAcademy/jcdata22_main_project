# Skill: crear un componente nuevo

## Objetivo

Crear una app o un servicio de TrackFlow en la carpeta correcta, con su README.

## Inputs

- `nombre`: nombre corto con guiones. Ejemplo: `returns-api`.
- `tipo`: `website`, `backoffice` o `servicio`.
- `departamento`: área de TrackFlow que lo usa. Ejemplo: Logística Inversa.

## Pasos

1. Si es `website`, va en `uis/website/`. Si es `backoffice`, en `uis/backoffice/`.
   Si es `servicio`, en `services/<nombre>/`.
2. Crear un `README.md` dentro que diga qué es y qué departamento lo usa.
3. Anotarlo en `memory-bank/progress.md`.

## Criterios de aceptación

- [ ] La carpeta está en `uis/` o en `services/`.
- [ ] Tiene un `README.md`.
- [ ] El `README.md` nombra el departamento de TrackFlow.
- [ ] Aparece en `memory-bank/progress.md`.
