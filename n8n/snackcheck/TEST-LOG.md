# Registro de pruebas - SnackCheck

- **Flujo:** SnackCheck (n8n Cloud, versión de prueba)
- **Endpoint:** `POST /nutrition-check` (herramienta de pruebas: Hoppscotch)
- **Fecha de las pruebas:** 2026-12-06
- **Probado por:** Juan Carlos Pestana (con apoyo de una IA para armar el flujo)

Leyenda: ✅ pasó · ⏳ pendiente de ejecutar

## 1. Pruebas funcionales (código válido → veredicto)

| ID | Entrada (`barcode`) | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| TC-001 | `3017620422003` (Nutella) | 200, texto plano, NO SALUDABLE (azúcar y grasa altos, Nutri-Score E), tono cauteloso | Se cumplió. Azúcar 🔴 56.3 g, sal 🟢 0.107 g, grasa 🔴 30.9 g | ✅ |
| TC-002 | `5449000000996` (Coca-Cola) | 200, NO SALUDABLE: el semáforo da saludable pero el Nutri-Score E gana (gana la peor lectura) | Se cumplió. Azúcar 🟡 10.9 g, sal y grasa 🟢, párrafo cauteloso | ✅ |
| TC-003 | `4008713713411` (copos de avena) | 200, SALUDABLE (Nutri-Score A), tono alentador | Se cumplió. Azúcar 🟢 0.7 g, sal 🟢 0.02 g, grasa 🟢 7 g | ✅ |
| TC-004 | `7592109001253` (pan de sandwich 9 granos, producto de mi casa) | 200, SALUDABLE usando solo el semáforo porque el Nutri-Score es `unknown` | Se cumplió. Azúcar 🟢 4 g, sal 🟢 0.43 g, grasa 🟢 2 g | ✅ |
| TC-005 | Producto con Nutri-Score `c` o un solo nutriente alto | 200, MODERADO, tono alentador | No ejecutada todavía | ⏳ |

## 2. Pruebas de integración (servicios externos en vivo)

| ID | Qué se prueba | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| TC-006 | Llamada real a Open Food Facts | `status: 1` y los campos `product_name`, `brands`, `nutriscore_grade`, `nutriments` (incluido `energy-kcal_100g` con corchetes) | Los datos de TC-001 a TC-004 salieron de la API en vivo | ✅ |
| TC-007 | Llamada real al modelo de Groq | Párrafo corto con los datos reales y tono según el veredicto | Tono cauteloso en TC-001/TC-002 y alentador en TC-003/TC-004 | ✅ |

## 3. Pruebas de error

| ID | Entrada | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|---|
| TC-008 | `{}` (cuerpo vacío) | 200, JSON que explica el servicio, el campo requerido y un ejemplo | Se cumplió | ✅ |
| TC-009 | `{"barcode":"abc"}` (mal formado) | 400, JSON con el error, lo recibido y un ejemplo | Se cumplió | ✅ |
| TC-010 | `{"barcode":"00000000"}` (código desconocido) | 404, JSON amable con un ejemplo válido | Se cumplió | ✅ |
| TC-011 | Código de un producto sin datos de nutrición (Frito Lay Raquety Picante) | 200, JSON `level: "sin datos"`; nunca "saludable" | Se cumplió | ✅ |
| TC-012 | `{"barcode":""}` (código vacío) | Igual que TC-008 | No ejecutada todavía | ⏳ |


