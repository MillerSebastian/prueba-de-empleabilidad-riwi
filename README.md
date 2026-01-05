# 🧪 Prueba Técnica – Evaluación de Empleabilidad  

**Stack:** TypeScript + Next.js 15  
**API:** Rick and Morty (https://rickandmortyapi.com)  

---

## 📝 Reporte de Cambios y Refactorización

He completado la refactorización integral del proyecto, incluyendo mejoras avanzadas de UI, testeo y arquitectura.

### 1️⃣ Funcionalidades Avanzadas Implementadas
- **Pagination**: Navegación completa (Siguiente/Anterior) conectada a la API, permitiendo explorar todos los personajes.
- **Skeleton Loading**: Indicadores de carga visuales (`CardSkeleton`) que mejoran la experiencia de usuario durante las peticiones de red.
- **Manejo de Errores UI**: Nuevo componente `Alert` para mostrar mensajes de error amigables y botón de "Reintentar".
- **Migración Total a Tailwind**: Se eliminó **Bootstrap** por completo. Todo el `DashboardPage` utiliza ahora Grid/Flex de Tailwind CSS, logrando un diseño 100% responsivo y consistente.

### 2️⃣ Limpieza y Estructura
- **Vistas Eliminadas**: Se eliminaron `src/app/home`, `src/app/login`, `src/app/register` y archivos sin uso (`helpers.ts`, `Sidebar.tsx`, `Avatar.tsx`).
- **Componentes Consolidados**: Centralización en `src/app/components` (`Card`, `DataCard`, `Filters`, `Alert`, `CardSkeleton`).

### 3️⃣ Consumo de API y Lógica
- **Servicio Optimizado**: `getCharacters` ahora acepta parámetros de paginación y retorna metadatos (`info`) + resultados.
- **Lógica Extraída**: El cálculo de estadísticas se movió a `src/utils/stats.ts` para facilitar su testeo unitario.
- **Tipado Estricto**: Cero uso de `any`. Interfaces definidas para `Stats`, `Info`, `ApiResponse`.

### 4️⃣ Testing (Jest)
- Se configuró el entorno de pruebas con **Jest** y **React Testing Library**.
- Se incluyó un test unitario en `src/utils/stats.test.ts` que valida la lógica de cálculo de estadísticas (vivos, muertos, totales).

---

## 🚀 Cómo Ejecutar el Proyecto

1.  **Instalar dependencias** (Incluyendo las nuevas de testing):
    ```bash
    npm install
    ```

2.  **Correr el servidor de desarrollo**:
    ```bash
    npm run dev
    ```

3.  **Ejecutar los Tests**:
    ```bash
    npm test
    ```

---

## 💡 Decisiones Técnicas

- **Tailwind Cien por Ciento**: Decidí eliminar Bootstrap para evitar la carga de dos frameworks CSS y reducir el bundle size, además de modernizar el look & feel.
- **Feedback Visual**: La implementación de Skeletons y Alertas eleva la calidad percibida del producto (UX) más allá de un simple "Loading...".
- **Separación de Lógica para Tests**: Mover `calculateStats` a un utilitario puro (`stats.ts`) permite testear la lógica de negocio sin depender del renderizado de componentes de React.

---

## ⚠️ Dificultades Enfrentadas

- **Entorno Local**: No se pudo ejecutar el comando `npm install` automáticamente en el entorno del agente, por lo que la instalación de dependencias de testing (Jest) queda pendiente para ser ejecutada por el usuario con `npm install`.

---
**Entregado por:** [Sebastian Rodelo]
