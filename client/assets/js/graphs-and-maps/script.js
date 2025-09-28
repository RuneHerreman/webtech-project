import * as Datafetcher from "./datafetcher.js"

function init() {
  barChart();
}

function barChart() {
  const data = Datafetcher.getLikeliestSurvivor();
  console.log(data)
  const ctx = document.querySelector('#line-chart').getContext('2d'); /* Get the canvas element and get its context */
  const configuration = {
    type: 'bar',
    data: {
      labels: Object.keys(data),
      datasets: [
        {
          data: data,
          backgroundColor: '#00549d'
        }
      ]
    },
    options: {
      plugins: {
        title: {
          display: true,
          text: "Titanic Survivability Prediction",
          font: {size: 24}
        },
        legend: {
          display: false
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Embarkation Point",
            font: {weight: 'bold'}
          }
        },
        y: {
          title: {
            display: true,
            text: "Survivability (%)",
            font: {weight: 'bold'}
          },
          max: 100
        }
      }
    }
  }
  new Chart(ctx, configuration);
}

init();