# Development Rules

## Objetivo

Mantener los cambios del monorepo NEXONOVA dentro del alcance autorizado y coherentes con su arquitectura, documentación, privacidad y convenciones de desarrollo.

## Alcance de aplicación

Estas reglas aplican a todo el desarrollo del proyecto NEXONOVA dentro de este monorepo.

## Cuándo debe aplicarse

Aplicar estas reglas al iniciar cualquier tarea, al modificar documentación o archivos del proyecto, al ejecutar comprobaciones y antes de preparar cada commit.

## Comportamiento obligatorio del agente

- Leer `BRIEFING.md`, los documentos aplicables de `memory-bank/`, este archivo y los README de las áreas afectadas antes de tomar decisiones o editar.
- Identificar el alcance autorizado y revisar el estado de Git antes de cambiar archivos; no modificar archivos ajenos a la tarea.
- Seguir los pasos previos a cada commit definidos en `AGENTS.md`; no crear commits sin autorización explícita.
- Ejecutar únicamente comprobaciones existentes y pertinentes. Informar los resultados observados y marcar como pendientes las comprobaciones que no puedan ejecutarse.
- No instalar dependencias, ni cambiar configuraciones, manifiestos, archivos de entorno o decisiones técnicas sin autorización explícita.
- No añadir, eliminar, renombrar o mover archivos o carpetas fuera del alcance autorizado.

## Fuente de verdad

- Usar `BRIEFING.md` como contexto completo de empresa.
- Mantener `CONTEXT.md` alineado con NEXONOVA.
- Consultar `memory-bank/projectbrief.md` para objetivos y entregables.
- Consultar `memory-bank/techContext.md` antes de tomar decisiones técnicas.
- Actualizar `memory-bank/progress.md` al cerrar cambios relevantes o hitos.

## Organización del monorepo

- Colocar la web pública de NEXONOVA en `./uis/website`.
- Colocar la aplicación interna de NEXONOVA en `./uis/backoffice`.
- Colocar APIs y backend en `./services`; mantener allí la lógica de servidor y los workers justificados.
- No crear estructuras paralelas para webs, backoffice o APIs.
- Colocar datos crudos, pipelines y evaluaciones en `data/`.
- Colocar agentes en subcarpetas de `agents/`.
- Colocar capacidades reutilizables en `skills/`.
- Colocar integraciones MCP en `mcps/`.
- Colocar automatizaciones y orquestación en `workflows/`.
- Colocar bibliotecas compartidas en `packages/`.
- Colocar recursos pequeños compartidos en `shared/`.
- Colocar arquitectura e infraestructura en `docs/` e `infra/`.
- Colocar scripts puntuales en `scripts/` y herramientas robustas en `internal/`.

## Implementación

- Seguir patrones existentes; no introducir una arquitectura paralela sin una necesidad justificada.
- Mantener cambios pequeños, completos y centrados en el requisito.
- Evitar duplicar datos, tipos, contratos y lógica entre carpetas.
- Extraer solo comportamientos realmente compartidos.
- Añadir documentación cuando se cree un componente nuevo.
- No editar archivos ajenos al cambio solicitado.
- No crear dependencias nuevas hasta que sean necesarias y estén documentadas.

## Backend

- Usar una API FastAPI centralizada salvo que una separación esté claramente justificada.
- Mantener routers y lógica de dominio organizados por responsabilidad.
- Validar entradas y devolver errores con códigos HTTP adecuados.
- No registrar secretos, tokens ni datos personales innecesarios.
- Diseñar endpoints pensando en autenticación, autorización y trazabilidad.

## Datos e IA

- Separar datos crudos, procesados y artefactos de evaluación.
- Documentar origen, formato, licencias y reglas de PII de cada dataset.
- Hacer mínimos los conjuntos de datos personales y evitar almacenarlos sin necesidad.
- Añadir pruebas o conjuntos golden para RAG, scoring, recomendación y agentes.
- Hacer explicables los rankings y recomendaciones donde exista decisión de negocio.
- Verificar que las respuestas indiquen cuándo no existe suficiente evidencia.
- Diseñar fallbacks seguros ante indisponibilidad o baja calidad del modelo.

## Frontend

- Mantener interfaces accesibles y responsivas.
- Reutilizar componentes y estilos compartidos cuando existan.
- Mostrar estados de carga, vacío, error y éxito.
- Evitar exponer datos sensibles en URLs, logs o almacenamiento del navegador.

## Seguridad y privacidad

- Aplicar mínimo privilegio y control por roles.
- Separar datos de clientes, empleados y candidatos.
- No incluir credenciales en código, documentación o datos de prueba.
- Sanitizar logs y outputs.
- Validar permisos en el servidor, no solo en la interfaz.
- Considerar retención, eliminación y trazabilidad de datos personales.

## Observabilidad

- Añadir logs estructurados sin información personal innecesaria.
- Emitir métricas para operaciones críticas y degradación de servicios.
- Registrar fallos de integraciones externas y flujos de IA.
- Configurar alertas para SLA, errores y umbrales estratégicos.

## Calidad

- Ejecutar la prueba más pequeña que cubra el cambio antes de ampliar la validación.
- Añadir pruebas para comportamiento nuevo o corregido.
- No afirmar que una prueba pasa sin haberla ejecutado.
- Revisar tipos y errores antes de finalizar.
- Mantener nombres, formatos y documentación consistentes.

## Git y entregables

- Trabajar sobre cambios coherentes y verificables.
- No revertir cambios ajenos.
- No incluir artefactos temporales, cachés o secretos.
- Mantener la documentación directamente relacionada con cada cambio.
- Registrar únicamente hechos verificables en el progreso del proyecto.
