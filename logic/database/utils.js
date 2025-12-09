/*
Transform a mysql datetime object to a date string
*/
function getDate(release_date) {
  return release_date.toDateString();
}

/*
Takes an array of objects
For each object the value of the key `key` is taken and put in a new array.
This new array of strings is then returned.
*/
function flatten(results, key) {
  return results.map(element => element[key]);
}

/*
Takes the first element of an array
*/
function takeFirst(results) {
  return results[0];
}

const EMBARK_CODE_MAP = {
  C: "Cherbourg Harbour (France)",
  Q: "Queenstown (Ireland)",
  S: "Southampton (England)"
};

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

function getSurvivalPercentages(data) {
  let result = {};

  Object.keys(data).forEach(key => {
    result[key] = (100 * data[key]["survived"] / data[key]["total"]).toFixed(2);
  });

  return result;
}

export { getDate, flatten, takeFirst, EMBARK_CODE_MAP, getAgeClass, getSurvivalPercentages }