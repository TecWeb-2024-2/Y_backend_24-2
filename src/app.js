const koa = require('koa');
const KoaLogger = require('koa-logger');
const { koaBody } = require('koa-body');
const router = require('./routes.js');
const orm = require("./models");
const cors = require('@koa/cors');
const dotenv = require('dotenv');

dotenv.config();

const app = new koa();

// Configura CORS para permitir el origen del frontend
app.use(cors({
  origin: process.env.FRONTEND_URL
}));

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
