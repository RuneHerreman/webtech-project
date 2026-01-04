
let locationPermission = false;

const coordinates = {
  latitude: null,
  longitude: null
}

const webSocket = new WebSocket("ws://localhost:8080");

webSocket.onopen = function() {
  console.log("WebSocket connected");
};

webSocket.onmessage = function(event) {
  const data = JSON.parse(event.data);

  if (data.type === "reload") {
    interactiveChart();
  }
};

function init() {
  document.querySelector("form button[type='submit']").disabled = true;
  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(getCoordinates);
  }
  document.querySelector("form button[type='reset']").addEventListener("click", () => {
    document.querySelector("#info").innerHTML = "";
    document.querySelector("#errors ul").innerHTML = "";
  });
  document.querySelector("form").addEventListener("submit", processForm)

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

  interactiveChart();
}

function getCoordinates(position){
  locationPermission = true;
  document.querySelector("form button[type='submit']").disabled = false;
  coordinates.latitude = position.coords.latitude;
  coordinates.longitude = position.coords.longitude;
}

async function processForm(e) {
  e.preventDefault();
  if (!locationPermission) return

  const $form = e.target;
  const data = {
    first_name: $form.querySelector("#first-name").value.trim(),
    last_name: $form.querySelector("#last-name").value.trim(),
    age: parseInt($form.querySelector("#age").value),
    gender: $form.querySelector("#gender").value,
    siblings_spouses: parseInt($form.querySelector("#siblings-spouses").value),
    parents_children: parseInt($form.querySelector("#parents-children").value),
    survived: parseInt($form.querySelector("#survived").value),
    ticket_class: parseInt($form.querySelector("#ticket-class").value),
    fare: parseInt($form.querySelector("#fare").value),
    port_of_embarkation: $form.querySelector("#port-of-embarkation").value,
    latitude: coordinates.latitude,
    longitude: coordinates.longitude
  };
  const errors = validateData(data);

  if (errors.length !== 0) showErrors(errors)
  else {
    await addPassenger(data);
    document.querySelector("#info").innerHTML = `A passenger record for ${data.first_name} ${data.last_name} has been added.`;
    webSocket.send(JSON.stringify({ type: "update" }));
  }
}

function validateData(data) {
  const errors = [];
  if (data.first_name.length === 0 || data.last_name.length  === 0 ) errors.push("First and last name are required");
  if (isNaN(data.age) || data.age < 0  || data.age > 120) errors.push("Age is required, must between 0 and 120");
  if (isNaN(data.siblings_spouses) || data.siblings_spouses < 0 || data.siblings_spouses > 10) errors.push("Sibling and spouse count is required, must between 0 and 10");
  if (isNaN(data.parents_children) || data.parents_children < 0  || data.parents_children > 10) errors.push("Parent and children count is required, must be between 0 and 10");
  if (!["C", "Q", "S"].includes(data.port_of_embarkation)) errors.push("Embarkation must be C, Q, or S");
  if (isNaN(data.fare) || data.fare < 0) errors.push("Fare is required, must not be zero");
  if (!["male","female"].includes(data.gender)) errors.push("Gender is required");
  if (![1, 2, 3].includes(data.ticket_class)) errors.push("Ticket class is required, must be 1, 2, or 3");
  if (![0, 1].includes(data.survived)) errors.push("Survived is required, must be yes or no");

  return errors;
}

function showErrors(errors) {
  const $form = document.querySelector("form");
  const $errorContainer = $form.querySelector("#errors ul");
  $errorContainer.innerHTML = "";

  for (const error of errors) {
    const $li = `<li>${error}</li>`;
    $errorContainer.innerHTML += $li;
  }
}

async function addPassenger(data) {
  const passengerCount = await fetch("http://localhost:3000/passengers/count")
    .then(res => res.json());
  const passengerID = passengerCount[0]["count(*)"] + 1;
  console.log(passengerCount)
  console.log(passengerID);

  await fetch("http://localhost:3000/passenger", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Basic " + btoa("admin:1234")
    },
    body: JSON.stringify({
      PassengerId: passengerID,
      Survived: data.survived,
      Pclass: data.ticket_class,
      Name: data.first_name + " " + data.last_name,
      Sex: data.gender,
      Age: data.age,
      SibSp: data.siblings_spouses,
      Parch: data.parents_children,
      Ticket: "",
      Fare: data.fare,
      Cabin: "",
      Embarked: data.port_of_embarkation,
      Latitude: data.latitude,
      Longitude: data.longitude
    })
  });
}


let chart = null;
async function interactiveChart(){
  const data = await fetch("http://localhost:3000/passengers/count?age=true")
    .then(res => res.json());

  if (chart) chart.destroy();

  const ctx = document.querySelector('#interactive-graph1').getContext('2d'); /* Get the canvas element and get its context */
  const configuration = {
    type: 'line',
    data: {
      labels: data.map(r => r.age_class),
      datasets: [
        {
          data: data.map(r => r.passenger_count),
          borderColor: "#00549d",
          borderWidth: 2,
          backgroundColor: "rgba(0, 95, 179, 0.15)",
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
          text: "Passenger count per age group",
          font: {size: 20, weight: 500}
        },
        legend: {
          display: false
        },
        tooltip: {
          callbacks: {
            label: (ctx) => `Passengers: ${ctx.formattedValue}`
          }
        }
      },
      scales: {
        x: {
          title: {
            display: true,
            text: "Age Group",
            font: { size: 18 }
          },
          grid: {
            display: false
          }
        },
        y: {
          title: {
            display: true,
            text: "Count",
            font: { size: 18 }
          },
          beginAtZero: true,
          grid: {
            color: "rgba(0,0,0,0.05)"
          }
        }
      }
    }
  }
  chart = new Chart(ctx, configuration);
}


init();