# Tech Context

## Estado actual del repositorio

El proyecto es un monorepo iniciado como plantilla transversal de 4Geeks Academy. Actualmente proporciona la estructura base y documentación de carpetas, pero no contiene aplicaciones ejecutables ni un gestor de tareas global configurado.

El contexto asignado a este proyecto es NEXONOVA. `CONTEXT.md` continúa siendo el placeholder de la plantilla y debe sustituirse o mantener sincronizado con la información de `BRIEFING.md` y este memory-bank.

## Organización técnica

- `./uis/website`: web pública de NEXONOVA.
- `./uis/backoffice`: aplicación interna para operaciones de NEXONOVA.
- `./services`: APIs y backend centralizado (FastAPI como referencia del proyecto), con workers separados solo cuando estén justificados.
- `data/`: datos crudos, pipelines, datos procesados y evaluaciones.
- `agents/`: agentes autónomos o semiautomáticos.
- `skills/`: capacidades reutilizables de agentes.
- `mcps/`: servidores Model Context Protocol.
- `workflows/`: automatización y orquestación.
- `packages/`: bibliotecas compartidas.
- `shared/`: esquemas, plantillas y recursos reutilizables.
- `docs/`: arquitectura y decisiones transversales.
- `infra/`: Docker, despliegue y configuración de infraestructura.
- `scripts/`: automatizaciones pequeñas.
- `internal/`: herramientas internas con mayor estructura.

Las rutas `uis/website` y `uis/backoffice` son destinos arquitectónicos documentados; sus carpetas de aplicación no existen todavía en el repositorio. No crear aplicaciones ni estructuras paralelas sin una tarea autorizada. Los README de `uis/` documentan estos destinos mientras no existan README específicos de cada aplicación.

## Stack tecnológico esperado

Las tecnologías concretas de cada entrega pueden evolucionar, pero las siguientes son las referencias principales del proyecto:

- **Backend:** Python y FastAPI.
- **Frontend:** aplicaciones web modernas dentro de `uis/`.
- **Datos:** pipelines ETL/ELT, almacenamiento relacional o documental según el caso de uso.
- **IA:** LLM, embeddings, RAG, scoring/ranking y sistemas de recomendación.
- **Integraciones:** HubSpot, Zendesk Legacy, Google Workspace y ATS interno.
- **Automatización:** flujos n8n u orquestadores equivalentes.
- **Infraestructura:** Docker y configuración de despliegue dentro de `infra/`.
- **Observabilidad:** métricas, logging centralizado y alertas.

No se ha definido aún una única base de datos, proveedor de LLM, framework de agentes ni herramienta de visualización. Estas decisiones deben justificarse y registrarse antes de implementarlas.

## Convenciones previstas

- Colocar cada interfaz humana en `uis/`.
- Colocar API y lógica de larga ejecución en `services/`.
- Colocar movimientos y transformaciones de datos en `data/pipelines/`.
- Colocar agentes concretos en una subcarpeta propia dentro de `agents/`.
- Reutilizar tipos y contratos en `packages/shared/`.
- Documentar toda aplicación, servicio, agente o pipeline nuevo con su propio README.
- Mantener los esquemas de datos y las decisiones arquitectónicas fuera de la lógica duplicada.

## Fuentes técnicas de datos

- **HubSpot:** CRM y oportunidades comerciales.
- **Zendesk Legacy:** tickets y atención al cliente.
- **Google Workspace:** comunicaciones, formularios y hojas de cálculo.
- **ATS interno:** procesos de selección y datos de candidatos.
- **Excel y documentos compartidos:** sistemas heredados que deben migrarse o integrarse con trazabilidad.

## Requisitos transversales

- Autenticación y autorización por rol según sea aplicable.
- Separación adecuada de datos de clientes, empleados y candidatos.
- PII y datos sensibles manejados conforme a privacidad y minimización.
- Logs sin secretos ni datos personales innecesarios.
- Evaluaciones para RAG, scoring, recomendación y agentes.
- Trazabilidad de entradas, decisiones y respuestas generadas.
- Alertas de SLA y degradación operativa.
- APIs y datos preparados para tableros en tiempo real.

## Dependencias de implementación

No existe todavía una configuración global de ejecución. Antes de incorporar aplicaciones:

1. Crear un único contrato de datos compartido.
2. Definir autenticación y roles.
3. Seleccionar almacenamiento de datos y proveedor de IA.
4. Configurar Docker Compose local.
5. Establecer telemetría y logging desde el inicio.
6. Añadir pruebas y conjuntos de evaluación para flujos de IA.
