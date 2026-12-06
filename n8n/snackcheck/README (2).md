# SnackCheck - Verificador nutricional con n8n

Proyecto final del prework de AI Engineering (4Geeks Academy).
Autor: Juan Carlos Pestana

> **Nota:** este flujo lo construí paso a paso con el apoyo de una IA (Claude). Yo armé y probé cada nodo; la IA me guió con las explicaciones, las expresiones y la revisión de errores.

## Propósito

SnackCheck recibe el código de barras de un producto y devuelve un veredicto corto y fácil de leer, como si fuera un amigo que sabe de nutrición en el supermercado. Los datos nutricionales no se inventan: salen de la API gratuita de [Open Food Facts](https://world.openfoodfacts.org).

## Cómo funciona

1. Un `POST` llega al webhook `/nutrition-check` con un cuerpo como `{"barcode":"3017620422003"}`.
2. Se valida que el código venga y que sean solo números (entre 8 y 14 dígitos). según estandares internacionales investigado
3. Se consulta Open Food Facts con ese código.
4. Si el producto existe, se extraen los datos (nombre, marca, Nutri-Score, azúcar, sal, grasa y calorías por 100 g).
5. Si faltan los datos nutricionales, no se clasifica y se avisa.
6. Se aplican las reglas de semáforo:
   - Azúcar: `bajo` (menos de 5 g), `medio` (5 a 22.5 g), `alto` (más de 22.5 g)
   - Sal: `alto` si pasa de 1.5 g
   - Grasa: `alto` si pasa de 17.5 g
7. Se calculan dos lecturas y gana la peor:
   - Conteo de semáforo: 0 altos = saludable, 1 = moderado, 2 o 3 = no saludable
   - Nutri-Score: A o B = saludable, C = moderado, D o E = no saludable
   - Si el Nutri-Score es `unknown`, se usa solo el semáforo.
8. Se calcula la puntuación de preocupación (0 a 3 = cantidad de nutrientes `alto`).
9. Una IA (Groq) escribe un párrafo corto. El tono cambia según el veredicto: alentador para `saludable` y `moderado`, cauteloso para `no saludable`.
10. Se arma el mensaje final: titular con emoji, números con marcador rojo/amarillo/verde y el párrafo.

### Nodos principales

| Nodo | Qué hace |
|---|---|
| `Trigger - Receive Barcode` | Recibe el POST |
| `Validate - Barcode Present` | Revisa que venga el código |
| `Validate - Barcode Numeric 8-14 Digits` | Revisa que sean 8 a 14 dígitos |
| `API Call - Open Food Facts Product` | Consulta la API |
| `Check - Product Found` | Revisa si se encontró el producto |
| `Transform - Extract Flat Fields` | Saca los datos a campos simples |
| `Validate - Nutrition Data Sufficient` | Revisa que haya datos para clasificar |
| `Classify - ...` y `Calculate - Concern Score` | Semáforos, lecturas, veredicto y puntuación |
| `AI - Health Verdict (Adaptive Tone)` | Párrafo con IA |
| `Format - Verdict Message` | Arma el mensaje |
| `Respond - ...` | Devuelven la respuesta |

## Configuración

- Cuenta de n8n Cloud (la mía es de prueba).
- Una credencial de **Groq** (API key) conectada al modelo del nodo de IA. Es la única credencial; Open Food Facts no necesita clave.
- El nodo HTTP Request tiene **Never Error** activado para poder leer el 404 de "producto no encontrado".
- Hay que pulsar **Publish** para que la URL de producción use la última versión.

## Uso

```
POST https://<tu-instancia>.app.n8n.cloud/webhook/nutrition-check
Content-Type: application/json

{"barcode":"3017620422003"}
```

Respuesta (texto plano, código 200):

```
🚫 Nutella: NO SALUDABLE

Azúcar:       🔴 56.3 g
Sal:          🟢 0.107 g
Grasa:        🔴 30.9 g
Nutri-Score:  E

[párrafo amigable escrito por la IA]
```

Marcadores: 🟢 bien, 🟡 medio, 🔴 alto, ⚪ sin dato.

## Manejo de errores

| Caso | Respuesta | Código |
|---|---|---|
| Veredicto normal | Texto plano | 200 |
| Falta el código de barras o cuerpo vacío | JSON que explica el servicio, el campo requerido y un ejemplo | 200 |
| Producto sin datos nutricionales suficientes | JSON con `level: "sin datos"` y un mensaje | 200 |
| Código no numérico o fuera de 8 a 14 dígitos | JSON con el error, lo recibido y un ejemplo | 400 |
| Código que no existe en Open Food Facts | JSON con mensaje amable y un ejemplo | 404 |

Un producto sin datos nunca sale como "saludable" por tener campos vacíos.

## Limitaciones

- Depende de que Open Food Facts tenga el producto y sus datos completos; muchos productos locales no están.
- El veredicto usa los valores por 100 g (o 100 ml) tal como vienen de la API.
- Si faltan azúcar, sal o grasa y no hay Nutri-Score, no se clasifica.
- El párrafo de la IA puede variar entre ejecuciones y el modelo pequeño a veces se equivoca; por eso el prompt incluye el veredicto y el tono ya decididos.
- El código debe enviarse como texto: si se envía como número, se pierden los ceros a la izquierda.


