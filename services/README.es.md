# Carpeta `services`

`./services` es la ubicación canónica de **todas las APIs y servicios backend** de la compañía, incluidos los workers cuando se justifique ejecutarlos como procesos separados.

Mantén las APIs y la lógica backend bajo esta ruta; no crees una estructura paralela de APIs o backend en otra ubicación. Cada subcarpeta dentro de `services/` debe corresponder a **un servicio concreto** (por ejemplo `admin-api`, `data-processor-worker`) e incluir su propia documentación técnica y funcional.

- **Propósito principal**: centralizar toda la lógica backend, APIs y consumidores de colas que dan soporte a los casos de uso de la compañía.
- **Recomendación**: documenta en este archivo (o en sub-READMEs) los servicios que vayas añadiendo, su objetivo, tecnología usada y cómo ejecutarlos.
