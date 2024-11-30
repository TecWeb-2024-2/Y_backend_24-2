const WebSocket = require('ws'); // Importa ws para WebSockets
const { v4: uuidv4 } = require('uuid'); // Importa uuid para generar identificadores únicos

let wss;

// Almacena clientes con sus identificadores
const clients = new Map();

function initializeWebSocketServer(server) {
  wss = new WebSocket.Server({ server });

  wss.on('connection', (ws) => {
    const clientId = uuidv4(); // Genera un identificador único para el cliente
    clients.set(clientId, ws); // Guarda la conexión en el mapa de clientes
    console.log(`Client connected with ID: ${clientId}`);

    // Enviar un mensaje de bienvenida al cliente junto con su ID
    ws.send(
      JSON.stringify({
        message: 'Welcome to the WebSocket server!',
        clientId,
      })
    );

    // Manejar mensajes recibidos
    ws.on('message', (message) => {
      console.log(`Received from ${clientId}:`, message);
      try {
        const parsedMessage = JSON.parse(message);
  
        if (parsedMessage.type === 'startgame') {
          handleStartGame(clientId, parsedMessage);
        } else if (parsedMessage.type === 'joinRoom') {
          console.log(`Client ${clientId} joining Room:`, parsedMessage);
        } else {
          console.log(`Received unknown message type from ${clientId}:`, parsedMessage);
        }
      } catch (error) {
        console.error(`Error parsing message from ${clientId}:`, error);
      }
    });

    // Manejar desconexión del cliente
    ws.on('close', (code, reason) => {
      console.log(`Client ${clientId} disconnected. Code: ${code}, Reason: ${reason}`);
      clients.delete(clientId); // Elimina el cliente del mapa
    });

    // Manejar errores
    ws.on('error', (error) => {
      console.error(`WebSocket error from client ${clientId}:`, error);
    });
  });
}

function handleStartGame(clientId, message) {
  console.log(`Starting game for client ${clientId} with data:`, message);

  const { gameId } = message.payload;

  console.log(`gameId received from fronted: ${gameId}`);

  const response = {
    type: 'startgame_ack',
    message: 'Game started successfully',
    gameId: gameId, // Devuelve el gameId recibido en el mensaje por el cliente que crea el juego
    clientId,
  };

  // Enviar una confirmación al cliente
  const client = clients.get(clientId);
  if (client && client.readyState === WebSocket.OPEN) {
    client.send(JSON.stringify(response));
    console.log(`Starting game message sent to the client`);
  }
}

function getWss() {
  return wss;
}

// Opcional: Obtener un cliente por su ID
function getClientById(clientId) {
  return clients.get(clientId);
}

module.exports = {
  initializeWebSocketServer,
  getWss,
  getClientById, // Exporta la función para obtener clientes por ID si es necesario
};
