# AGENTS.md

Instrucciones para cualquier agente de IA que trabaje en este repositorio.
La empresa es **TrackFlow** (logística de última milla en Estados Unidos y España).

## 1. Qué leer al empezar cada sesión

Antes de hacer cualquier cosa, lee en este orden:

1. `BRIEFING.md` → qué es TrackFlow.
2. `memory-bank/projectbrief.md` → qué estamos construyendo y por qué.
3. `memory-bank/techContext.md` → herramientas, carpetas, decisiones y restricciones.
4. `memory-bank/progress.md` → qué está hecho y qué sigue.
5. Las reglas de `.agents/rules/`.

Si algo de la memoria no coincide con lo que ves en el código, avísame antes de seguir.

## 2. Pasos obligatorios antes de cada commit

Sigue estos pasos en orden. Si uno falla, no hagas el commit.

1. **Revisa la rama:** comprueba en la barra de abajo a la izquierda que la
   rama no es `main`. Si es `main`, crea una rama nueva antes de seguir.
2. **Revisa las carpetas:** cada archivo nuevo debe estar en la carpeta
   correcta según `techContext.md` y el README de esa carpeta.
3. **Revisa que no haya secretos:** en el panel de Control de código fuente,
   mira la lista de archivos cambiados y comprueba que no hay ningún `.env`
   ni ninguna clave.
4. **Prueba el código:** si hay tests, ejecútalos y deben pasar.
5. **Actualiza la memoria:** mueve lo terminado a "Lo que ya hice" en
   `memory-bank/progress.md` y actualiza "Lo que sigue".
6. **Muéstrame un resumen** de los cambios y espera mi confirmación.
7. **Haz el commit** con un mensaje claro en español que diga qué cambió.
   Ejemplo: `Añade regla de estructura de carpetas`.

#### 3. Lo que NO puedes modificar sin preguntarme

- `BRIEFING.md` → es el documento oficial de 4Geeks.
- `company-choice.md` → es mi elección de empresa.
- `.devcontainer/` → si cambia, se rompe el entorno de Codespaces.
- `.gitignore` → protege los secretos.
- `memory-bank/projectbrief.md` → el objetivo del proyecto solo lo cambio yo.
- La rama `main` → nunca hagas commit ni push directo.

## 4. Reglas generales
- No inventes datos de TrackFlow. Si falta algo, pregúntame.
- No crees carpetas nuevas en la raíz. Usa las de la plantilla.
- No borres archivos sin preguntarme.
