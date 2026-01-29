/**
 * Logger Service
 * Implements Single Responsibility Principle - Handles all logging
 */

class Logger {
  constructor() {
    this.isDevelopment = import.meta.env.DEV;
  }

  log(message, ...args) {
    if (this.isDevelopment) {
      console.log(`[LOG] ${new Date().toISOString()}:`, message, ...args);
    }
  }

  info(message, ...args) {
    if (this.isDevelopment) {
      console.info(`[INFO] ${new Date().toISOString()}:`, message, ...args);
    }
  }

  warn(message, ...args) {
    console.warn(`[WARN] ${new Date().toISOString()}:`, message, ...args);
  }

  error(message, error, ...args) {
    console.error(`[ERROR] ${new Date().toISOString()}:`, message, error, ...args);
    
    // In production, send to error tracking service (Sentry, etc.)
    if (!this.isDevelopment) {
      // TODO: Integrate error tracking service
    }
  }

  debug(message, ...args) {
    if (this.isDevelopment) {
      console.debug(`[DEBUG] ${new Date().toISOString()}:`, message, ...args);
    }
  }
}

export default new Logger();
