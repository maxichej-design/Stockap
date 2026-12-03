# TAREA-SISTEMAS-08 — Criterios de planificación de Ensamble para el MOM

**Pedido por:** Planificación / Logística · **Fecha:** 02/11/2026 · **Estado:** para evaluar antes de implementar
**Para:** Sistemas · **Prototipo de referencia:** Index (solapas «Plan de la semana», «Cobertura → líneas» y «Dotación de Ensamble»)
**Complementa a:** TAREA-SISTEMAS-02, 05 y 06 (punto 9). Se entrega junto con la TAREA-SISTEMAS-07 (Inyección).

## Alcance: solo criterios, sin cambiar la estructura

Ensamble ya funciona en el MOM (carga de dotación y simulación de activación). **No se pide rediseñar pantallas, formatos ni flujos.** Se pide aplicar criterios sobre lo que ya existe: con la dotación cargada, el MOM sugiere qué líneas activar. Es más simple que Inyección: se carga la dotación y se activan líneas hasta completarla. Ejemplo: con 18 operarios cargados, se activan líneas hasta cubrir esos 18.

## Antes de implementar: análisis de factibilidad

1. Revisar qué de lo siguiente el MOM ya hace.
2. Indicar si es factible, qué toca y qué podría afectar de lo que hoy funciona.
3. Consultar a Sistemas, criterio por criterio: «Se propone aplicar esto, ¿se puede?». Lo que no se pueda o no convenga queda fuera o se ajusta.
4. Cada criterio aplicado debería poder activarse o desactivarse por parámetro.

## Criterios propuestos

1. **Dotación:** nunca se activan más líneas que la dotación cargada por turno. Se informa si sobra o falta gente.
2. **Cobertura:** primero las líneas con menos días de cobertura.
3. **Turno por cliente** (editable):

| Cliente / línea | Turno |
|---|---|
| GM — door panel trasera | Mañana, sin excepción |
| GM — resto | Mañana o tarde (objetivo: mañana) |
| RPU — door panel | Tarde |
| IP (3 personas) | Tarde, según si hay que fragilizar |
| X67 | Siempre mañana |
| Ford (incluye Switch) | Todos los días; **es la prioridad** (12 personas fijas) |

4. **Estado por cliente o proyecto:** activo, parado por el cliente (P21 hoy; no es una baja) o en baja con fecha (RPU, aproximadamente en un mes). A evaluar si hoy se edita sin tocar datos maestros.
5. **Ford a GM:** si Ford tiene cubierto el día siguiente, se **sugiere** detener una o dos manos de la tarde y usar esa dotación en una línea de GM (sidewall, portón, pilares), indicando cuándo se recupera Ford. Solo sugiere; Planificación acepta o descarta.
6. **Lo cargado a mano se respeta.**

## Resultado esperado
Por día y turno, la lista de líneas a activar con su dotación y el motivo (cobertura, cliente, turno), y el plan de lunes a viernes con la misma lógica.

## Pruebas
Con la dotación cargada; con una dotación menor; con una línea parada por el cliente; con Ford cubierto el día siguiente. Ningún turno debe superar la dotación.

## A confirmar
- Reparto de los 18 operarios por turno (12 fijos de Ford/Switch).
- Líneas de GM que reciben la dotación de Ford y cuántas manos se pueden detener.
- Fecha de baja de RPU y dotación posterior a las vacaciones.
- Fecha de reactivación de P21.

*Planificación / Logística*
