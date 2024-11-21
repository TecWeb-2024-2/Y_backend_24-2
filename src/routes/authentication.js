const Router = require('koa-router');
const jwt = require('jsonwebtoken');
const dotenv = require('dotenv');
const bcrypt = require('bcrypt');
const { Player } = require('../models'); 

dotenv.config();

const router = new Router();

router.post("authentication.signup", '/signup', async (ctx) => {
    const authInfo = ctx.request.body;

    // Verificar si el usuario ya existe por correo electrónico
    let player = await Player.findOne({ where: { email: authInfo.email } });
    if (player) {
        ctx.body = `The player with the email '${authInfo.email}' already exists`;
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
        player = await Player.create({
            name: authInfo.username,
            email: authInfo.email,
            password: hashPassword,
            description: authInfo.description
        });
        ctx.body = {
            username: player.name,
            email: player.email,
            "player_id": player.id  // Devuelve el id del player
        };
        ctx.status = 201;
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 500; 
    }
});

router.post("authentication.login", "/login", async (ctx) => {
    const authInfo = ctx.request.body;
    let player;

    try {
        // Buscar el player por correo electrónico
        player = await Player.findOne({ where: { email: authInfo.email } });
        if (!player) {
            ctx.body = `The player with the email '${authInfo.email}' was not found`;
            ctx.status = 404; 
            return;
        }
    } catch (error) {
        ctx.body = { error: error.message };
        ctx.status = 500;
        return;
    }

    // Comparar la contraseña proporcionada con la almacenada
    const validPassword = await bcrypt.compare(authInfo.password, player.password);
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
            subject: player.id.toString(), 
            expiresIn: expirationSeconds 
        }
    );

    ctx.body = {
        "access_token": token,
        "token_type": "Bearer",
        "expires_in": expirationSeconds,
        "player_id": player.id  // Devuelve el id del player
    };
    ctx.status = 200;
});

module.exports = router;
