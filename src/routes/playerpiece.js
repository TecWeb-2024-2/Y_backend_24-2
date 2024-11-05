const Router = require('koa-router');
const { PlayerPiece } = require('../models');


const router = new Router();


/* RUTAS */

// Get all playerpieces
router.get('/', async (ctx) => {
  try {
    const playerpieces = await PlayerPiece.findAll();
    // PlayerPieces empty
    if (playerpieces.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron piezas de jugador' };
    }
    else {
      ctx.status = 200;
      ctx.body = playerpieces;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get playerpiece by id
router.get('/:id', async (ctx) => {
  try {
    const playerpiece = await PlayerPiece.findByPk(ctx.params.id);
    // PlayerPiece not found
    if (!playerpiece) {
      ctx.status = 404;
      ctx.body = { message: 'Pieza de jugador no encontrada' };
    }
    else {
      ctx.status = 200;
      ctx.body = playerpiece;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post playerpiece
router.post('/', async (ctx) => {
  try {
    const playerpiece = await PlayerPiece.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = playerpiece;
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

// Delete playerpiece
router.delete('/:id', async (ctx) => {
  try {
      const playerpiece = await PlayerPiece.findByPk(ctx.params.id);

      if (!playerpiece) {
          ctx.status = 404;
          ctx.body = { message: 'Pieza de jugador no encontrada' };
          return;
      }

      await playerpiece.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Pieza de jugador eliminada' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;