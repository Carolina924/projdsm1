function iniciarGraficos() {
    
    const materias = ["M. de Banco de dados", "Sistemas Operacionais", "Web I", "Engenharia", "Algoritmo"];
    const notas = [9, 8.5, 8.5, 9, 3.5];

    new Chart(document.getElementById("graficoBarras1"), {
      type: "bar",
      data: {
        labels: materias,
        datasets: [{
          label: "Notas",
          data: notas,
          backgroundColor: "rgba(54, 162, 235, 0.6)",
          borderColor: "rgba(54, 162, 235, 1)",
          borderWidth: 1
        }]
      },
      options: {
        scales: {
          y: { beginAtZero: true, max: 10 }
        }
      }
    });


    const ctx = document.getElementById('graficoPizza2').getContext('2d');

    new Chart(ctx, {
      type: 'pie',
      data: {
        labels: ['M. de Banco de dados', 'Sistemas Operacionais', 'Web I', 'Engenharia', 'Algoritmo'],
        datasets: [{
          data: [9, 8, 8, 10, 8],
          backgroundColor: ['#f7a8b8', '#8ecae6', '#ffdd94', '#9adbc5', '#c9a7eb']
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true, 
        plugins: {
          legend: {
            position: 'top'
          },
          title: {
            display: true,
            text: 'Gráfico de Pizza'
          }
        }
      }
    });

    // Gráfico de Linhas
    new Chart(document.getElementById("graficoLinhas3"), {
      type: "line",
      data: {
        labels: materias,
        datasets: [{
          label: "Desempenho",
          data: notas,
          fill: false,
          borderColor: "rgba(75,192,192,1)",
          tension: 0.1
        }]
      }
    });

    // Gráfico Radar
    const ctxRadar = document.getElementById('graficoRadar4');

    new Chart(ctxRadar, {
      type: 'radar',
      data: {
        labels: [
          'M. de Banco de dados', 
          'Sistemas Operacionais', 
          'Web I', 
          'Engenharia', 
          'Algoritmo'
        ],
        datasets: [{
          label: 'Desempenho nas Matérias',
          data: [9, 8.5, 8.5, 9, 3.5],
          fill: true,
          backgroundColor: 'rgba(173, 216, 230, 0.4)',  
          borderColor: 'rgba(0, 123, 255, 0.8)',         
          pointBackgroundColor: 'rgba(0, 123, 255, 1)',  
          pointBorderColor: '#fff',
          pointHoverBackgroundColor: '#fff',
          pointHoverBorderColor: 'rgba(0, 123, 255, 1)'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          r: {  
            angleLines: { color: '#ddd' },
            grid: { color: '#ccc' },
            suggestedMin: 0,
            suggestedMax: 10,
            ticks: {
              stepSize: 2,
              color: '#333',
              backdropColor: 'transparent'
            },
            pointLabels: {
              color: '#333',
              font: { size: 13 }
            }
          }
        },
        plugins: {
          legend: { position: 'top' },
          title: {
            display: true,
            text: 'Radar de Desempenho nas Matérias'
          }
        }
      }
    });

    // Gráfico Doughnut
    const ctxDoughnut = document.getElementById('graficoDoughnut5');

    new Chart(ctxDoughnut, {
      type: 'doughnut',
      data: {
        labels: [
          'M. de Banco de dados', 
          'Sistemas Operacionais', 
          'Web I', 
          'Engenharia', 
          'Algoritmo'

        ],
        datasets: [{
          label: 'Notas',
          data: [9, 8.5, 8.5, 9, 3.5],
          backgroundColor: [
            '#f7a8b8',  
            '#8ecae6',  
            '#ffdd94',  
            '#9adbc5',  
            '#c9a7eb' 
          ],
          borderColor: '#fff',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        cutout: '65%', 
        plugins: {
          legend: {
            position: 'top',
            labels: {
              boxWidth: 15,
              padding: 15
            }
          },
          title: {
            display: true,
            text: 'Desempenho nas Matérias (Gráfico Doughnut)',
            font: {
              size: 16
            }
          },
          tooltip: {
            callbacks: {
              label: function(context) {
                let valor = context.parsed;
                return `${context.label}: ${valor.toString().replace('.', ',')}`;
              }
            }
          }
        }
      }
    });


    //Grafico Varias Linhas 

    const xyValues = [
      {x: 1, y: 9},   
      {x: 2, y: 8.5},  
      {x: 3, y: 8.5},  
      {x: 4, y: 9},    
      {x: 5, y: 3.5}   
    ];

    const ctxscatter = document.getElementById("graficoscatter6");

    new Chart(ctxscatter, {  
      type: "scatter",
      data: {
        datasets: [{
          label: "Notas do Bimestre",
          pointRadius: 6,
          pointBackgroundColor: "blue",
          data: xyValues
        }]
      },
      options: {
        plugins: {
          legend: { display: true, position: "bottom" },
          title: { display: true, text: "Comparativo de Notas por Matéria" },
          responsive: true,
          maintainAspectRatio: false
        },
        scales: {
          x: {
            type: 'linear',
            position: 'bottom',
            min: 0,
            max: 6,
            ticks: {
              stepSize: 1,
              callback: function(value) {
                const materias = ["", "Banco de Dados", "Sistemas Operacionais", "Web I", "Engenharia de Software", "Algoritmo"];
                return materias[value];
              }
            },
            title: { display: true, text: "Matérias" }
          },
          y: {
            beginAtZero: true,
            max: 10,
            title: { display: true, text: "Nota" }
          }
        }
      }
    });

}

    $('a[href="#menu6"]').on('shown.bs.tab', function () {
    iniciarGraficos();
  });


