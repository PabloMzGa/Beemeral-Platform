"use client";
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);


/**
 * Opciones para el componente RadialChart.
 *
 * @typedef {Object} RadialChartOptions
 * @property {string} backgroundColor - El color de fondo del gráfico.
 * @property {number} borderWidth - El ancho del borde del gráfico.
 * @property {number} pointBorderWidth - El ancho del borde alrededor de los puntos del gráfico.
 * @property {string} pointStyle - El estilo de los puntos del gráfico.
 * @property {number} pointHoverBorderWidth - El ancho del borde alrededor de los puntos del gráfico cuando se pasa el cursor sobre ellos.
 * @property {Object} scales - La configuración de las escalas para el gráfico.
 * @property {Object} scales.r - La configuración para la escala radial.
 * @property {boolean} scales.r.animate - Si se debe animar la escala radial.
 * @property {number} scales.r.min - El valor mínimo de la escala radial.
 * @property {number} scales.r.max - El valor máximo de la escala radial.
 * @property {Object} scales.r.ticks - La configuración para las marcas en la escala radial.
 * @property {number} scales.r.ticks.count - El número de marcas en la escala radial.
 * @property {string} scales.r.ticks.backdropColor - El color de fondo de las marcas en la escala radial.
 * @property {string} scales.r.ticks.color - El color de las marcas en la escala radial.
 * @property {Object} scales.r.angleLines - La configuración para las líneas de ángulo en la escala radial.
 * @property {string} scales.r.angleLines.color - El color de las líneas de ángulo en la escala radial.
 * @property {string} scales.r.angleLines.lineWidth - El ancho de las líneas de ángulo en la escala radial.
 * @property {Object} scales.r.grid - La configuración para las líneas de cuadrícula en la escala radial.
 * @property {string} scales.r.grid.color - El color de las líneas de cuadrícula en la escala radial.
 * @property {Object} scales.r.pointLabels - La configuración para las etiquetas de puntos en la escala radial.
 * @property {string} scales.r.pointLabels.backdropColor - El color de fondo de las etiquetas de puntos en la escala radial.
 * @property {string} scales.r.pointLabels.color - El color de las etiquetas de puntos en la escala radial.
 * @property {Object} scales.r.pointLabels.font - La configuración de la fuente para las etiquetas de puntos en la escala radial.
 * @property {string} scales.r.pointLabels.font.family - La familia de fuentes de las etiquetas de puntos en la escala radial.
 * @property {string} scales.r.pointLabels.font.size - El tamaño de la fuente de las etiquetas de puntos en la escala radial.
 * @property {Object} plugins - La configuración de los plugins para el gráfico.
 * @property {Object} plugins.legend - La configuración para el plugin de leyenda.
 * @property {boolean} plugins.legend.display - Si se debe mostrar la leyenda.
 */

export const options = {
  backgroundColor: "#2A75F3",
  borderWidth: 0,
  pointBorderWidth: 0,
  pointStyle: "star",
  pointHoverBorderWidth: 5,
  responsive: true,
  maintainAspectRatio: false,
  scales: {
    r: {
      animate: true,
      min: 0,
      max: 100,
      ticks: {
        count: 5,
        backdropColor: "transparent",
        color: "transparent",
      },
      angleLines: {
        color: "#000",
        lineWidth: "2",
      },
      grid: {
        color: "#000",
      },
      pointLabels: {

        backdropColor: "transparent",
        color: "#000",
        font: {
          family: "Rubik",
          size: "15",
          
        },
      },
    },
  },
  plugins: {
    legend: {
      display: false,
    },
  },
};


export default function RadialChart({ values }) {

  
  
  if (values != null) {
    const data = {
      /*
      labels: [
        "Triangle Density: ".concat(values[6].toFixed(2)),
        "Unoptimized Faces: ".concat(values[7]),
        "Double Vertices: ".concat(values[8]),
        "Vertex Density: ".concat(values[9].toFixed(2)),
        "Ngon Count: ".concat(values[10]),
        "Reversed Faces: ".concat(values[11]),
      ],*/
      labels: [
        "Triangle Density: ".concat(values[6].toFixed(2)).split(' '),
        "Unoptimized Faces: ".concat(values[7]).split(' '),
        "Double Vertices: ".concat(values[8]).split(' '),
        "Vertex Density: ".concat(values[9].toFixed(2)).split(' '),
        "Ngon Count: ".concat(values[10]).split(' '),
        "Reversed Faces: ".concat(values[11]).split(' ')
      ],
      datasets: [
        {
          label: "Score",
          data: values.slice(0, 6),
        },
      ],
    };

    console.log(data)
    return (
      <div id="RadialChartContainer">
        <Radar data={data} options={options} />
      </div>
    );
  } else {
    let data = {
      labels: [
        "Triangle Density: ".concat(0),
        "Unoptimized Faces: ".concat(0),
        "Double Vertices: ".concat(0),
        "Vertex Density: ".concat(0),
        "Ngon Count: ".concat(0),
        "Reversed Faces: ".concat(0),
      ],
      datasets: [
        {
          label: "Score",
          data: values,
        },
      ],
    }
    return (
      <div id="RadialChartContainer">
        <Radar data={data} options={options} />;
      </div>
    );
  }
}
