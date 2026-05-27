const console = require("console");
const express = require("express");
const server = require("http").createServer();
const app = express();

app.get("/", function (req, res) {
  res.sendFile("index.html", { root: __dirname });
});

server.on("request", app);
server.listen(3000, function () {
  console.log("server started on port 3000");
});

process.on('SIGINT', () => {
  wss.clients.forEach(function each(client) {
    client.close();
  });
  server.close(() => {
    shutdownDB();
  })
})

// Begin websocket
const WebSocketServer = require('ws').Server;

const wss = new WebSocketServer({ server: server });

wss.on('connection', function connection(ws) {
  const numClients = wss.clients.size;
  console.log(`--> Clients connected: ${numClients}`);

  wss.broadcast(`--> Current visitors: ${numClients}`);

  ws.readyState === ws.OPEN ? ws.send('Welcome to the server via websocket!') : null;

  db.run(`INSERT INTO visitors (count, time)
    VALUES (
      ${numClients},
      datetime('now')
    )`);

  ws.on('close', function close() {
    wss.broadcast(`--> Current visitors: ${numClients}`);
    console.log('A client has disconnected');
  });
});

wss.broadcast = function broadcast(data) {
  wss.clients.forEach(client => {
    client.send(data);
  })
}

// End WebSocket

// Begin DB
const sqlite = require('sqlite3');
const db = new sqlite.Database(':memory:');

db.serialize(() => {
  db.run(`
    CREATE TABLE visitors (
      count INTEGER,
      time  TEXT
    )
    `)
});

function getCounts() {
  // .each() will execute the statement and function for each field in the table
  db.each("SELECT * FROM visitors", (err, row) => {
    console.log(row);
  })
};

// always shutdown the DB before stopping the service
// catch the SIGKILL on the server to call this method
function shutdownDB() {
  getCounts();
  console.log("Shutting down the DB...");
  db.close();
};
// End DB