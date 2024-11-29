const app = require('./app');
const db = require('./models');
const http = require('http'); // Importa el módulo HTTP
const WebSocket = require('ws'); // Importa ws para WebSockets
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 3000;

// Crea el servidor HTTP con la app de Koa
const server = http.createServer(app.callback());

// Crear un servidor WebSocket asociado con el servidor HTTP
const wss = new WebSocket.Server({ server });

// Configurar WebSocket
wss.on('connection', (ws) => {
  console.log('A new client connected.');

  ws.on('message', (message) => {
    console.log('received: %s', message);
  });

  ws.send(JSON.stringify({ message: 'Welcome to the WebSocket server!' }));
});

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

      // Intentar conectar WebSocket
      try {
        wss.on('listening', () => {
          console.log('WebSocket server started successfully!');
        });
      } catch (wsError) {
        console.error('Failed to start WebSocket server:', wsError);
      }
    });
  })
  .catch((error) => {
    console.log('Unable to connect to the database:', error);
  });
