const Router = require('koa-router');
const { Session } = require('../models');


const router = new Router();


/* RUTAS */

// Get all sessions
router.get('/', async (ctx) => {
  try {
    const sessions = await Session.findAll();
    // Sessions empty
    if (sessions.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron sesiones de juego' };
    }
    else {
      ctx.status = 200;
      ctx.body = sessions;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get session by id
router.get('/:id', async (ctx) => {
  try {
    const session = await Session.findByPk(ctx.params.id);
    // Session not found
    if (!session) {
      ctx.status = 404;
      ctx.body = { message: 'Sesión de juego no encontrada' };
    }
    else {
      ctx.status = 200;
      ctx.body = session;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post session
router.post('/', async (ctx) => {
  try {
    const session = await Session.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = session;
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Put (update) session
router.put('/:id', async (ctx) => {
  try {
      const session = await Session.findByPk(ctx.params.id);
      if (!session) {
          ctx.status = 404;
          ctx.body = { error: 'Sesión de juego no encontrada' };
          return;
      }

      await session.update(ctx.request.body);
      ctx.status = 200;
      ctx.body = session;
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

// Delete session
router.delete('/:id', async (ctx) => {
  try {
      const session = await Session.findByPk(ctx.params.id);

      if (!session) {
          ctx.status = 404;
          ctx.body = { message: 'Sesión de juego no encontrada' };
          return;
      }

      await session.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Sesión de juego eliminada' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;