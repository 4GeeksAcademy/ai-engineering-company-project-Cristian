---
name: project-audit
description: Audita cambios del monorepo de NEXONOVA para verificar su alcance, arquitectura, documentación y cumplimiento de las reglas del proyecto, sin modificar archivos.
---

# Project Audit

## Objetivo único

Verificar que los cambios realizados en el monorepo respetan el alcance autorizado, la arquitectura, la documentación y las convenciones del proyecto, y emitir un resultado verificable PASS o FAIL.

Esta skill solo audita. No implementa correcciones, no modifica archivos, no instala dependencias ni realiza commits.

## Cuándo debe utilizarse

Utilizar esta skill al terminar una tarea y antes de entregar sus cambios, cuando se necesite comprobar que:

- Los archivos afectados corresponden al alcance autorizado.
- La arquitectura y las convenciones del repositorio se han respetado.
- La documentación relacionada y el memory-bank siguen siendo coherentes.
- Se han ejecutado las comprobaciones aplicables.

No utilizarla para implementar cambios ni para sustituir una revisión de seguridad, pruebas funcionales u otra auditoría especializada.

## INPUTS

1. **Archivos modificados:** lista de archivos añadidos, modificados o eliminados, si está disponible.
2. **Descripción de los cambios:** resumen del propósito y del resultado esperado.
3. **Área del proyecto afectada:** por ejemplo, `agents/`, `services/`, `uis/`, `data/`, `skills/` u otra área identificada en el repositorio.

Obtener del contexto disponible los datos que falten. No inventar el alcance ni los resultados; marcar como pendiente cualquier dato que no pueda verificarse.

## PROCEDIMIENTO

1. **Establecer el alcance y el estado de trabajo.**
   - Identificar el directorio raíz del repositorio y las instrucciones aplicables.
   - Consultar la lista proporcionada y contrastarla con el estado de Git, incluyendo cambios staged, unstaged y archivos no rastreados.
   - Distinguir los cambios de esta tarea de los cambios preexistentes cuando haya evidencia suficiente. Si no es posible diferenciarlos, documentarlo como pendiente.

2. **Revisar los archivos modificados.**
   - Confirmar que todos los archivos modificados están identificados y revisar sus cambios.
   - Relacionar cada archivo con la descripción de la tarea y el área afectada.
   - Revisar documentación y README directamente relacionados con los componentes afectados.

3. **Comprobar el cumplimiento de `AGENTS.md`.**
   - Consultar los `AGENTS.md` aplicables desde la raíz hasta las carpetas de los archivos afectados.
   - Registrar si no existe un `AGENTS.md` aplicable. No inferir reglas que no estén documentadas.

4. **Comprobar las reglas de `.agents/rules/`.**
   - Leer las reglas aplicables en `.agents/rules/` y contrastar con ellas cada cambio pertinente.
   - Registrar cualquier incumplimiento con la ruta del archivo afectado y evidencia concreta.

5. **Verificar coherencia con `memory-bank/`.**
   - Consultar los documentos pertinentes, incluyendo `projectbrief.md`, `techContext.md` y `progress.md` cuando existan y apliquen.
   - Comprobar la alineación con objetivos, arquitectura, decisiones y estado documentados.
   - Señalar contradicciones o documentación desactualizada; no actualizarla durante la auditoría.

6. **Detectar modificaciones no autorizadas.**
   - Comparar los archivos cambiados con el alcance autorizado para la tarea.
   - Informar de todo archivo fuera de alcance, incluso si parece relacionado.
   - No revertir ni modificar cambios. Si no se puede establecer qué cambios pertenecen a la tarea, dejarlo pendiente y no dar PASS.

7. **Ejecutar las comprobaciones aplicables.**
   - Determinarlas únicamente a partir de scripts, manifiestos y configuración existentes.
   - Ejecutar las comprobaciones pertinentes más pequeñas y registrar el comando y su resultado observado.
   - No inventar comandos ni afirmar resultados no observados. No instalar dependencias ni realizar acciones que modifiquen archivos.
   - Si una comprobación pertinente no puede ejecutarse, registrar cuál falta y el motivo como pendiente.

8. **Emitir el informe.**
   - Enumerar los archivos afectados y las incidencias con evidencia.
   - Incluir recomendaciones concretas, sin aplicar correcciones.
   - Usar exclusivamente **PASS** si se verificaron todos los criterios y no hay incumplimientos; usar **FAIL** si hay incumplimientos o verificaciones requeridas pendientes. Diferenciar claramente un incumplimiento confirmado de una verificación pendiente.

## OUTPUT

Entregar un informe con esta estructura:

```text
Auditoría del proyecto

Área afectada:
Descripción del cambio:
Archivos afectados:
- [ruta] — añadido | modificado | eliminado; autorizado | no autorizado | pendiente

Comprobaciones ejecutadas:
- [comprobación y comando] — PASS | FAIL; evidencia observada

Comprobaciones pendientes:
- [comprobación] — motivo

Incidencias detectadas:
- [severidad] [ruta] — evidencia y regla o criterio incumplido
- Ninguna

Recomendaciones:
- [acción recomendada]
- Ninguna

Resultado de la auditoría: PASS | FAIL
Motivo:
```

No presentar comprobaciones pendientes como aprobadas. Si no hay evidencia suficiente para verificar un criterio, documentarlo como pendiente y el resultado no puede ser PASS.

## CRITERIOS DE ACEPTACIÓN VERIFICABLES

La auditoría solo puede dar **PASS** cuando todos estos criterios se han verificado:

- [ ] Todos los archivos modificados, añadidos o eliminados están identificados.
- [ ] No existen modificaciones fuera del alcance autorizado.
- [ ] Se respetan las instrucciones `AGENTS.md`, las reglas aplicables de `.agents/rules/` y las convenciones pertinentes.
- [ ] Los cambios son coherentes con la documentación y el `memory-bank/` aplicables.
- [ ] Se ejecutaron las comprobaciones pertinentes disponibles, y las no ejecutables están documentadas como pendientes.
- [ ] Las incidencias detectadas están documentadas con archivos y evidencia; si no hay incidencias, se indica explícitamente.
- [ ] El informe termina con un resultado inequívoco **PASS** o **FAIL** y explica el motivo.
- [ ] La auditoría no modificó archivos, no instaló dependencias y no realizó commits.
