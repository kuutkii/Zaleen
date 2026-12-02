const winston = require('winston');
const path = require('path');
const fs = require('fs');

const logDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logDir)) {
  fs.mkdirSync(logDir, { recursive: true });
}

// P2-004: Structured logging using Winston
const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
    winston.format.errors({ stack: true }),
    winston.format.splat(),
    winston.format.json()
  ),
  defaultMeta: { service: 'printgo-backend' },
  transports: [
    new winston.transports.File({ filename: path.join(logDir, 'error.log'), level: 'error' }),
    new winston.transports.File({ filename: path.join(logDir, 'combined.log') })
  ]
});

// If we're not in production, log to the console with colors
if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.combine(
      winston.format.colorize(),
      winston.format.printf(({ timestamp, level, message, stack, ...meta }) => {
        let metaStr = '';
        try {
          // Avoid crashing on axios/circular Error objects passed as meta
          if (Object.keys(meta).length && !(Object.keys(meta).length === 1 && meta.service)) {
            metaStr = JSON.stringify(meta, (_key, value) => {
              if (typeof value === 'object' && value !== null) {
                if (value.constructor?.name === 'ClientRequest' || value.constructor?.name === 'IncomingMessage') {
                  return `[${value.constructor.name}]`;
                }
              }
              return value;
            });
          }
        } catch (_) {
          metaStr = '[unserializable meta]';
        }
        return `[${level}] ${timestamp} - ${stack || message} ${metaStr}`;
      })
    )
  }));
}

module.exports = logger;
