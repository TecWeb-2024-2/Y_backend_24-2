const Router = require('koa-router');
const { Room } = require('../models');
const { getWss } = require('../services/websocket');
const WebSocket = require('ws');

const router = new Router();


/* RUTAS */

// Get all rooms
router.get('/', async (ctx) => {
  try {
    const rooms = await Room.findAll();
    // Rooms empty
    if (rooms.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron salas' };
    }
    else {
      ctx.status = 200;
      ctx.body = rooms;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get room by id
router.get('/:id', async (ctx) => {
  try {
    const room = await Room.findByPk(ctx.params.id);
    // Player not found
    if (!room) {
      ctx.status = 404;
      ctx.body = { message: 'Sala no encontrada' };
    }
    else {
      ctx.status = 200;
      ctx.body = room;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post room
router.post('/', async (ctx) => {
  try {
    console.log("Cuerpo de la solicitud:", ctx.request.body);  // Ver qué datos llegan
    const room = await Room.create(ctx.request.body);

    // Emitir un mensaje a todos los clientes conectados mediante WebSocket
    const wss = getWss();
    console.log("Sending message to clients from room");
    //console.log(wss);
    //console.log(wss.clients);
    if (wss && wss.clients.size > 0) {
      const sentClients = new Set(); // Para rastrear los clientes a los que ya se envió el mensaje
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN && !sentClients.has(client)) {
          // Enviar un mensaje de notificación y registrar al cliente
          console.log('Sending roomCreated message to client');
          client.send(JSON.stringify({ type: 'roomCreated', payload: room }));
          sentClients.add(client);
        }
      });
    }

    ctx.status = 201;
    ctx.body = room;
  }
  catch (error) {
    console.error("Error al crear la sala:", error);  // Mostrar el error completo
    // Error de validación
    if (error.name === 'SequelizeValidationError') {
      ctx.status = 422;
      ctx.body = {
        error: 'Error de validación',
        details: error.errors.map((e) => e.message)
      };
    }
    // Error de servidor
    else {
      ctx.status = 500;
      ctx.body = { error: 'Error en el servidor' };
    }
  }
});

// Put (update) room
router.put('/:id', async (ctx) => {
  try {
      const room = await Room.findByPk(ctx.params.id);
      if (!room) {
          ctx.status = 404;
          ctx.body = { error: 'Sala no encontrada' };
          return;
      }

      await room.update(ctx.request.body);

      // Emitir mensaje WebSocket para notificar cambios en la sala
      const wss = getWss();
      if (wss && wss.clients.size > 0) {
          wss.clients.forEach(client => {
              if (client.readyState === WebSocket.OPEN) {
                  client.send(JSON.stringify({ type: 'roomUpdated', payload: room }));
              }
          });
      }

      ctx.status = 200;
      ctx.body = room;
  } catch (error) {
      // Error de validación.
    if (error.name === 'SequelizeValidationError') {
      ctx.status = 422;
      ctx.body = {
        error: 'Error de validación',
        details: error.errors.map((e) => e.message)
      };
    }
    // Error de servidor.
    else {
      ctx.status = 500;
      ctx.body = { error: 'Error en el servidor' };
    }
  }
});

// Delete room
router.delete('/:id', async (ctx) => {
  try {
      const room = await Room.findByPk(ctx.params.id);

      if (!room) {
          ctx.status = 404;
          ctx.body = { message: 'Sala no encontrada' };
          return;
      }

      await room.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Sala eliminada' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;