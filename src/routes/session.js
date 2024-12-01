const Router = require('koa-router');
const { Session, Piece } = require('../models');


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

// Get all pieces from session
router.get('/:id/pieces', async (ctx) => {
  try {
    const session = await Session.findByPk(ctx.params.id);
    if (!session) {
      ctx.status = 404;
      ctx.body = { message: 'Sesión de juego no encontrada' };
    }
    else {
      const pieces = await Piece.findAll({
        where: { session_id: session.id }
      });
      if (pieces.length == 0) {
        ctx.status = 404;
        ctx.body = { message: `Piezas no encontradas para la sesión ${session.id}` };
      }
      else {
        ctx.status = 200;
        ctx.body = pieces;
      }
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
})

// Post session
router.post('/', async (ctx) => {
  try {
    const session = await Session.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = session;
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