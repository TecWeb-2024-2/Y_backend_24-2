const Router = require('koa-router');
const { Board } = require('../models');


const router = new Router();


/* RUTAS */

// Get all boards
router.get('/', async (ctx) => {
  try {
    const boards = await Board.findAll();
    // Boards empty
    if (boards.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron tableros' };
    }
    else {
      ctx.status = 200;
      ctx.body = boards;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get board by id
router.get('/:id', async (ctx) => {
  try {
    const board = await Board.findByPk(ctx.params.id);
    // Board not found
    if (!board) {
      ctx.status = 404;
      ctx.body = { message: 'Tablero no encontrado' };
    }
    else {
      ctx.status = 200;
      ctx.body = board;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post board
router.post('/', async (ctx) => {
  try {
    const board = await Board.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = board;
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

// Put (update) board
router.put('/:id', async (ctx) => {
  try {
      const board = await Board.findByPk(ctx.params.id);
      if (!board) {
          ctx.status = 404;
          ctx.body = { error: 'Tablero no encontrado' };
          return;
      }

      await board.update(ctx.request.body);
      ctx.status = 200;
      ctx.body = board;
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

// Delete board
router.delete('/:id', async (ctx) => {
  try {
      const board = await Board.findByPk(ctx.params.id);

      if (!board) {
          ctx.status = 404;
          ctx.body = { message: 'Tablero no encontrado' };
          return;
      }

      await board.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Tablero eliminado' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;