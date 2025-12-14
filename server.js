import express from 'express';
import {WebSocketServer} from "ws";
import cors from 'cors';
import {CustomError} from "./logic/exceptions/errorhandling.js";
import {Passenger} from "./logic/database/database-repository.js";
import basicAuth from 'express-basic-auth';

let conn;
const wss = new WebSocketServer({ port: 8080 });

const PORT = 3000;

const app = express();
const adminUsers = {admin: "1234"}

app.listen(PORT, () =>
  console.log(`H.O.S.T listening on ${PORT}`)
);

app.use(cors());
app.use(express.json());
app.use("/", express.static('public'));

app.use((err, req, res, next) => {
  if (err instanceof CustomError)
    res.status(err.statusCode).send(err.message);
  else {
    console.error(err);
    res.status(500).send("Server error");
  }
});

app.get("/passengers", (req, res, next) => {
  Passenger.getAllPassengers()
    .then(results => res.json(results))
    .catch(err => next(err));
});

app.get("/passengers/embarkment", (req, res, next) => {
  Passenger.getEmbarkmentLocations()
    .then(results => res.json(results))
    .catch(err => next(err));
});

app.get("/passengers/survivor", (req, res, next) => {
  Passenger.getMostLikelySurvivor()
    .then(results => res.json(results))
    .catch(err => next(err));
});

app.get("/passengers/fare", (req, res, next) => {
  Passenger.getAverageFarePerClass()
    .then(results => res.json(results))
    .catch(err => next(err));
});

app.get("/passengers/survivors", (req, res, next) => {
  Passenger.getSurvivorPercentageByAge()
    .then(results => res.json(results))
    .catch(err => next(err));
});

app.get("/passengers/count", (req, res, next) => {
  Passenger.getPassengerCount(req.query)
    .then(results => res.json(results))
    .catch(err => next(err));
})

app.post("/passenger",basicAuth({users: adminUsers}), async (req, res, next) => {
  Passenger.addPassenger(req.body)
    .then(() => res.status(201).send("Passenger added successfully"))
    .catch(err => next(err));
});

wss.on("connection", (ws) => {
  console.log("Client connected");

  ws.on('message', function(message) {
    const data = JSON.parse(message);
    console.log("Received:", data);

    if (data.type === "update") {
      ws.send(JSON.stringify({ type: "reload" }));
    }
  });
});