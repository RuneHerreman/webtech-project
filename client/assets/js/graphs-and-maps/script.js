import * as Datafetcher from "./datafetcher.js"
import {getAverageFarePerClass} from "./datafetcher.js";

function init() {
  barChart();
  barChart2();
}

function barChart() {
  const data = Datafetcher.getLikeliestSurvivor();
  const ctx = document.querySelector('#bar-chart').getContext('2d'); /* Get the canvas element and get its context */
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
            font: {weight: 'bold', size: 18}
          }
        },
        y: {
          title: {
            display: true,
            text: "Survivability (%)",
            font: {weight: 'bold', size: 18}
          },
          max: 100
        }
      }
    }
  }
  new Chart(ctx, configuration);
}

function barChart2() {
  const data = Datafetcher.getAverageFarePerClass();
  console.log(data)
  const ctx = document.querySelector('#bar-chart2').getContext('2d'); /* Get the canvas element and get its context */
  const configuration = {
    type: 'bar',
    data: {
      labels: Object.keys(data),
      datasets: [
        {
          data: data,
          backgroundColor: '#00549d',
          borderColor: '#00549d',
        }
      ]
    },
    options: {
      plugins: {
        title: {
          display: true,
          text: "Average Fare per Class",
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
            text: "Ticket Class",
            font: {weight: 'bold', size: 18}
          }
        },
        y: {
          title: {
            display: true,
            text: "Average Price",
            font: {weight: 'bold', size: 18}
          },
          max: 100
        }
      }
    }
  }
  new Chart(ctx, configuration);
}

init();