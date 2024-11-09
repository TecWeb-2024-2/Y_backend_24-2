const Router = require('koa-router');
const { PieceStatus } = require('../models');


const router = new Router();


/* RUTAS */

// Get all piecestatuses
router.get('/', async (ctx) => {
  try {
    const piecestatuses = await PieceStatus.findAll();
    // PieceStatuses empty
    if (piecestatuses.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron estados de pieza' };
    }
    else {
      ctx.status = 200;
      ctx.body = piecestatuses;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get piecestatus by id
router.get('/:id', async (ctx) => {
  try {
    const piecestatus = await PieceStatus.findByPk(ctx.params.id);
    // PieceStatus not found
    if (!piecestatus) {
      ctx.status = 404;
      ctx.body = { message: 'Estado de pieza no encontrada' };
    }
    else {
      ctx.status = 200;
      ctx.body = piecestatus;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post piecestatus
router.post('/', async (ctx) => {
  try {
    const piecestatus = await PieceStatus.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = piecestatus;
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

// Put (update) piecestatus
router.put('/:id', async (ctx) => {
  try {
      const piecestatus = await PieceStatus.findByPk(ctx.params.id);
      if (!piecestatus) {
          ctx.status = 404;
          ctx.body = { error: 'Estado de pieza no encontrada' };
          return;
      }

      await piecestatus.update(ctx.request.body);
      ctx.status = 200;
      ctx.body = piecestatus;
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

// Delete piecestatus
router.delete('/:id', async (ctx) => {
  try {
      const piecestatus = await PieceStatus.findByPk(ctx.params.id);
      
      if (!piecestatus) {
          ctx.status = 404;
          ctx.body = { message: 'Estado de pieza no encontrada' };
          return;
      }

      await piecestatus.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Estado de pieza eliminada' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;