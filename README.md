# 💻 CodeLab — Entrenador Interactivo de Código y Preguntas

Aplicación web interactiva para practicar ejercicios de programación y preguntas técnicas eligiendo nivel (**Junior**, **Intermedio** o **Senior**), con validación de soluciones en el navegador, pistas progresivas y bloqueo de avance hasta resolver cada reto.

🔗 **Demo en vivo:** `https://danielvenezuela.github.io/test/`

---

## ✨ Características principales

* **Selector de nivel:** Cambia entre **Junior**, **Intermedio** y **Senior** cargando los retos correspondientes de cada nivel.
* **Resolución y comprobación en la web:** Editor/área de respuesta con comprobación inmediata, salida de resultados y captura de errores de ejecución.
* **Control de flujo con bloqueo de avance:** Impide pasar al siguiente reto si la solución está vacía, falla la validación o tiene errores, y habilita el avance al resolverlo correctamente.
* **Sistema de ayuda progresiva:** Permite solicitar pistas paso a paso registrando cuántas ayudas se han usado en el reto actual.
* **Arquitectura preparada para ampliar:** Estructura de datos (`CHALLENGES_BY_LEVEL`) pensada para añadir nuevos ejercicios y preguntas sin tocar la interfaz ni el motor de validación.

---

## 🛠️ Stack tecnológico

* **HTML5:** Estructura semántica para barra superior, panel de enunciado/ayuda y panel de código/validación.
* **CSS3:** Tema oscuro con variables CSS (`:root`), CSS Grid, Flexbox, estados deshabilitados y diseño adaptable (*responsive*).
* **JavaScript (ES6+):** Gestión de estado en cliente, manipulación del DOM, delegación/escucha de eventos y evaluación de pruebas.

---

## 📂 Estructura del proyecto

```text
test/
├── index.html   # Interfaz de selección de nivel, enunciado, ayuda y solución
├── styles.css   # Estilos del espacio de trabajo y estados de validación
├── app.js       # Catálogo de retos, lógica de comprobación, pistas y avance
└── README.md    # Documentación del proyecto
