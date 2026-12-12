// CommonJS startup entry point for cPanel / Phusion Passenger (Setup Node.js App)
process.env.NODE_ENV = process.env.NODE_ENV || 'production';
require('./dist/server.cjs');
