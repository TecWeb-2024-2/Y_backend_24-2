const WebSocket = require('ws'); // Importa ws para WebSockets
const { v4: uuidv4 } = require('uuid'); // Importa uuid para generar identificadores únicos

let wss;

// Almacena clientes con sus identificadores
const clients = new Map();

function initializeWebSocketServer(server) {
  wss = new WebSocket.Server({ server });

  wss.on('connection', (ws) => {
    const clientId = uuidv4(); // Genera un identificador único para el cliente
    clients.set(clientId, { ws, playerId: null }); // Almacena el cliente con un objeto que incluye playerId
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
          handleStartGame(clientId, parsedMessage); // Aquí pasamos clientId y el mensaje
        } else if (parsedMessage.type === 'joinRoom') {
          const { playerId, roomId } = parsedMessage.payload; // Recibe el playerId y roomId
          console.log(`Received joinRoom message: playerId=${playerId}, roomId=${roomId}`);
          clients.set(clientId, { ...clients.get(clientId), playerId, roomId }); // Almacena el playerId y roomId
          console.log(`Player ${playerId} has joined room ${roomId} with clientId ${clientId}`);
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

  const { gameId, roomId } = message.payload; // Obtenemos el roomId directamente del mensaje

  // Aseguramos que el roomId sea un número (entero)
  const roomIdAsNumber = Number(roomId);

  // Obtener el cliente que inicia la partida
  const initiatingClient = clients.get(clientId);
  if (!initiatingClient) {
    console.error(`No se encontró el cliente ${clientId}.`);
    return;
  }

  console.log(Array.from(clients.entries()));

  // Buscar al cliente B que está en la misma sala (roomId)
  const targetClientId = Array.from(clients.entries())
    .find(([id, client]) => client.roomId === roomIdAsNumber && id !== clientId)?.[0]; // Buscar al cliente B

  if (!targetClientId) {
    console.error(`No se encontró otro cliente en la sala ${roomIdAsNumber}.`);
    return;
  } else {
    console.log(`Cliente B encontrado: ${targetClientId}`);
  }

  const targetClient = clients.get(targetClientId);

  if (targetClient && targetClient.ws.readyState === WebSocket.OPEN) {
    // Enviar el mensaje de inicio al cliente B
    const response = {
      type: 'startgame_ack',
      message: 'Game started successfully',
      gameId,
      initiator: clientId, // ID del cliente que inició la partida
    };
    targetClient.ws.send(JSON.stringify(response));
    console.log(`Mensaje enviado al cliente objetivo ${targetClientId}.`, response);
  } else {
    console.error(`El cliente objetivo ${targetClientId} no está conectado.`);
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
