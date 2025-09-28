import * as Datafetcher from "./datafetcher.js"

function init() {
  barChart();
  barChart2();
  lineChart();
  embarkationPointMap();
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
          text: "Titanic Survival Rate by Embarkation Point",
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
            text: "Survival Rate (%)",
            font: {weight: 'bold', size: 18}
          },
          ticks: {
            callback: function(value) {
              return value + '%';
            }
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


function lineChart() {
  const data = Datafetcher.getSurvivorPercentageByAge();
  const ctx = document.querySelector('#line-chart').getContext('2d'); /* Get the canvas element and get its context */
  const configuration = {
    type: 'line',
    data: {
      labels: Object.keys(data).sort(),
      datasets: [
        {
          data: Object.values(data),
          borderColor: '#00549d',
          backgroundColor: '#00549d',
          fill: false,
          tension: 0.1
        }
      ]
    },
    options: {
      plugins: {
        title: {
          display: true,
          text: "Survival Rate by Age Group",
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
            text: "Age Group",
            font: {weight: 'bold', size: 18}
          }
        },
        y: {
          title: {
            display: true,
            text: "Survival Rate (%)",
            font: {weight: 'bold', size: 18}
          },
          ticks: {
            callback: function(value) {
              return value + '%';
            }
          },
          max: 100
        }
      }
    }
  }
  new Chart(ctx, configuration);
}

function embarkationPointMap() {
  const data = Datafetcher.getEmbarkmationLocations();
  console.log(data);
  const map = L.map('titanic-map').setView([50.85045, 4.34878], 10);
  const icon = L.icon({
    iconUrl: 'assets/images/marker.png',
    iconSize: [20, 30],
    iconAnchor: [10, 30]
  });

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const markers = data.map(coordinate => L.marker(coordinate, { icon }));
  const markersGroup = L.featureGroup(markers).addTo(map);

  const bounds = markersGroup.getBounds();
  map.fitBounds(bounds);
}

init();