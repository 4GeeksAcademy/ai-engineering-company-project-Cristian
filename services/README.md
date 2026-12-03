# `services` folder

`./services` is the canonical location for **all company APIs and backend services**, including background workers when a separate process is justified.

Keep APIs and backend logic under this path; do not create a parallel API/backend structure elsewhere. Each subfolder inside `services/` must correspond to **one specific service** (for example: `admin-api`, `data-processor-worker`) and include its own technical and functional documentation.

- **Main purpose**: to centralize all the backend logic, APIs, and queue consumers that support the company's use cases.
- **Recommendation**: document in this file (or in sub-READMEs) the services you add, their objective, the technology used, and how to run them.

> _Spanish version: [README.es.md](./README.es.md)._
