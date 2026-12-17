# Academia NEXTELCO · revisión

## Entradas

- `/cursos`: catálogo y dos rutas. Desarrollo conserva **Frontend → Backend → Python**; **Git y GitHub** es un complemento independiente. Agentes cubre navegador, delegación, investigación, SEO y campañas.
- `/cursos/frontend`, `/cursos/git-github`, etc.: fichas con objetivo, público, proyecto y temario; sin fechas, precios ni docentes ficticios.
- `/cursos/empresas`: formación a medida; el contacto abre un borrador de correo y no envía nada automáticamente.
- `/cursos/revision`: simulador de matrícula y panel accesibles directamente para revisar. Sin cuentas, datos personales, cobros, correos ni almacenamiento remoto. Al recargar vuelve a empezar. Los datos de ejemplo no afectan el sitio.

Las páginas de Academia están marcadas `noindex, nofollow` hasta aprobar y preparar el lanzamiento. No agregar al sitemap ni enlazar la simulación desde el catálogo público.

## Prueba funcional de la revisión

1. Abre el catálogo en móvil y escritorio. Filtra por desarrollo y agentes; abre Git y GitHub y vuelve al listado. Repite con un curso de agentes y con Para empresas.
2. Abre `/cursos/revision`. Reserva el único cupo de ejemplo; simula un rechazo; reintenta con un pago aprobado. Prueba como otro alumno y entra a la lista de espera.
3. Selecciona Panel de gestión simulado, verifica el estado y descarga el CSV. Cancela la matrícula, comprueba el reembolso ficticio y que se libera el cupo. Prueba cerrar/abrir el grupo y cambiar cupos.
4. Reinicia, reserva y simula vencimiento. La reserva debe caducar y el cupo volver a estar disponible.

```sh
corepack pnpm@10.34.3 install --frozen-lockfile
corepack pnpm@10.34.3 exec tsc --noEmit
node --experimental-strip-types --test src/features/academy/enrollment-model.test.ts
corepack pnpm@10.34.3 build
corepack pnpm@10.34.3 dev
```

## No activar ventas todavía

El panel de revisión es una simulación, **no un panel de administración autenticado**. El contacto abre correo, **no una lista de espera persistente**. Las matrículas reales quedan pendientes de datos comerciales aprobados para el primer grupo (docente, fecha, cupos, precio y política de cambios); almacenamiento, reservas atómicas y acceso del equipo; una pasarela configurada y confirmaciones verificadas; flujo de correo y comprobantes; y revisión de privacidad y Libro de Reclamaciones. No cambiar el dominio de producción ni habilitar el cobro durante la revisión del PR.
