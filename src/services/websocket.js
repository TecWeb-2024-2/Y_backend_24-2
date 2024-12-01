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
          const client = clients.get(clientId);
          if (client) {
            client.playerId = playerId;
            client.roomId = roomId;
          }
          console.log(`Player ${playerId} has joined room ${roomId} with clientId ${clientId}`);
        } else if (parsedMessage.type === 'updateBoard') {
          console.log(`actualizando movimiento para clientId: ${clientId}`)
          handleMakeMove(clientId, parsedMessage.payload);
        } else if (parsedMessage.type === 'startCombat') {
          console.log(`Comenzando combate desde clientId: ${clientId}`);
          handleStartCombat(clientId, parsedMessage.payload); // Implementar lógica específica
        } else if (parsedMessage.type === 'endCombat') {
          console.log(`Terminado combate desde clientId: ${clientId}`);
          handleEndCombat(clientId, parsedMessage.payload); // Implementar lógica específica
        } else if (parsedMessage.type === 'updatePieceStatus') {
          console.log(`actualizando estado de la pieza para clientId: ${clientId}`);
          handleUpdatePieceStatus(clientId, parsedMessage.payload);
        } else if (parsedMessage.type === 'endGame') {
            console.log(`Terminado game desde clientId: ${clientId}`);
            handleEndGame(clientId, parsedMessage.payload); // Lógica de fin de combate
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

function handleMakeMove(clientId, payload) {
  console.log(`Manejando movimiento de pieza para clientId: ${clientId}`);
  console.log(payload);
  
  // Asegúrate de que el payload tiene las propiedades correctas
  const { fromRow, fromCol, toRow, toCol } = payload; // Aquí desestructuramos el payload directamente

  // Obtener el cliente objetivo (el que no tiene el mismo clientId)
  const targetClientId = Array.from(clients.entries())
    .find(([id, client]) => id !== clientId)?.[0]; // Buscar un cliente cuyo id no sea clientId

  if (!targetClientId) {
    console.error(`No se encontró un cliente objetivo para el cliente ${clientId}.`);
    console.log('Estado actual de clients:', Array.from(clients.entries())); // **Imprime el estado**
    return;
  } else {
    console.log(`Cliente encontrado con id ${targetClientId}`);
  }

  const targetClient = clients.get(targetClientId);

  if (targetClient && targetClient.ws.readyState === WebSocket.OPEN) {
    console.log(`Enviando movimiento al cliente ${targetClientId}`);
    const type = 'updateBoard'
    targetClient.ws.send(
      JSON.stringify({
        type: type,
        payload: { type, fromRow, fromCol, toRow, toCol }, // Aquí se usan las variables desestructuradas
      })
    );
  } else {
    console.error(`No se encontró o no está conectado otro cliente con ID ${targetClientId}.`);
  }

  console.log(`Movimiento propagado para clientId ${targetClientId}:`, payload);
}

function handleStartCombat(clientId, payload) {
  const { attacker, defender, combatId } = payload;
  console.log(attacker, defender, combatId)

  // Encuentra los clientes correspondientes
  const attackerClient = clients.get(clientId);
  if (attackerClient){
    console.log(`Cliente para clienteId ${clientId} encontrado: ${attackerClient}`)
  } else {
    console.log(`Cliente no encontrado para clienteId ${clientId}`)
  }
  const defenderClientId = Array.from(clients.entries())
    .find(([id, client]) => id !== clientId)?.[0]; // Buscar un cliente cuyo id no sea clientId
  const defenderClient = clients.get(defenderClientId);
  
  if (defenderClient){
    console.log(`Cliente para clienteId ${defenderClientId} encontrado: ${defenderClient}`)
  } else {
    console.log(`Cliente no encontrado para clienteId ${defenderClientId}`)
  }

  if (attackerClient && defenderClient) {
    // Mensaje para iniciar el combate
    const startCombatMessage = JSON.stringify({
      type: 'startCombat',
      payload: { combatId, attacker, defender },
    });

    // Enviar al cliente defensor
    if (defenderClient && defenderClient.ws.readyState === WebSocket.OPEN) {
      console.log(`Enviando mensaje de startCombat de vuelta al cliente defensor`);
      defenderClient.ws.send(startCombatMessage);
    }
  } else {
    console.error("No se pudieron encontrar ambos jugadores para el combate.");
  }
}

function handleEndCombat(clientId, payload) {
  console.log(`Terminando combate en backend`);
  const { combatId, winner } = payload;

  const defenderClientId = Array.from(clients.entries())
    .find(([id, client]) => id !== clientId)?.[0]; // Buscar un cliente cuyo id no sea clientId
  const defenderClient = clients.get(defenderClientId);
  
  if (defenderClient){
    console.log(`Cliente para clienteId ${defenderClientId} encontrado: ${defenderClient}`)
  } else {
    console.log(`Cliente no encontrado para clienteId ${defenderClientId}`)
  }

  const endCombatMessage = JSON.stringify({
    type: 'endCombat',
    payload: { combatId, winner },
  });

  // Enviar al cliente defensor
  if (defenderClient && defenderClient.ws.readyState === WebSocket.OPEN) {
    console.log(`Enviando mensaje de endCombat de vuelta al cliente defensor`);
    defenderClient.ws.send(endCombatMessage);
  }
}


function handleUpdatePieceStatus(clientId, payload) {
  console.log(`Manejando actualización de estado de pieza para clientId: ${clientId}`);
  console.log(payload);

  const { target, next_target, turn_count, life, defense } = payload;

  // Obtener el cliente objetivo (el que no tiene el mismo clientId)
  const targetClientId = Array.from(clients.entries())
    .find(([id, client]) => id !== clientId)?.[0]; // Buscar un cliente cuyo id no sea clientId

  if (!targetClientId) {
    console.error(`No se encontró un cliente objetivo para el cliente ${clientId}.`);
    console.log('Estado actual de clients:', Array.from(clients.entries())); // **Imprime el estado**
    return;
  } else {
    console.log(`Cliente encontrado con id ${targetClientId}`);
  }

  const targetClient = clients.get(targetClientId);

  if (targetClient && targetClient.ws.readyState === WebSocket.OPEN) {
    console.log(`Enviando actualizacion de estado al cliente ${targetClientId}`);
    const type = 'updatePieceStatus'
    targetClient.ws.send(
      JSON.stringify({
        type: type,
        payload: { type, target, next_target, turn_count, life, defense }, // Aquí se usan las variables desestructuradas
      })
    );
  } else {
    console.error(`No se encontró o no está conectado otro cliente con ID ${targetClientId}.`);
  }

  console.log(`Actualización de estado propagada para clientId ${targetClientId}:`, payload);
}

const handleEndGame = (clientId, payload) => {
  console.log(`Terminando juego, solicitud recibida del clientId: ${clientId}`);
  const { winner, loser, stats } = payload;

  // Iterar sobre todos los clientes y enviarles el mensaje de fin de juego
  clients.forEach((client, id) => {
    // No enviar el mensaje al cliente que originó la solicitud
    if (id !== clientId) {
      console.log(`Enviando fin de combate a clientId: ${id}`);
      client.ws.send(JSON.stringify({
          type: 'endGame',
          payload: {
              winner,
              loser,
              stats
          }
      }));
    }
  });
};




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
