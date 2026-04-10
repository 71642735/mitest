export const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'MITEST API',
    version: '1.0.0',
    description: 'API for PERFECT GARAGE Application',
  },
  servers: [
    {
      url: `${process.env.PROTOCOL}://${process.env.HOST}`,
    },
  ],
  paths: {},
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    Error413Response: {
      type: 'object',
      properties: {
        error: { type: 'string', example: 'Data too long' },
        field: { type: 'string', example: 'contact_number' },
      },
    },
  },
};
