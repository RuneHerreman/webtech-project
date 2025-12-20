async function init() {
  Chart.defaults.font.family = 'Open Sans';
  Chart.defaults.font.weight = 500;
  barChart();
  barChart2();
  lineChart();
  embarkationPointMap();

  fetch("http://localhost:3000/passengers/count")
    .then(res => {
      if (!res.ok) {
        document.querySelector("#api-error").classList.remove("hidden");
      }
    })
    .catch(err => {
      console.error("Network error:", err);
      document.querySelector("#api-error").classList.remove("hidden");
    })
}

async function barChart() {
  const data = await fetch("http://localhost:3000/passengers/survivor")
    .then(res => res.json());
  console.log(data);
  const ctx = document.querySelector('#bar-chart').getContext('2d'); /* Get the canvas element and get its context */
  const configuration = {
    type: 'bar',
    data: {
      labels: Object.keys(data),
      datasets: [
        {
          data: data,
          backgroundColor: "rgba(0, 84, 157, 0.85)",
          borderColor: "#00549d",
          borderWidth: 1,
          borderRadius: 6,
          hoverBackgroundColor: "rgba(0, 84, 157, 1)",
          hoverBorderColor: "#003865"
        }
      ]
    },
    options: {
      responsive: true,
      aspectRatio: 1.7,
      plugins: {
        title: {
          display: true,
          text: "Titanic Survival Rate by Embarkation Point",
          font: {size: 20, weight: 650}
        },
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `Survival rate: ${ctx.formattedValue}%`
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Embarkation Point",
            font: {size: 16}
          },
          grid: {
            display: false
          }
        },
        y: {
          title: {
            display: true,
            text: "Survival Rate (%)",
            font: {size: 16}
          },
          beginAtZero: true,
          max: 100,
          ticks: {
            stepSize: 10,
            callback: (value) => value + "%"
          },
          grid: {
            color: "rgba(0,0,0,0.05)"
          }
        }
      }
    }
  }
  new Chart(ctx, configuration);
}

async function barChart2() {
  const data = await fetch("http://localhost:3000/passengers/fare")
    .then(res => res.json());
  const ctx = document.querySelector('#bar-chart2').getContext('2d'); /* Get the canvas element and get its context */
  const configuration = {
    type: 'bar',
    data: {
      labels: Object.keys(data),
      datasets: [
        {
          data: data,
          backgroundColor: "rgba(0, 84, 157, 0.85)",
          borderColor: "#00549d",
          borderWidth: 1,
          borderRadius: 6,
          hoverBackgroundColor: "rgba(0, 84, 157, 1)",
          hoverBorderColor: "#003865"
        }
      ]
    },
    options: {
      responsive: true,
      aspectRatio: 1.7,
      plugins: {
        title: {
          display: true,
          text: "Average Fare per Class",
          font: {size: 20, weight: 650}
        },
        legend: {
          display: false
        },
        tooltip: {
          enabled: true,
          callbacks: {
            label: (ctx) =>
              `Average price: £ ${ctx.formattedValue}`
          }
        },
      },

      scales: {
        x: {
          title: {
            display: true,
            text: "Ticket Class",
            font: {size: 18}
          },
          grid: {
            display: false
          }
        },
        y: {
          title: {
            display: true,
            text: "Average Price",
            font: {size: 18}
          },
          max: 100,
          grid: {
            color: "rgba(0,0,0,0.05)"
          }
        }
      }
    }
  }
  new Chart(ctx, configuration);
}


async function lineChart() {
  const data = await fetch("http://localhost:3000/passengers/survivors")
    .then(res => res.json());

  const ctx = document.querySelector('#line-chart').getContext('2d'); /* Get the canvas element and get its context */
  const configuration = {
    type: 'line',
    data: {
      labels: data.map(r => r.age_class),
      datasets: [
        {
          data: data.map(r => r.survival_percentage),
          borderColor: "#00549d",
          backgroundColor: "rgba(0, 84, 158, 0.12)",
          fill: true,
          tension: 0.3,
          pointRadius: 4,
          pointHoverRadius: 5,
          pointBackgroundColor: "#00549d",
          pointBorderColor: "#ffffff",
          pointBorderWidth: 1.5
        }
      ]
    },
    options: {
      responsive: true,
      aspectRatio: 1.7,
      plugins: {
        title: {
          display: true,
          text: "Survival Rate by Age Group",
          font: { size: 20, weight: "600" }
        },
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `Survival rate: ${ctx.formattedValue}%`
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Age Group",
            font: { size: 16 }
          },
          grid: {
            display: false
          }
        },
        y: {
          title: {
            display: true,
            text: "Survival Rate (%)",
            font: { size: 16 }
          },
          beginAtZero: true,
          max: 100,
          ticks: {
            stepSize: 10,
            callback: (value) => value + "%"
          },
          grid: {
            color: "rgba(0,0,0,0.05)"
          }
        }
      }
    }
  }
  new Chart(ctx, configuration);
}

async function embarkationPointMap() {
  const data = await fetch("http://localhost:3000/passengers/embarkment")
    .then(res => res.json());

  const map = L.map('titanic-map').setView([50.85045, 4.34878], 10);
  const icon = L.icon({
    iconUrl: 'assets/images/marker.png',
    iconSize: [20, 30],
    iconAnchor: [10, 30]
  });

  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const markersGroup = L.featureGroup().addTo(map);

  data.forEach(coordinate => {
    L.marker(coordinate, { icon }).addTo(markersGroup);
  });

  if (data.length > 0) {
    const bounds = markersGroup.getBounds();
    map.fitBounds(bounds);
  }
}

init();