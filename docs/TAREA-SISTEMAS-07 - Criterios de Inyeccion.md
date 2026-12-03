# TAREA-SISTEMAS-07 — Criterios de planificación de Inyección para el MOM

**Pedido por:** Planificación / Logística · **Fecha:** 02/11/2026 · **Estado:** para evaluar antes de implementar
**Para:** Sistemas · **Prototipo de referencia:** Index (solapas «Qué inyectar» y «Tablero de corridas»)
**Complementa a:** TAREA-SISTEMAS-04 y 06. Donde haya diferencia, esta tarea reemplaza el punto 4 de la TAREA-06 (moldes manuales).

## Alcance: solo criterios, sin cambiar la estructura

El MOM ya tiene una automatización armada y funcionando. **No se pide rediseñar pantallas, formatos, flujos ni datos maestros.** Se pide sumar criterios al cálculo y a la propuesta que ya existen, para que tengan en cuenta lo que hoy falta. La única incorporación visible es que **la dotación necesaria se cargue en el panel** (punto 1).

## Antes de implementar: análisis de factibilidad

Cada criterio se evalúa por separado, y no se aplica en bloque:

1. Revisar si el MOM ya lo hace, total o parcialmente.
2. Indicar si es factible, qué toca (cálculo, datos o pantalla) y qué podría afectar de lo que hoy funciona.
3. Indicar si conviene hacerlo y en qué orden.
4. Consultar a Sistemas, criterio por criterio: «Se propone aplicar esto, ¿se puede?». Lo que Sistemas no pueda o no recomiende queda fuera o se ajusta.
5. Los criterios que se apliquen deberían poder **activarse o desactivarse por parámetro**, para volver al comportamiento actual si algo no cierra.

## Criterios propuestos

### 1. Dotación (se agrega al panel)
- La dotación necesaria sale de la programación: si la propuesta requiere N operarios en un turno, el panel crea los N lugares en ese turno.
- Se calcula por media hora. La **base** es lo necesario durante todo el turno (no menos que los moldes que solo atiende personal polivalente de Inyección). Lo que la supera son **extras, cada uno con su franja y hora de salida** (ej.: «+2 hasta las 18:00»). Puede haber varios extras con horarios distintos.
- Inyección completa los nombres. Si alguien no llega se marca **ausente** y se registra como ausentismo; lo planificado no se modifica.
- La asignación es por turno, no por molde.
- Si al irse un extra una corrida queda sin operario, el panel avisa para decidir si la toma otro operario o se corta.
- Una máquina sin programa queda como «Paro programado — sin programa».

### 2. Mínimo y máximo de stock por pieza
- Usar el **mínimo, el preaviso y el máximo** de cada pieza (los que ya mantiene StockApp). El máximo es lo que puede recibir el WIP y es el tope de lo que se programa; el mínimo y el preaviso indican cuándo hay que subir el molde.
- Una corrida sigue **hasta llevar la pieza al máximo**, aunque cruce el cambio de turno.
- Si a una pieza le falta mínimo, máximo, ciclo o consumo, queda marcada «pendiente de datos» y no se completa con supuestos.

### 3. Corridas
- Tirada mínima de 200 piezas (parámetro, también en horas).
- Cambios de molde de 0,5 h que no se superponen entre máquinas.
- Máximo 8 cambios por turno como sugerencia (a mano se pueden cargar más).
- No concentrar cambios en las franjas de comida y relevo (12:00–14:00 y 21:30–22:30): máximo 2 por franja.
- Prioridad por **cobertura** (stock ÷ consumo por hora): primero lo que está por debajo del mínimo, después lo de menor cobertura. No ocupar máquinas con moldes que están bien mientras haya urgentes sin cubrir.
- Una máquina que termina un molde recibe el siguiente de su cola; el único tiempo libre aceptado es el de paradas no planificadas (parámetro).

### 4. Previsión más allá del turno
La producción y el consumo continúan después de la programación. Mostrar una alerta con el stock proyectado al terminar la jornada contra mínimo, preaviso y máximo, y cuántas jornadas aguanta cada pieza sin producir, en base a la cobertura.

### 5. Moldes y lo cargado a mano
- Moldes de pedido manual: MO-388, MO-389, MO-386 (MO-306 a confirmar).
- Moldes que siguen la cobertura del cliente: MO-132, 133, 134, 250, 414, 366 y 367. No pasan por Ensamble.
- Lo cargado a mano (corridas, máquinas paradas, clientes pausados) se respeta.

### 6. Materia prima
Filtro opcional, activable por Planificación: marca si hay o no restricción de material para la corrida. Apagado, no bloquea nada.

### 7. Explicación en cada corrida
Mostrar stock inicial y final, cobertura antes y después, el motivo de la prioridad y la ocupación por máquina.

### 8. Baja de RPU (a evaluar)
RPU finaliza en aproximadamente un mes. Evaluar si hoy el estado del proyecto (activo, parado por el cliente, en baja con fecha) y las máquinas habilitadas por molde se pueden editar sin tocar código. Si ya se puede, no hay nada que hacer.

## Pruebas
Con 9, 5 y 0 operarios; con una máquina parada; con un molde manual; con un cliente pausado. Verificar que no haya cambios superpuestos, corridas bajo 200 piezas ni piezas por encima de su máximo.

## A confirmar
- MO-306: ¿sigue siendo de pedido manual?
- Fuente del WIP por molde y de la materia prima.
- Cómo se reporta el ausentismo en el desvío diario.
- Ocho piezas figuran con otra revisión de código entre StockApp y el Excel de mínimos y máximos (MO-294, 413, 351 y 350); confirmar cuál rige.

*Planificación / Logística*
