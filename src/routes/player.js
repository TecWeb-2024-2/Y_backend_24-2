const Router = require('koa-router');
const { Player } = require('../models');
const { isAdmin } = require('../lib/auth/jwt');


const router = new Router();


/* RUTAS */

// Get all players
router.get('/', async (ctx) => {
  try {
    const players = await Player.findAll();
    // Players empty
    if (players.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron jugadores' };
    }
    else {
      ctx.status = 200;
      ctx.body = players;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get player by id
router.get('/:id', async (ctx) => {
  try {
    const player = await Player.findByPk(ctx.params.id);
    // Player not found
    if (!player) {
      ctx.status = 404;
      ctx.body = { message: 'Jugador no encontrado' };
    }
    else {
      ctx.status = 200;
      ctx.body = player;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post player
router.post('/', async (ctx) => {
  try {
    const player = await Player.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = player;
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

// Put (update) player
router.put('/:id', async (ctx) => {
  try {
      const player = await Player.findByPk(ctx.params.id);
      if (!player) {
          ctx.status = 404;
          ctx.body = { error: 'Jugador no encontrado' };
          return;
      }

      await player.update(ctx.request.body);
      ctx.status = 200;
      ctx.body = player;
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

// Delete player
router.delete('/:id', isAdmin, async (ctx) => {
  try {
      const player = await Player.findByPk(ctx.params.id);

      if (!player) {
          ctx.status = 404;
          ctx.body = { message: 'Jugador no encontrado' };
          return;
      }

      await player.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Jugador eliminado' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;