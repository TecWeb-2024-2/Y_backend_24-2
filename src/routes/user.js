const Router = require('koa-router');
const router = new Router();
const { User } = require('../models');


// Método GET Users.
router.get('/', async (ctx) => {
    
    try {
        // Extraer todos los usuarios.
        const users = await User.findAll();

        // Verificar si existen recursos.
        if (users.length === 0) {
            ctx.status = 404;
            ctx.body = { message: 'No hay usuarios registrados.' };
        } else {
            ctx.status = 200;
            ctx.body = users;
        }
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
});

// Método GET User.
router.get('/:id', async (ctx) => {

    try {
        // Extraer el usuario por id.
        const user = await User.findByPk(ctx.params.id);

        // Verificar si existe el recurso.
        if (!user) {
            ctx.status = 404;
            ctx.body = { message: 'El usuario no existe.' };
        } else {
            ctx.status = 200;
            ctx.body = user;
        }
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
});

// Método POST User.
router.post('/', async (ctx) => {

    try {
        // Extraer los datos del usuario.
        const user = await User.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = user;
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

// Delete user
router.delete('/:id', async (ctx) => {
    try {
        const user = await User.findByPk(ctx.params.id);
  
        if (!user) {
            ctx.status = 404;
            ctx.body = { message: 'Usuario no encontrado' };
            return;
        }
  
        await user.destroy();
        ctx.status = 204;
        ctx.body = { message: 'Usuario eliminado' };
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
  });

module.exports = router;