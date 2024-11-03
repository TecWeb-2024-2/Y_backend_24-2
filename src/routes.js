// import Router from 'koa-router';
const Router = require('koa-router');
const users = require('./routes/users.js');
const authRoutes = require('./routes/authentication.js')
const jwtMiddleware = require('koa-jwt')
const dotenv = require('dotenv');
const scopeProtectedRoutes = require('./routes/scopeExample.js')

dotenv.config();
// Importar routers necesarios ...

// Example
const welcome = require('./routes/example');


const router = new Router();

// Conectar rutas al router principal

// Example
// Conectamos el router de welcome al router principal
router.use("/welcome", welcome.routes());
router.use(authRoutes.routes());

// Desde esta linea en adelante, todas las rutas requieren un JWT 
router.use(jwtMiddleware({ secret: process.env.JWT_SECRET }))

router.use('/users', users.routes());
router.use('/scope-example', scopeProtectedRoutes.routes())

module.exports = router;