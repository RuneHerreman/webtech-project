import {executeWithResult} from "./data/connection.js";

const GETALLPASSENGERSQUERY = "SELECT * FROM Passengers";

export async function getAllPassengers() {
  return executeWithResult(GETALLPASSENGERSQUERY);
}
