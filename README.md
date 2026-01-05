# 🧪 Prueba Técnica – Evaluación de Empleabilidad  

**Stack:** TypeScript + Next.js 15  
**API:** Rick and Morty (https://rickandmortyapi.com)  

---

## 📝 Reporte de Cambios y Refactorización

He completado la refactorización del proyecto, abordando los problemas de lógica, tipado y arquitectura. A continuación, detallo los cambios realizados y las decisiones técnicas tomadas.

### 1️⃣ Limpieza y Estructura
- **Vistas Eliminadas**: Se eliminaron las carpetas y archivos innecesarios (`src/app/home`, `src/app/login`, `src/app/register`) para simplificar el proyecto.
- **Componentes Consolidados**: Se eliminó la carpeta duplicada `src/components`, centralizando todos los componentes reutilizables en `src/app/components`.
- **Archivos Sin Uso**: Se eliminaron archivos muertos como `Sidebar.tsx`, `Avatar.tsx` y `helpers.ts` que no se utilizaban en ninguna parte.

### 2️⃣ Arquitectura de Componentes
- **Dashboard como Principal**: `src/app/dashboard/page.tsx` es ahora el núcleo de la aplicación, manejando el estado y la renderización.
- **DataCard**: Se creó el componente `DataCard` para mostrar estadísticas dinámicas, recibiendo props tipadas y usando Tailwind CSS.
- **Filters**: Se extrajo la lógica de búsqueda y filtrado al componente `Filters`, mejorando la modularidad y legibilidad del Dashboard.
- **Card**: Se refactorizó el componente `Card` para usar Tailwind CSS y aceptar props de `status` y `species`.

### 3️⃣ Consumo de API y Tipado
- **Servicio Centralizado**: Se refactorizó `src/services/api.ts` para ser la única fuente de datos.
- **Tipado Fuerte**: 
  - La función `getCharacters` retorna `Promise<Character[]>`.
  - Se eliminó el uso de `any` en todo el proyecto, incluyendo el estado `stats` del Dashboard, definiendo interfaces claras (`Stats`, `Character`).

### 4️⃣ Estilos
- **Tailwind CSS**: Se migró gran parte de los estilos (especialmente en los componentes nuevos) a Tailwind CSS para un diseño más moderno y mantenible.

---

## 🚀 Cómo Ejecutar el Proyecto

1.  **Instalar dependencias**:
    ```bash
    npm install
    ```

2.  **Correr el servidor de desarrollo**:
    ```bash
    npm run dev
    ```

3.  **Abrir en el navegador**:
    Visita [http://localhost:3000](http://localhost:3000).

---

## 💡 Decisiones Técnicas

- **Uso de Props vs Context**: Dado el tamaño pequeño de la aplicación, decidí pasar el estado a través de props (`Filters`, `DataCard`) en lugar de implementar un Context global, manteniendo la simplicidad.
- **Componentes Controlados**: Los componentes de filtro y búsqueda son controlados por el estado del padre (`DashboardPage`), asegurando una única fuente de verdad.
- **Tipado Estricto**: Decidí invertir tiempo en definir interfaces para `Stats` y `FiltersProps` para cumplir estrictamente con el requisito de no usar `any` y garantizar la seguridad de tipos.

---

## 🔮 Mejoras Futuras (Si tuviera más tiempo)

1.  **Migración Completa a Tailwind**: El `DashboardPage` aún conserva algunas clases de Bootstrap (`row`, `col-md`). Completaría la migración total a Tailwind grid/flex.
2.  **Paginación**: La API de Rick and Morty soporta paginación. Implementaría botones de "Siguiente" y "Anterior" para navegar por los resultados.
3.  **Tests Unitarios**: Agregaría tests con Jest o Vitest para asegurar que la lógica de filtrado y cálculo de estadísticas no se rompa en el futuro.
4.  **Manejo de Errores UI**: Mejoraría la visualización de errores con componentes de alerta más amigables.

---

## ⚠️ Dificultades Enfrentadas

- **Tipado de API**: La respuesta inicial de la API no estaba clara en el código original, lo que provocaba errores de renderizado. Fue necesario inspeccionar la respuesta real y ajustar los tipos.
- **Mezcla de Estilos**: Lidiar con una mezcla de Bootstrap y estilos inline/custom dificultó un poco la limpieza visual inicial, optando por una migración incremental a Tailwind.

---
**Entregado por:** [Sebastian Rodelo]
