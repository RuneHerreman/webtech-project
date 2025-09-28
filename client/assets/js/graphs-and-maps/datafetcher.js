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

export function getSurvivorCountByAge() {

}