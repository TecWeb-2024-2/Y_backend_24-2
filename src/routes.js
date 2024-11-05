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
const board = require('./routes/board');
const combat = require('./routes/combat');
const piece = require('./routes/piece');
const piecestatus = require('./routes/piecestatus');
const player = require('./routes/player');
const playerpiece = require('./routes/playerpiece');
const room = require('./routes/room');
const session = require('./routes/session');
const skill = require('./routes/skill');
const skillstatus = require('./routes/skillstatus');
const square = require('./routes/square');
const squarestatus = require('./routes/squarestatus');
const user = require('./routes/user');

const router = new Router();


// Conectar rutas al router principal

// Example
// Conectamos el router de welcome al router principal
router.use("/welcome", welcome.routes());

router.use(authRoutes.routes());
router.use('/administrators', administrator.routes());
router.use('/boards', board.routes());
router.use('/combats', combat.routes());
router.use('/pieces', piece.routes());
router.use('/piecestatuses', piecestatus.routes());
router.use('/players', player.routes());
router.use('/playerpieces', playerpiece.routes());
router.use('/rooms', room.routes());
router.use('/sessions', session.routes());
router.use('/skills', skill.routes());
router.use('/skillstatuses', skillstatus.routes());
router.use('/squares', square.routes());
router.use('/squarestatuses', squarestatus.routes());

// Desde esta linea en adelante, todas las rutas requieren un JWT 
router.use(jwtMiddleware({ secret: process.env.JWT_SECRET }))
router.use('/users', user.routes());
router.use('/scope-example', scopeProtectedRoutes.routes())


module.exports = router;