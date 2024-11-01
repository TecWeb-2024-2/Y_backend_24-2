const Router = require('koa-router');

const router = new Router();

router.get("welcome", "/", async (ctx) => {
  ctx.body = "Welcome to AKingDrez";
});

module.exports = router;
