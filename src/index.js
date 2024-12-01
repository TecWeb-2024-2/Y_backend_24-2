const app = require('./app');
const db = require('./models');
const http = require('http'); // Importa el módulo HTTP
const { initializeWebSocketServer } = require('./services/websocket');
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3000;

// Crea el servidor HTTP con la app de Koa
const server = http.createServer(app.callback());

initializeWebSocketServer(server);

// Intentar conectarse a la base de datos y luego iniciar el servidor
db.sequelize
  .authenticate()
  .then(() => {
    console.log('Connection to the database has been established successfully.');

    // Usa server.listen en lugar de app.listen
    server.listen(PORT, (error) => {
      if (error) {
        return console.error("Failed to start the server:", error);
      }
      console.log(`Listening on port ${PORT}`);
      console.log('WebSocket server started successfully!'); // Se agrega aquí
    });
  })
  .catch((error) => {
    console.log('Unable to connect to the database:', error);
  });
