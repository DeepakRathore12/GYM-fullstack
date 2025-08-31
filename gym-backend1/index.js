require('dotenv').config();

const createError = require('http-errors');
const express = require('express');
// const session = require("express-session");
// const passport = require("passport");
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');
const serverless = require('serverless-http');
const path = require('path');

require('./config/db');
const indexRouter = require('./components/indexRoute');

const app = express();

// Middleware setup
app.use(logger('dev'));
app.use(cors());                    // ✅ handles preflight by default
// app.options('*', cors());        // ❌ remove this (invalid "*" with path-to-regexp)
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(bodyParser.urlencoded({ limit: '50mb', extended: true }));

// Route handling
app.use('/api/v1', indexRouter);
app.use('/airbox/api/v1', indexRouter);

// Static file handling
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'views')));

// CORS headers (optional — usually cors() is enough)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', '*');
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, XMLHttpRequest, Content-Type, Content-Length, Authorization, Accept');
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

// Error handler
app.use((err, req, res, next) => {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500).json({ error: err.message });
});

// 404
app.use('/', (req, res) => res.status(404).json({ status: false, message: 'route not found.' }));

module.exports = { app, handler: serverless(app) };
