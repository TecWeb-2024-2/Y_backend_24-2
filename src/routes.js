// import Router from 'koa-router';
const Router = require('koa-router');
const authRoutes = require('./routes/authentication.js')
const jwtMiddleware = require('koa-jwt')
const dotenv = require('dotenv');
const scopeProtectedRoutes = require('./routes/scopeExample.js')

dotenv.config();
// Importar routers necesarios ...

// Example
const welcome = require('./routes/example');

const administrator = require('./routes/administrator');
const combat = require('./routes/combat');
const piece = require('./routes/piece');
const piecestatus = require('./routes/piecestatus');
const player = require('./routes/player');
const room = require('./routes/room');
const session = require('./routes/session');
const skill = require('./routes/skill');
const skillstatus = require('./routes/skillstatus');

const router = new Router();


// Conectar rutas al router principal

// Example
// Conectamos el router de welcome al router principal
router.use("/welcome", welcome.routes());
router.use(authRoutes.routes());
router.use('/administrators', administrator.routes());

// Desde esta linea en adelante, todas las rutas requieren un JWT 
router.use(jwtMiddleware({ secret: process.env.JWT_SECRET }))

router.use('/combats', combat.routes());
router.use('/pieces', piece.routes());
router.use('/piecestatuses', piecestatus.routes());
router.use('/rooms', room.routes());
router.use('/sessions', session.routes());
router.use('/skills', skill.routes());
router.use('/skillstatuses', skillstatus.routes());
router.use('/players', player.routes());
router.use('/scope-example', scopeProtectedRoutes.routes())


module.exports = router;