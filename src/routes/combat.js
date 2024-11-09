const Router = require('koa-router');
const { Combat } = require('../models');


const router = new Router();


/* RUTAS */

// Get all combats
router.get('/', async (ctx) => {
  try {
    const combats = await Combat.findAll();
    // Combats empty
    if (combats.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron combates' };
    }
    else {
      ctx.status = 200;
      ctx.body = combats;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get combat by id
router.get('/:id', async (ctx) => {
  try {
    const combat = await Combat.findByPk(ctx.params.id);
    // Combat not found
    if (!combat) {
      ctx.status = 404;
      ctx.body = { message: 'Combate no encontrado' };
    }
    else {
      ctx.status = 200;
      ctx.body = combat;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post combat
router.post('/', async (ctx) => {
  try {
    const combat = await Combat.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = combat;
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

// Put (update) combat
router.put('/:id', async (ctx) => {
  try {
      const combat = await Combat.findByPk(ctx.params.id);
      if (!combat) {
          ctx.status = 404;
          ctx.body = { error: 'Combate no encontrado' };
          return;
      }

      await combat.update(ctx.request.body);
      ctx.status = 200;
      ctx.body = combat;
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

// Delete combat
router.delete('/:id', async (ctx) => {
  try {
      const combat = await Combat.findByPk(ctx.params.id);

      if (!combat) {
          ctx.status = 404;
          ctx.body = { message: 'Combate no encontrado' };
          return;
      }

      await combat.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Combate eliminado' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;