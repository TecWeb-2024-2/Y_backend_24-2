const Router = require('koa-router');
const { Piece, PieceStatus } = require('../models');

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

// Get status from piece
router.get('/:id/status', async (ctx) => {
  try {
    const piece = await Piece.findByPk(ctx.params.id);
    if (!piece) {
      ctx.status = 404;
      ctx.body = { message: 'Pieza no encontrada' };
    }
    else {
      const pieceStatus = await PieceStatus.findOne({
        where: { piece_id: piece.id }
      });
      if (!pieceStatus) {
        ctx.status = 404;
        ctx.body = { message: `Status no encontrado para la pieza ${piece.id}` };
      }
      else {
        ctx.status = 200;
        ctx.body = pieceStatus;
      }
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
})

// Post piece
router.post('/', async (ctx) => {
  try {
    const piece = await Piece.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = piece;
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

// Put (update) piece
router.put('/:id', async (ctx) => {
  try {
      const piece = await Piece.findByPk(ctx.params.id);
      if (!piece) {
          ctx.status = 404;
          ctx.body = { error: 'Pieza no encontrada' };
          return;
      }

      await piece.update(ctx.request.body);
      ctx.status = 200;
      ctx.body = piece;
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