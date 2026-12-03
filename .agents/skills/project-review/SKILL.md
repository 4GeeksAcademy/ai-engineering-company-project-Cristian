---
name: project-review
description: Revisa cambios del monorepo de NEXONOVA antes de preparar un commit, comprobando alcance, arquitectura, calidad, seguridad y verificaciones disponibles.
---

# Project Review

## Objetivo único

Revisar los archivos modificados o añadidos antes de preparar un commit y producir un informe reproducible que detecte incumplimientos de arquitectura, errores potenciales, problemas de seguridad y de calidad sin modificar código ni crear commits.

Esta skill no implementa correcciones ni realiza cambios en el proyecto.

## Cuándo debe ejecutarse

Ejecutar esta skill:

- Antes de preparar o presentar un commit.
- Cuando se haya completado un cambio en el monorepo.
- Cuando otro agente solicite una revisión previa a entrega.
- Cuando se quiera comprobar si las verificaciones disponibles cubren el cambio.

No utilizar esta skill para implementar código, corregir errores ni ejecutar commits.

## Entradas

La skill necesita recibir o obtener:

1. **Archivos modificados o añadidos:** lista proporcionada por la persona o agente, o identificada mediante el estado de Git.
2. **Descripción del cambio:** resumen de qué se modificó.
3. **Objetivo funcional:** resultado esperado y necesidad de negocio.
4. **Contexto técnico y arquitectónico:** `BRIEFING.md`, `memory-bank/projectbrief.md`, `memory-bank/techContext.md`, `memory-bank/progress.md`, `.agents/rules/development-rules.md`, y los README de las carpetas impactadas.
5. **Comprobaciones disponibles:** archivos de configuración y scripts comprobados en el repositorio, como manifiestos de paquete, configuración de test, lint, build o Docker.

Si falta una entrada textual, no inventarla. Intentar obtenerla del contexto disponible; si no puede determinarse sin ambigüedad, registrarla como BLOQUEADO.

## Archivos de contexto obligatorios

Antes de revisar:

1. Consultar `BRIEFING.md` para respetar el contexto de NEXONOVA.
2. Consultar `memory-bank/projectbrief.md`.
3. Consultar `memory-bank/techContext.md`.
4. Consultar `memory-bank/progress.md`.
5. Consultar `.agents/rules/development-rules.md`.
6. Consultar `AGENTS.md` si existe. Si no existe, dejarlo explícito en el informe.

## Procedimiento

### PASO 1. Leer el contexto del negocio y las restricciones técnicas

- Identificar el área de NEXONOVA afectada y su objetivo funcional.
- Verificar que el cambio se alinea con el proyecto NEXONOVA y no introduce otra empresa o alcance ajeno.
- Leer las convenciones del monorepo y el contexto técnico disponible.
- Consultar los README de las carpetas que contendrán o contienen los cambios.

### PASO 2. Identificar los archivos modificados y analizar el alcance

- Obtener el estado de Git o la lista de archivos proporcionada.
- Diferenciar archivos añadidos, modificados, eliminados y fuera del alcance.
- Revisar únicamente el cambio solicitado y sus dependencias directas.
- Resumir qué responsabilidad de negocio y técnica cubre cada archivo.

### PASO 3. Comprobar arquitectura y convenciones

- Verificar que las interfaces estén en `uis/`.
- Verificar que las APIs y la lógica de servidor estén en `services/`.
- Verificar que los datos crudos, pipelines y evaluaciones estén en `data/`.
- Verificar que los agentes tengan una subcarpeta propia en `agents/`.
- Verificar que las capacidades reutilizables estén en `skills/`.
- Verificar que las integraciones MCP estén en `mcps/`.
- Verificar que las automatizaciones estén en `workflows/`.
- Verificar que las bibliotecas compartidas estén en `packages/`.
- Verificar que los recursos compartidos pequeños estén en `shared/`.
- Comprobar que no se hayan creado carpetas paralelas ni arquitecturas duplicadas.
- Comprobar que la documentación acompañe componentes nuevos y que no haya cambios ajenos.

### PASO 4. Revisar errores, dependencias, seguridad y calidad

Aplicar una revisión proporcional al alcance:

- Errores de sintaxis, tipos, lógica, entradas, estados vacíos y fallos.
- Dependencias añadidas o ausentes y compatibilidad con la estructura existente.
- Secretos, credenciales, PII, autorización y separación de datos.
- Logging sin datos personales innecesarios.
- Trazabilidad y explicabilidad para IA, RAG, scoring y recomendaciones.
- Accesibilidad y estados de interfaz cuando haya cambios de UI.
- Observabilidad, métricas y alertas cuando el alcance las requiera.
- Evaluaciones y pruebas necesarias para cambios introducidos.

No aprobar una vulnerabilidad obvia, una pérdida de datos, una exposición de secretos o un incumplimiento arquitectónico obligatorio.

### PASO 5. Ejecutar únicamente comprobaciones reales

- Antes de ejecutar un comando, localizar su manifiesto o script en el repositorio.
- Ejecutar solo lint, tests, build, validaciones de formato o scripts que realmente existan.
- No asumir que FastAPI, Python, Node, pnpm, pytest, npm, Docker Compose o un framework concreto están configurados.
- No inventar rutas ni nombres de comandos.
- Registrar como PENDIENTE o BLOQUEADO cualquier comprobación necesaria que no exista o no pueda ejecutarse.
- No modificar el proyecto como efecto de una comprobación.

Para la plantilla actual, comprobar primero la existencia de manifiestos y scripts; el único manifiesto confirmado es `packages/shared/package.json`, y declara un conjunto vacío de scripts. El repositorio no ha mostrado actualmente un gestor global, tests configurados ni scripts raíz.

### PASO 6. Clasificar el informe

Clasificar cada hallazgo exactamente en una sección:

- **CRÍTICOS:** vulnerabilidades, exposición de secretos, pérdida o corrupción de datos, errores que impidan el objetivo, incumplimientos obligatorios o cambios fuera del alcance.
- **IMPORTANTES:** problemas que pueden causar fallos recurrentes, romper contratos, afectar seguridad o calidad o incumplir arquitectura.
- **MENORES:** problemas localizados de formato, consistencia, documentación o mantenibilidad sin fallo inmediato.
- **OBSERVACIONES:** contexto, mejoras opcionales o comprobaciones pendientes sin incumplimiento demostrable.

Incluir para cada hallazgo, cuando exista, la ruta y una descripción verificable.

### PASO 7. Emitir el resultado final

- **APROBADO:** no existen problemas críticos ni importantes, y todos los criterios obligatorios aplicables han sido verificados.
- **RECHAZADO:** existe al menos un problema crítico o importante, o algún criterio obligatorio no se cumple.
- **BLOQUEADO:** una comprobación necesaria no puede ejecutarse o falta información esencial para completar la revisión.

Si hay bloqueos parciales y hallazgos críticos o importantes, emitir **RECHAZADO**.

## Resultado esperado

Emitir un informe textual con esta estructura:

```text
Revisión de cambios

Contexto:
- Archivos revisados:
- Objetivo funcional:
- Archivos de contexto consultados:
- Alcance:

Comprobaciones realizadas:
- Comprobación; resultado; evidencia

Comprobaciones pendientes o no disponibles:
- Comprobación; motivo

CRÍTICOS:
- Ninguno / hallazgo

IMPORTANTES:
- Ninguno / hallazgo

MENORES:
- Ninguno / hallazgo

OBSERVACIONES:
- Ninguna / observación

Resultado final: APROBADO | RECHAZADO | BLOQUEADO
Motivo:
```

## Criterios de aceptación

La review se considera correcta solo si se verifican todos los elementos aplicables:

- [ ] Existe exactamente en `.agents/skills/project-review/SKILL.md`.
- [ ] El archivo comienza con frontmatter YAML válido que contiene `name: project-review` y una `description`.
- [ ] El objetivo único está definido y no incluye implementación ni commit.
- [ ] Los cinco inputs requeridos están documentados.
- [ ] Se define cuándo ejecutar la skill.
- [ ] Se documenta explícitamente cómo consultar `BRIEFING.md`, el memory-bank y los README relevantes.
- [ ] Los siete pasos están definidos en orden reproducible.
- [ ] Las comprobaciones se descubren desde archivos reales y no se inventan comandos.
- [ ] Los hallazgos se clasifican en CRÍTICOS, IMPORTANTES, MENORES y OBSERVACIONES.
- [ ] Existe una regla inequívoca de APROBADO, RECHAZADO y BLOQUEADO.
- [ ] El informe contiene contexto, comprobaciones realizadas, pendientes y resultado final.
- [ ] La revisión no modifica archivos ni realiza commits.
- [ ] Las tecnologías mencionadas coinciden con las verificadas en el repositorio.
- [ ] Los criterios propios de la skill pueden comprobarse mediante lectura del archivo y una ejecución de revisión.

## Reutilización

GitHub Copilot y otros agentes compatibles pueden cargar esta skill desde su ruta Agent Skills y invocarla proporcionando los cinco inputs. Los agentes deben seguir el procedimiento completo y sustituir los datos de una revisión por los del cambio actual.

Esta skill es reusable sin cambios para revisiones posteriores siempre que el repositorio conserve su estructura; ante cambios en herramientas o arquitectura, actualizar primero los archivos de contexto y el texto de esta skill.
