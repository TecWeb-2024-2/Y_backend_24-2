const Router = require('koa-router');
const { SquareStatus } = require('../models');


const router = new Router();


/* RUTAS */

// Get all squarestatuses
router.get('/', async (ctx) => {
  try {
    const squarestatuses = await SquareStatus.findAll();
    // SquareStatuses empty
    if (squarestatuses.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron estados de casilla' };
    }
    else {
      ctx.status = 200;
      ctx.body = squarestatuses;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get squarestatus by id
router.get('/:id', async (ctx) => {
  try {
    const squarestatus = await SquareStatus.findByPk(ctx.params.id);
    // SquareStatus not found
    if (!squarestatus) {
      ctx.status = 404;
      ctx.body = { message: 'Estado de casilla no encontrada' };
    }
    else {
      ctx.status = 200;
      ctx.body = squarestatus;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post squarestatus
router.post('/', async (ctx) => {
  try {
    const squarestatus = await SquareStatus.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = squarestatus;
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

// Put (update) squarestatus
router.put('/:id', async (ctx) => {
  try {
      const squarestatus = await SquareStatus.findByPk(ctx.params.id);
      if (!squarestatus) {
          ctx.status = 404;
          ctx.body = { error: 'Estado de casilla no encontrada' };
          return;
      }

      await squarestatus.update(ctx.request.body);
      ctx.status = 200;
      ctx.body = squarestatus;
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

// Delete squarestatus
router.delete('/:id', async (ctx) => {
  try {
      const squarestatus = await SquareStatus.findByPk(ctx.params.id);
      
      if (!squarestatus) {
          ctx.status = 404;
          ctx.body = { message: 'Estado de casilla no encontrada' };
          return;
      }

      await squarestatus.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Estado de casilla eliminada' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;