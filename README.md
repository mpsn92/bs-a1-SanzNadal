# BS-A1 · Web de un club deportivo

Página web informativa para un club deportivo desarrollada con **Angular** (Standalone Components) y **Bootstrap 5**. Incluye menú de navegación con desplegable, cabecera de bienvenida (Hero), catálogo de actividades generado con `@for`, tabla de horarios semanales, equipo de monitores y un acordeón de preguntas frecuentes.

**Autor/a:** [Tu Nombre y Apellidos]
**Asignatura:** [Nombre de la asignatura]
**Curso:** [Curso académico]
**Código del ejercicio:** BS-A1

---

## 🧰 Tecnologías utilizadas

- [Angular](https://angular.dev/) (v17+ con Standalone Components).
- [Bootstrap 5](https://getbootstrap.com/) (CSS + bundle JS) configurado a través de `angular.json`.
- TypeScript, HTML y CSS.
- Uso de la nueva sintaxis de control de flujo de Angular (`@for`).
- Pipes nativos de Angular (`uppercase`, `currency`).

---

## ✅ Requisitos previos

- **Node.js** en versión LTS (≥ 18) y **npm** instalados.
- **Angular CLI** instalado de forma global (`npm install -g @angular/cli`).
- Editor recomendado: Visual Studio Code.
- Git configurado y cuenta en GitHub o GitLab.

---

## 🚀 Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/[tu-usuario]/bs-a1-[apellido].git
   cd bs-a1-SanzNadal
   ```

2. Instala las dependencias:
   **bash**

   ```
   npm install
   ```

3. Arranca el servidor de desarrollo:
   **bash**

   ```
   ng serve -o
   ```

```
4. Genera la build de producción (opcional):

bash
ng build
```

bs-a1-[apellido]/
├── src/
│ ├── app/
│ │ ├── components/
│ │ │ ├── activities/ # Listado principal de actividades
│ │ │ ├── activity-card/ # Tarjeta individual (componente hijo)
│ │ │ ├── faq/ # Acordeón de preguntas frecuentes
│ │ │ ├── footer/ # Pie de página
│ │ │ ├── hero/ # Cabecera principal
│ │ │ ├── navbar/ # Barra de navegación con dropdown
│ │ │ ├── schedule/ # Tabla de horarios
│ │ │ └── team/ # Sección de monitores
│ │ ├── data.ts # Datos estáticos (actividades, monitores, horarios)
│ │ ├── app.component.ts # Componente raíz
│ │ └── app.component.html # Plantilla raíz que une todo
│ ├── styles.css
│ └── index.html
├── angular.json # Configuración de Bootstrap
├── package.json
└── README.md
