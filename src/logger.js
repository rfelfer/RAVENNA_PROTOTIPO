import winston from 'winston';

const { combine, timestamp, printf, colorize, align } = winston.format;

// Formato customizado para o console
const consoleFormat = combine(
  colorize(),
  timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  align(),
  printf(info => `[${info.timestamp}] ${info.level}: ${info.message}`)
);

// Formato para os arquivos de log
const fileFormat = combine(
  timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  printf(info => `[${info.timestamp}] ${info.level}: ${info.message}`)
);

const logger = winston.createLogger({
  level: 'info', // Nível mínimo de log a ser registrado
  transports: [
    new winston.transports.Console({ format: consoleFormat }),
    new winston.transports.File({ filename: 'logs/error.log', level: 'error', format: fileFormat }),
    new winston.transports.File({ filename: 'logs/app.log', format: fileFormat }),
  ],
});

export default logger;