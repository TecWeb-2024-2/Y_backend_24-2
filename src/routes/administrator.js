const Router = require('koa-router');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const { Administrator } = require('../models');

dotenv.config();

const router = new Router();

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
    const authInfo = ctx.request.body;

    // Verificar si el usuario ya existe por correo electrónico
    let admin = await Administrator.findOne({ where: { email: authInfo.email } });
    if (admin) {
        ctx.body = `The admin with the email '${authInfo.email}' already exists`;
        ctx.status = 400;
        return;
    }

    try {
        if ( authInfo.password.length < 6 ) {
            ctx.body = 'La contrasena debe tener al menos 6 caracteres';
            ctx.status = 400;
            return;
        }
        
        const saltRounds = 10;
        const hashPassword = await bcrypt.hash(authInfo.password, saltRounds);
        // Crear el usuario con la contraseña hasheada
        console.log({
            name: authInfo.name,
            email: authInfo.email,
            password: hashPassword,
            description: authInfo.description,
            designated_areas: authInfo.designated_areas ? authInfo.designated_areas : 'all'
        })
        admin = await Administrator.create({
            name: authInfo.name,
            email: authInfo.email,
            password: hashPassword,
            description: authInfo.description,
            designated_areas: authInfo.designated_areas
        });
        ctx.body = {
            username: admin.name,
            email: admin.email,
            "admin_id": admin.id  // Devuelve el id del admin
        };
        ctx.status = 201;
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 500; 
    }

});

router.post('/login', async (ctx) => {
    const authInfo = ctx.request.body;
    let admin;

    try {
        // Buscar el admin por correo electrónico
        admin = await Administrator.findOne({ where: { email: authInfo.email } });
        if (!admin) {
            ctx.body = `The admin with the email '${authInfo.email}' was not found`;
            ctx.status = 404; 
            return;
        }
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 500;
        return;
    }

    // Comparar la contraseña proporcionada con la almacenada
    const validPassword = await bcrypt.compare(authInfo.password, admin.password);
    if (!validPassword) {
        ctx.body = "Incorrect password";
        ctx.status = 401; // Credenciales incorrectas
        return;
    }

    // Generar el token JWT
    const expirationSeconds = 1 * 60 * 60 * 24;
    const JWT_PRIVATE_KEY = process.env.JWT_SECRET;
    const token = jwt.sign(
        { scope: ['user'] },
        JWT_PRIVATE_KEY,
        { 
            subject: admin.id.toString(), 
            expiresIn: expirationSeconds 
        }
    );

    ctx.body = {
        "access_token": token,
        "token_type": "Bearer",
        "expires_in": expirationSeconds,
        "admin_id": admin.id  // Devuelve el id del admin
    };
    ctx.status = 200;
})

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