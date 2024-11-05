const Router = require('koa-router');
const { SkillStatus } = require('../models');


const router = new Router();


/* RUTAS */

// Get all skillstatuses
router.get('/', async (ctx) => {
  try {
    const skillstatuses = await SkillStatus.findAll();
    // SkillStatuses empty
    if (skillstatuses.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron estados de habilidad' };
    }
    else {
      ctx.status = 200;
      ctx.body = skillstatuses;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get skillstatus by id
router.get('/:id', async (ctx) => {
  try {
    const skillstatus = await SkillStatus.findByPk(ctx.params.id);
    // SkillStatus not found
    if (!skillstatus) {
      ctx.status = 404;
      ctx.body = { message: 'Estado de habilidad no encontrada' };
    }
    else {
      ctx.status = 200;
      ctx.body = skillstatus;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post skillstatus
router.post('/', async (ctx) => {
  try {
    const skillstatus = await SkillStatus.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = skillstatus;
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

// Put (update) skillstatus
router.put('/:id', async (ctx) => {
  try {
      const skillstatus = await SkillStatus.findByPk(ctx.params.id);
      if (!skillstatus) {
          ctx.status = 404;
          ctx.body = { error: 'Estado de habilidad no encontrada' };
          return;
      }

      await skillstatus.update(ctx.request.body);
      ctx.status = 200;
      ctx.body = skillstatus;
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

// Delete skillstatus
router.delete('/:id', async (ctx) => {
  try {
      const skillstatus = await SkillStatus.findByPk(ctx.params.id);
      
      if (!skillstatus) {
          ctx.status = 404;
          ctx.body = { message: 'Estado de habilidad no encontrada' };
          return;
      }

      await skillstatus.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Estado de habilidad eliminada' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;