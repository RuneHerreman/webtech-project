function init() {
  document.querySelector("form").addEventListener("submit", processForm)
}

function processForm(e) {
  e.preventDefault();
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
    port_of_embarkation: $form.querySelector("#port-of-embarkation").value
  };

  const errors = validateData(data);
  console.log(errors);
  if (errors.length !== 0) showErrors(errors)
  else addPassenger(data);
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
  console.log(errors)
  for (const error of errors) {
    const $li = `<li>${error}</li>`;
    $errorContainer.innerHTML += $li;
  }
}

function addPassenger(data) {
  console.log("Passenger added:", data);
}


init();