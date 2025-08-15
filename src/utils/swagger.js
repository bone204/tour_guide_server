const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0', // phiên bản OpenAPI
    info: {
      title: 'My API',
      version: '1.0.0',
      description: 'API documentation for my Node.js project',
    },
    servers: [
      {
        url: process.env.PORT || 5000, // base URL
      },
    ],
  },
  apis: ['./routes/*.js'], // nơi chứa các file định nghĩa API
};

const swaggerSpec = swaggerJsdoc(options);

function swaggerDocs(app) {
  app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`📚 Swagger docs available at http://localhost:5000/api-docs`);
}

module.exports = swaggerDocs;
