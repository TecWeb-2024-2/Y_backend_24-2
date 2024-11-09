const Router = require('koa-router');
const { Room } = require('../models');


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
    const room = await Room.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = room;
  }
  catch (error) {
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