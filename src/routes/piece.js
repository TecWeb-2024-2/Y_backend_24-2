const Router = require('koa-router');
const { Piece } = require('../models');

const router = new Router();

/* RUTAS */

// Get all pieces
router.get('/', async (ctx) => {
  try {
    const pieces = await Piece.findAll();

    // Pieces empty
    if (pieces.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron piezas' };
    }
    else {
      ctx.status = 200;
      ctx.body = pieces;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get piece by id
router.get('/:id', async (ctx) => {
  try {
    const piece = await Piece.findByPk(ctx.params.id);

    // Piece not found
    if (!piece) {
      ctx.status = 404;
      ctx.body = { message: 'Pieza no encontrada' };
    }
    else {
      ctx.status = 200;
      ctx.body = piece;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post piece
router.post('/', async (ctx) => {
  try {
    const piece = await Piece.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = piece;
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Delete piece
router.delete('/:id', async (ctx) => {
  try {
      const piece = await Piece.findByPk(ctx.params.id);

      if (!piece) {
          ctx.status = 404;
          ctx.body = { message: 'Pieza no encontrada' };
          return;
      }

      await piece.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Pieza eliminada' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;