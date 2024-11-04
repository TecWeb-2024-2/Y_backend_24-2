const Router = require('koa-router');
const router = new Router();
const { Administrator } = require('../models');


// Método GET Administrators.
router.get('/', async (ctx) => {
    
    try {
        // Extraer todos los administradores.
        const administrators = await Administrator.findAll();

        // Verificar si existen recursos.
        if (administrators.length === 0) {
            ctx.status = 404;
            ctx.body = { message: 'No hay administradores registrados.' };
        } else {
            ctx.status = 200;
            ctx.body = administrators;
        }
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
});

// Método GET Administrator.
router.get('/:id', async (ctx) => {

    try {
        // Extraer el administrator por id.
        const administrator = await Administrator.findByPk(ctx.params.id);

        // Verificar si existe el recurso.
        if (!administrator) {
            ctx.status = 404;
            ctx.body = { message: 'El administrator no existe.' };
        } else {
            ctx.status = 200;
            ctx.body = administrator;
        }
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
});

// Método POST Administrator.
router.post('/', async (ctx) => {

    try {
        // Extraer los datos del administrator.
        const administrator = await Administrator.create(ctx.request.body);
        ctx.status = 201;
        ctx.body = administrator;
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
            ctx.body = { error: 'Error en el servidor', message: error.message };
        }
    }
});

// Delete administrator
router.delete('/:id', async (ctx) => {
    try {
        const administrator = await Administrator.findByPk(ctx.params.id);
  
        if (!administrator) {
            ctx.status = 404;
            ctx.body = { message: 'Administrador no encontrado' };
            return;
        }
  
        await administrator.destroy();
        ctx.status = 204;
        ctx.body = { message: 'Administrador eliminado' };
    } catch (error) {
        ctx.status = 500;
        ctx.body = { error: error.message };
    }
  });

module.exports = router;