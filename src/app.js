const koa = require('koa');
const KoaLogger = require('koa-logger');
const { koaBody } = require('koa-body');
const router = require('./routes.js');
const orm = require("./models");

const app = new koa();

app.context.orm = orm;

// Middlewares proporcionados por Koa
app.use(KoaLogger());
app.use(koaBody());

// koa-router
app.use(router.routes());

// Middlewares perzonalidos ...
app.use((ctx, next) => {
  ctx.body = "Hello, world!";
});

module.exports = app;
