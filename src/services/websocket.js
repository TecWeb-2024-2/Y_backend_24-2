const WebSocket = require('ws'); // Importa ws para WebSockets

let wss;

function initializeWebSocketServer(server) {
  wss = new WebSocket.Server({ server });

  wss.on('connection', (ws) => {
    console.log('A new client connected.');

    ws.on('message', (message) => {
      console.log('Received:', message);
    });

    ws.on('close', (code, reason) => {
      console.log(`Client disconnected. Code: ${code}, Reason: ${reason}`);
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error);
    });

    ws.send(JSON.stringify({ message: 'Welcome to the WebSocket server!' }));
  });
}

function getWss() {
  return wss;
}

module.exports = {
  initializeWebSocketServer,
  getWss,
};
