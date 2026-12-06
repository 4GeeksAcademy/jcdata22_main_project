# Changelog - SnackCheck

Aquí anoto los cambios que le fui haciendo al flujo. 

## 1.0.0 - 2026-12-06
- El veredicto ahora sale con formato: emoji, números con colores y el párrafo de la IA.
- Lo devuelvo como texto plano con código 200.
- Renombré los nodos y escribí el README y el registro de pruebas.
- Cambié la respuesta de "falta el código" de 400 a 200, como pedía el enunciado.
- Arreglé el campo `message`, que no tenía nombre y la respuesta salía vacía.

## 0.3.0 - 2026-12-06
- Agregué la IA (Groq) para escribir un párrafo corto.
- El tono cambia según el veredicto: alentador o cauteloso.
- Arreglé un espacio de más en `verdictLevel` que hacía que el tono saliera siempre alentador.

## 0.2.0 - 2026-12-06
- Saco los datos del producto a campos simples.
- Agregué el caso de "datos insuficientes".
- Agregué los semáforos, la puntuación y el veredicto (gana la peor lectura).

## 0.1.0 - 2026-12-05
- Primera versión: webhook, validación del código de barras y consulta a Open Food Facts.
- Respuesta 404 cuando el producto no existe.
