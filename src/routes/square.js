const Router = require('koa-router');
const { Square } = require('../models');


const router = new Router();


/* RUTAS */

// Get all squares
router.get('/', async (ctx) => {
  try {
    const squares = await Square.findAll();
    // Squares empty
    if (squares.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron casillas' };
    }
    else {
      ctx.status = 200;
      ctx.body = squares;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get square by id
router.get('/:id', async (ctx) => {
  try {
    const square = await Square.findByPk(ctx.params.id);
    // Square not found
    if (!square) {
      ctx.status = 404;
      ctx.body = { message: 'Casilla no encontrada' };
    }
    else {
      ctx.status = 200;
      ctx.body = square;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post square
router.post('/', async (ctx) => {
  try {
    const square = await Square.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = square;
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

// Delete square
router.delete('/:id', async (ctx) => {
  try {
      const square = await Square.findByPk(ctx.params.id);

      if (!square) {
          ctx.status = 404;
          ctx.body = { message: 'Casilla no encontrada' };
          return;
      }

      await square.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Casilla eliminada' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;