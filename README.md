# Predictor de Consumo Eléctrico (kWh)

¡Bienvenido! Este proyecto es una aplicación web interactiva desarrollada en **Node.js** con **Express** y **Handlebars (HBS)**. Su objetivo principal es recibir el historial de consumo eléctrico de un usuario durante los últimos 12 meses y, mediante diferentes algoritmos matemáticos y estadísticos, predecir el consumo estimado para el **mes 13** e identificar la tendencia del usuario (Alcista, Bajista o Estable).

El sistema destaca por separar estrictamente la lógica matemática de negocio (Backend) del diseño de la interfaz (Frontend), siguiendo las mejores prácticas de desarrollo.

---

## Características Principales

* **Llenado de Datos Inteligente (UX):** Incluye un botón dinámico en el Frontend que genera de forma automática fechas cronológicas y consumos realistas con un solo clic, facilitando las pruebas de evaluación.
* **Análisis Multimodelo:** Permite al usuario elegir entre 4 metodologías distintas para procesar los datos históricos.
* **Interfaz Dinámica:** La vista de resultados se adapta de forma exclusiva al modelo seleccionado, mostrando únicamente las variables y métricas calculadas correspondientes.
* **Firma Personalizada:** Estructura modular con un layout global que integra el pie de página del desarrollador.

---

## Modelos de Predicción Implementados

La aplicación cuenta con una capa de servicios (`services/predictor.js`) encargada de procesar el arreglo de consumos bajo los siguientes criterios:

1.  **Promedio Móvil Simple (SMA):**
    Calcula la media aritmética de los últimos 3 meses (meses 10, 11 y 12) para proyectar el mes 13. Determina una tendencia **Bajista** si el último consumo registrado es menor que dicho promedio, y **Alcista** si lo supera.

2.  **Regresión Lineal:**
    Utiliza el método de mínimos cuadrados sobre los 12 meses de datos para trazar una línea de tendencia matemática ($y = mx + b$). Calcula la pendiente ($m$) para proyectar el siguiente periodo y definir si la tendencia es creciente o decreciente.

3.  **Variación Porcentual:**
    Evalúa el cambio relativo exacto entre los dos meses más recientes (mes 11 y mes 12). Aplica ese mismo porcentaje de crecimiento o reducción sobre el último mes para estimar el comportamiento del mes 13.

4.  **Detección de Tendencia Histórica:**
    Realiza un recorrido iterativo a lo largo de todo el año comparando mes a mes. Cuenta la cantidad total de incrementos ("subidas") y decrementos ("bajadas") para definir por mayoría simple la tendencia general del usuario.

---

## Tecnologías Utilizadas

* **Backend:** Node.js, Express.js
* **Frontend (Motor de plantillas):** Handlebars (HBS)
* **Estilos:** Bootstrap 5 (Componentes, Badges dinámicos y Utilidades)
* **Lógica de Cliente:** JavaScript moderno (Vanilla JS) para la manipulación del DOM y simulación de datos.

---

## Instalación y Uso Local

Para correr este proyecto en tu entorno local, asegúrate de tener instalado [Node.js](https://nodejs.org/). Luego, sigue estos pasos:

1. **Clonar el repositorio:**
   ```bash
   git clone [https://github.com/Joshua-Abreu/Predictor-de-Consumo-Electrico.git](https://github.com/Joshua-Abreu/Predictor-de-Consumo-Electrico.git)
   cd Predictor-de-Consumo-Electrico
