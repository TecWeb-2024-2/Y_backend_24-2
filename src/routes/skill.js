const Router = require('koa-router');
const { Skill } = require('../models');


const router = new Router();


/* RUTAS */

// Get all skills
router.get('/', async (ctx) => {
  try {
    const skills = await Skill.findAll();
    // Skill empty
    if (skills.length === 0) {
      ctx.status = 404;
      ctx.body = { message: 'No se encontraron habilidades' };
    }
    else {
      ctx.status = 200;
      ctx.body = skills;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Get skill by id
router.get('/:id', async (ctx) => {
  try {
    const skill = await Skill.findByPk(ctx.params.id);
    // Skill not found
    if (!skill) {
      ctx.status = 404;
      ctx.body = { message: 'Habilidad no encontrada' };
    }
    else {
      ctx.status = 200;
      ctx.body = skill;
    }
  }
  catch (error) {
    ctx.status = 500;
    ctx.body = { error: error.message };
  }
});

// Post skill
router.post('/', async (ctx) => {
  try {
    const skill = await Skill.create(ctx.request.body);
    ctx.status = 201;
    ctx.body = skill;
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

// Delete skill
router.delete('/:id', async (ctx) => {
  try {
      const skill = await Skill.findByPk(ctx.params.id);

      if (!skill) {
          ctx.status = 404;
          ctx.body = { message: 'Habilidad no encontrada' };
          return;
      }

      await skill.destroy();
      ctx.status = 204;
      ctx.body = { message: 'Habilidad eliminada' };
  } catch (error) {
      ctx.status = 500;
      ctx.body = { error: error.message };
  }
});

module.exports = router;