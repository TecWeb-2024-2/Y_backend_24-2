// import Router from 'koa-router';
const Router = require('koa-router');
const authRoutes = require('./routes/authentication.js')

// Importar routers necesarios ...

// Example
const welcome = require('./routes/example');


const router = new Router();

// Conectar rutas al router principal

// Example
// Conectamos el router de welcome al router principal
router.use("/welcome", welcome.routes());
router.use(authRoutes.routes());

module.exports = router;