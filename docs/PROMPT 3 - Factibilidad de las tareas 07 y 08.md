# PROMPT 3 — Evaluación de factibilidad de las TAREA-SISTEMAS-07 y 08 (solo lectura)

**Para:** extensión de Claude en el navegador, sobre el MOM de Motherson Argentina.
**Modo:** solo lectura. No guardar, no modificar, no cargar ni borrar nada en el MOM. No ingresar credenciales.

## Contexto
Planificación definió criterios nuevos para la propuesta de Inyección y de Ensamble (documentos adjuntos: TAREA-SISTEMAS-07 y TAREA-SISTEMAS-08). El MOM ya tiene una automatización armada que funciona bien. **Los criterios no buscan cambiar la estructura, las pantallas ni los flujos existentes**: buscan sumar reglas al cálculo actual. Antes de pasárselos a Sistemas hay que saber qué ya existe, qué es factible y qué podría romper algo que hoy funciona.

## Qué hacer
Para **cada criterio** de las dos tareas, recorrer las pantallas necesarias (Panel, Programación, Maestros, BTS, Simulador, Ensamble, Cobertura) y responder:

1. **¿Ya existe?** Sí / en parte / no, con la pantalla y el campo donde se ve.
2. **¿Es factible?** Qué parte toca: cálculo, datos o pantalla. Qué dato falta hoy para aplicarlo (por ejemplo, máximo de WIP por pieza, tiempo de cambio, consumo por pieza).
3. **¿Qué podría afectar de lo que hoy funciona?** Pantallas, reportes, cálculos o integraciones que dependan de lo mismo.
4. **¿Conviene hacerlo?** Beneficio frente al riesgo, y en qué orden aplicarlo.
5. **¿Se puede activar y desactivar por parámetro?** Si ya hay un lugar de configuración donde pondría.

## Criterios a revisar
- Inyección: dotación necesaria que crea los lugares en el panel (base y extras con franja); mínimo, preaviso y máximo por pieza; corridas hasta el máximo; tirada mínima; cambios sin superposición y tope por turno; franjas de comida y relevo; prioridad por cobertura; previsión más allá del turno; moldes manuales y moldes que siguen la cobertura del cliente; filtro opcional de materia prima; explicación por corrida y ocupación por máquina; estado por proyecto y máquinas habilitadas por molde.
- Ensamble: ajuste de líneas a la dotación cargada; prioridad por cobertura; turno por cliente; estado por cliente o proyecto; sugerencia Ford → GM.

## Formato de respuesta
Una tabla por tarea: criterio | ¿existe? | ¿factible? | riesgo para lo existente | ¿conviene? | dato que falta.
Después, una lista corta de **preguntas para Sistemas** con la forma: «Se propone aplicar X; ¿es posible y qué impacto tendría?». Marcar con «PENDIENTE DE DATOS» lo que no se pueda verificar. No inventar valores ni suponer funciones que no se vean en pantalla.

## Tono
Técnico y neutro. Sin datos personales ni nombres de personas.
