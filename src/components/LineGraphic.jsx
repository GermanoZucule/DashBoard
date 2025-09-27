// src/components/LineGraphic.js
import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line } from 'react-chartjs-2'; // Importamos o componente 'Line'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const LineGraphic = ({ datasets }) => {
  const data = {
    labels: ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho'],
    datasets: datasets,
    // [
    //   {
    //     label: 'Ativos',
    //     data: [65, 59, 80, 81, 56, 55],
    //     borderColor: 'rgb(75, 192, 192)', // Verde
    //     backgroundColor: 'rgba(75, 192, 192, 0.5)',
    //   },
    //   {
    //     label: 'Passivos',
    //     data: [28, 48, 40, 19, 86, 27],
    //     borderColor: 'rgb(255, 99, 132)', // Vermelho
    //     backgroundColor: 'rgba(255, 99, 132, 0.5)',
    //   },
    // ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      // title: {
      //   display: true,
      //   text: 'Comparação de Ativos e Passivos',
      // },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    // <div style={{ width: '600px', margin: 'auto' }}>
    <div>
      <Line data={data} options={options} />
    </div>
  );
};

export default LineGraphic;
