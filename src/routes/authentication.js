const Router = require('koa-router');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const { User } = require('../models'); 

dotenv.config();

const router = new Router();

router.post("authentication.signup", '/signup', async (ctx) => {
    const authInfo = ctx.request.body;

    // Verificar si el usuario ya existe por correo electrónico
    let user = await User.findOne({ where: { email: authInfo.email } });
    if (user) {
        ctx.body = `The user with the email '${authInfo.email}' already exists`;
        ctx.status = 400;
        return;
    }

    try {
        const saltRounds = 10;
        const hashPassword = await bcrypt.hash(authInfo.password, saltRounds);
        // Crear el usuario con la contraseña hasheada
        user = await User.create({
            name: authInfo.username,
            email: authInfo.email,
            password: hashPassword,
            description: authInfo.description
        });
        ctx.body = {
            username: user.name,
            email: user.email
        };
        ctx.status = 201;
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 500; 
    }
});

router.post("authentication.login", "/login", async (ctx) => {
    const authInfo = ctx.request.body;
    let user;

    try {
        // Buscar el usuario por correo electrónico
        user = await User.findOne({ where: { email: authInfo.email } });
        if (!user) {
            ctx.body = `The user with the email '${authInfo.email}' was not found`;
            ctx.status = 404; 
            return;
        }
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 500;
        return;
    }

    // Comparar la contraseña proporcionada con la almacenada
    const validPassword = await bcrypt.compare(authInfo.password, user.password);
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
            subject: user.id.toString(), 
            expiresIn: expirationSeconds 
        }
    );

    ctx.body = {
        "access_token": token,
        "token_type": "Bearer",
        "expires_in": expirationSeconds,
    };
    ctx.status = 200;
});

module.exports = router;
