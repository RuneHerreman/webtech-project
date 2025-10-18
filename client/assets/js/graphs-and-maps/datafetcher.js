const TITANIC_DATA = await fetch("../data/titanic_data.json").then(res => res.json());

const EMBARK_CODE_MAP = {
  C: "Cherbourg Harbour (France)",
  Q: "Queenstown (Ireland)",
  S: "Southampton (England)"
};

export function getLikeliestSurvivor() {
  let result = {};

  TITANIC_DATA.forEach(passenger => {
    const embarkPoint = EMBARK_CODE_MAP[passenger.Embarked];

    if (embarkPoint && embarkPoint.length > 1) {
      if (!result[embarkPoint]) {
        result[embarkPoint] = { survived: 0, total: 0 };
      }
      result[embarkPoint].total += 1;
      if (passenger.Survived === 1) {
        result[embarkPoint].survived += 1;
      }
    }
  });

  return getSurvivalPercentages(result);
}

function getSurvivalPercentages(data) {
  let result = {};

  Object.keys(data).forEach(key => {
    result[key] = (100 * data[key]["survived"] / data[key]["total"]).toFixed(2);
  });

  return result;
}

export function getAverageFarePerClass() {
  let result = {};

  TITANIC_DATA.forEach(passenger => {
    if (!result[passenger.Pclass]) {
      result[passenger.Pclass] = { totalFare: 0, count: 0 };
    }
    result[passenger.Pclass].totalFare += passenger.Fare;
    result[passenger.Pclass].count += 1;
  })

  Object.keys(result).forEach(key => {
    result[key] = (result[key].totalFare / result[key].count).toFixed(2);
  });

  return result;
}

export function getSurvivorCountByClass() {

}

export function addPassenger(passenger) {
  TITANIC_DATA.push(passenger);
}

export function getPassengerCount() {
  return TITANIC_DATA.length;
}

export function getSurvivorPercentageByAge() {
  let result = {};

  TITANIC_DATA.forEach(passenger => {
    const ageClass = getAgeClass(passenger.Age);
    if (ageClass) {
      if (!result[ageClass]) {
        result[ageClass] = {survived: 0, total: 0};
      }
      result[ageClass].total += 1;
      if (passenger.Survived === 1) {
        result[ageClass].survived += 1;
      }
    }
  });


  return getSurvivalPercentages(result);
}

function getAgeClass(age) {
  if (age < 0) return null;
  if (age <= 11) return "00-11";
  if (age <= 18) return "12-18";
  if (age <= 30) return "19-30";
  if (age <= 45) return "31-45";
  if (age <= 60) return "46-60";
  if (age <= 75) return "61-75";
  return "76+";
}

export function getEmbarkmationLocations() {
  let result = new Set();

  TITANIC_DATA.forEach(passenger => {
    const lat = passenger.Latitude;
    const long = passenger.Longitude;
    result.add(`${lat},${long}`);
  });

  const uniqueCoordinates = Array.from(result).map(s => s.split(',').map(Number));


  return uniqueCoordinates;
}