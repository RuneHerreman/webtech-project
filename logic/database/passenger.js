import {executeWithoutResult, executeWithResult} from "./data/connection.js";
import {EMBARK_CODE_MAP, getSurvivalPercentages} from "./utils.js";

const GETALLPASSENGERSQUERY = "SELECT * FROM Passengers";
const GETEMBARKMENTLOCATIONSQUERY = "SELECT DISTINCT Latitude as 'lat', Longitude as 'lng' FROM Passengers WHERE Latitude IS NOT NULL AND Longitude IS NOT NULL;";
const GETSURVIVORPERCENTAGEBYAGE = "SELECT\n" +
  "  CASE\n" +
  "    WHEN Age IS NULL OR Age < 0 THEN NULL\n" +
  "    WHEN Age <= 11 THEN '00-11'\n" +
  "    WHEN Age <= 18 THEN '12-18'\n" +
  "    WHEN Age <= 30 THEN '19-30'\n" +
  "    WHEN Age <= 45 THEN '31-45'\n" +
  "    WHEN Age <= 60 THEN '46-60'\n" +
  "    WHEN Age <= 75 THEN '61-75'\n" +
  "    ELSE '76+'\n" +
  "  END AS age_class,\n" +
  "  COUNT(*) AS total,\n" +
  "  SUM(Survived) AS survived,\n" +
  "  ROUND(SUM(Survived) * 100.0 / COUNT(*), 2) AS survival_percentage\n" +
  "FROM Passengers\n" +
  "WHERE Age IS NOT NULL AND Age >= 0\n" +
  "GROUP BY age_class\n" +
  "ORDER BY age_class;\n";
const GETPASSENGERCOUNTSQUERY = "SELECT count(*) FROM Passengers";
const GETPASSENGERCOUNTBYAGE  =
  "SELECT\n" +
  "  CASE\n" +
  "    WHEN Age IS NULL OR Age < 0 THEN NULL\n" +
  "    WHEN Age <= 11 THEN '00-11'\n" +
  "    WHEN Age <= 18 THEN '12-18'\n" +
  "    WHEN Age <= 30 THEN '19-30'\n" +
  "    WHEN Age <= 45 THEN '31-45'\n" +
  "    WHEN Age <= 60 THEN '46-60'\n" +
  "    WHEN Age <= 75 THEN '61-75'\n" +
  "    ELSE '76+'\n" +
  "  END AS age_class,\n" +
  "  COUNT(*) AS passenger_count\n" +
  "FROM Passengers\n" +
  "WHERE Age IS NOT NULL AND Age >= 0\n" +
  "GROUP BY age_class\n" +
  "ORDER BY age_class;";


const GETMOSTLIKELYSURVIVORQUERY = "SELECT\n" +
  "  Embarked,\n" +
  "  COUNT(*)            AS total,\n" +
  "  SUM(Survived)       AS survived\n" +
  "FROM Passengers\n" +
  "WHERE Embarked IS NOT NULL AND Embarked <> ''\n" +
  "GROUP BY Embarked;\n";
const GETAVERAGEFAREPERCLASSQUERY = "SELECT\n" +
  "  Pclass,\n" +
  "  ROUND(AVG(Fare), 2) AS avgFare\n" +
  "FROM Passengers\n" +
  "GROUP BY Pclass\n" +
  "ORDER BY Pclass;\n";
const ADDPASSENGERQUERY = "INSERT INTO Passengers (PassengerId, Survived, Pclass, Name, Sex, Age, SibSp, Parch, Ticket, Fare, Cabin, Embarked, Latitude, Longitude) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);";


export async function getAllPassengers() {
  return await executeWithResult(GETALLPASSENGERSQUERY);
}
export async function getEmbarkmentLocations(){
  return await executeWithResult(GETEMBARKMENTLOCATIONSQUERY);
}

export async function getSurvivorPercentageByAge(){
  return await executeWithResult(GETSURVIVORPERCENTAGEBYAGE);
}

export async function getPassengerCount(query){
  if (Object.keys(query).length === 0)   return await executeWithResult(GETPASSENGERCOUNTSQUERY);
  return await executeWithResult(GETPASSENGERCOUNTBYAGE);
}

export async function getMostLikelySurvivor(){
  const data = await executeWithResult(GETMOSTLIKELYSURVIVORQUERY);

  const result = {};

  data.forEach(row => {
    const embarkPoint = EMBARK_CODE_MAP[row.Embarked];
    if (embarkPoint && embarkPoint.length > 1) {
      result[embarkPoint] = {
        survived: row.survived,
        total: row.total
      };
    }
  });

  return getSurvivalPercentages(result);
}

export async function getAverageFarePerClass(){
  const data = await executeWithResult(GETAVERAGEFAREPERCLASSQUERY);
  const result = {};
  data.forEach(row => {
    result[row.Pclass] = row.avgFare.toFixed
      ? row.avgFare.toFixed(2)
      : Number(row.avgFare).toFixed(2);
  });
  return result;
}

export async function addPassenger(body) {
  console.log(body.Latitude, body.Longitude);
    await executeWithoutResult(ADDPASSENGERQUERY,
      body.PassengerId,
      body.Survived,
      body.Pclass,
      body.Name,
      body.Sex,
      body.Age,
      body.SibSp,
      body.Parch,
      body.Ticket,
      body.Fare,
      body.Cabin,
      body.Embarked,
      body.Latitude,
      body.Longitude
    );
}
