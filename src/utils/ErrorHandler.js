/**
 * Comprehensive Error Handling System
 * Provides centralized error handling, logging, and user feedback
 */

// Error types
export const ErrorTypes = {
  NETWORK: 'NETWORK',
  VALIDATION: 'VALIDATION',
  AUTHENTICATION: 'AUTHENTICATION',
  AUTHORIZATION: 'AUTHORIZATION',
  NOT_FOUND: 'NOT_FOUND',
  SERVER: 'SERVER',
  CLIENT: 'CLIENT',
  WEBSOCKET: 'WEBSOCKET',
  STORAGE: 'STORAGE',
  UNKNOWN: 'UNKNOWN'
};

// Error severity levels
export const ErrorSeverity = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  CRITICAL: 'CRITICAL'
};

class ErrorHandler {
  constructor() {
    this.errorLog = [];
    this.maxLogSize = 100;
    this.retryAttempts = new Map();
    this.maxRetryAttempts = 3;

    // Set up global error handlers
    this.setupGlobalHandlers();
  }

  /**
   * Set up global error handlers
   */
  setupGlobalHandlers() {
    // Handle unhandled promise rejections
    window.addEventListener('unhandledrejection', (event) => {
      this.handleError(event.reason, {
        type: ErrorTypes.UNKNOWN,
        severity: ErrorSeverity.HIGH,
        context: 'Unhandled Promise Rejection'
      });
      event.preventDefault();
    });

    // Handle JavaScript errors
    window.addEventListener('error', (event) => {
      this.handleError(event.error, {
        type: ErrorTypes.CLIENT,
        severity: ErrorSeverity.MEDIUM,
        context: `${event.filename}:${event.lineno}:${event.colno}`
      });
    });

    // Handle React error boundaries (if using)
    window.addEventListener('react-error', (event) => {
      this.handleError(event.detail.error, {
        type: ErrorTypes.CLIENT,
        severity: ErrorSeverity.HIGH,
        context: 'React Component Error',
        componentStack: event.detail.componentStack
      });
    });
  }

  /**
   * Main error handling method
   */
  handleError(error, options = {}) {
    const errorInfo = this.processError(error, options);

    // Log the error
    this.logError(errorInfo);

    // Show user feedback based on severity and type
    this.showUserFeedback(errorInfo);

    // Report to external service (if configured)
    this.reportError(errorInfo);

    return errorInfo;
  }

  /**
   * Process and categorize error
   */
  processError(error, options) {
    const timestamp = new Date().toISOString();
    const errorId = this.generateErrorId();

    let message = 'An unexpected error occurred';
    let type = ErrorTypes.UNKNOWN;
    let severity = ErrorSeverity.MEDIUM;
    let stack = null;
    let code = null;

    // Extract error information
    if (error instanceof Error) {
      message = error.message;
      stack = error.stack;

      // Categorize based on error type
      if (error.name === 'NetworkError' || error.message.includes('fetch')) {
        type = ErrorTypes.NETWORK;
      } else if (error.name === 'ValidationError') {
        type = ErrorTypes.VALIDATION;
        severity = ErrorSeverity.LOW;
      } else if (error.name === 'TypeError' || error.name === 'ReferenceError') {
        type = ErrorTypes.CLIENT;
      }
    } else if (typeof error === 'string') {
      message = error;
    } else if (error && error.response) {
      // HTTP error response
      const status = error.response.status;
      message = error.response.data?.message || error.message || 'Server error';
      code = status;

      if (status === 401) {
        type = ErrorTypes.AUTHENTICATION;
        severity = ErrorSeverity.HIGH;
      } else if (status === 403) {
        type = ErrorTypes.AUTHORIZATION;
        severity = ErrorSeverity.HIGH;
      } else if (status === 404) {
        type = ErrorTypes.NOT_FOUND;
        severity = ErrorSeverity.LOW;
      } else if (status >= 500) {
        type = ErrorTypes.SERVER;
        severity = ErrorSeverity.HIGH;
      } else if (status >= 400) {
        type = ErrorTypes.CLIENT;
        severity = ErrorSeverity.MEDIUM;
      }
    }

    // Override with provided options
    const finalType = options.type || type;
    const finalSeverity = options.severity || severity;

    return {
      id: errorId,
      message,
      type: finalType,
      severity: finalSeverity,
      code,
      stack,
      timestamp,
      context: options.context,
      metadata: options.metadata || {}
    };
  }

  /**
   * Generate unique error ID
   */
  generateErrorId() {
    return `err_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  }

  /**
   * Log error to internal storage
   */
  logError(errorInfo) {
    this.errorLog.unshift(errorInfo);

    // Keep log size manageable
    if (this.errorLog.length > this.maxLogSize) {
      this.errorLog = this.errorLog.slice(0, this.maxLogSize);
    }

    // Console logging based on severity
    const logMethod = this.getLogMethod(errorInfo.severity);
    console[logMethod](`[${errorInfo.type}] ${errorInfo.message}`, errorInfo);
  }

  /**
   * Get appropriate console method based on severity
   */
  getLogMethod(severity) {
    switch (severity) {
      case ErrorSeverity.CRITICAL:
      case ErrorSeverity.HIGH:
        return 'error';
      case ErrorSeverity.MEDIUM:
        return 'warn';
      case ErrorSeverity.LOW:
      default:
        return 'info';
    }
  }

  /**
   * Show user-friendly feedback
   */
  showUserFeedback(errorInfo) {
    const userMessage = this.getUserMessage(errorInfo);

    // Show notification based on severity
    switch (errorInfo.severity) {
      case ErrorSeverity.CRITICAL:
      case ErrorSeverity.HIGH:
        this.showErrorNotification(userMessage);
        break;
      case ErrorSeverity.MEDIUM:
        this.showWarningNotification(userMessage);
        break;
      case ErrorSeverity.LOW:
        this.showInfoNotification(userMessage);
        break;
    }
  }

  /**
   * Get user-friendly error message
   */
  getUserMessage(errorInfo) {
    const messageMap = {
      [ErrorTypes.NETWORK]: 'Connection problem. Please check your internet connection.',
      [ErrorTypes.AUTHENTICATION]: 'Please log in to continue.',
      [ErrorTypes.AUTHORIZATION]: 'You don\'t have permission to perform this action.',
      [ErrorTypes.NOT_FOUND]: 'The requested resource was not found.',
      [ErrorTypes.SERVER]: 'Server error. Please try again later.',
      [ErrorTypes.VALIDATION]: errorInfo.message,
      [ErrorTypes.WEBSOCKET]: 'Connection lost. Attempting to reconnect...',
      [ErrorTypes.STORAGE]: 'Storage error. Please try again.',
      [ErrorTypes.CLIENT]: 'Something went wrong. Please refresh the page.',
      [ErrorTypes.UNKNOWN]: 'An unexpected error occurred. Please try again.'
    };

    return messageMap[errorInfo.type] || errorInfo.message;
  }

  /**
   * Show error notification
   */
  showErrorNotification(message) {
    this.showNotification(message, 'error');
  }

  /**
   * Show warning notification
   */
  showWarningNotification(message) {
    this.showNotification(message, 'warning');
  }

  /**
   * Show info notification
   */
  showInfoNotification(message) {
    this.showNotification(message, 'info');
  }

  /**
   * Generic notification method
   */
  showNotification(message, type = 'info') {
    // Create a simple notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Style the notification
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: '12px 16px',
      borderRadius: '4px',
      color: 'white',
      fontFamily: 'Arial, sans-serif',
      fontSize: '14px',
      zIndex: '10000',
      maxWidth: '300px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      backgroundColor: type === 'error' ? '#ef4444' :
        type === 'warning' ? '#f59e0b' : '#3b82f6'
    });

    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 5000);
  }

  /**
   * Report error to external service
   */
  reportError(errorInfo) {
    // Only report high severity errors to avoid spam
    if (errorInfo.severity === ErrorSeverity.HIGH || errorInfo.severity === ErrorSeverity.CRITICAL) {
      // In a real app, you'd send to a service like Sentry, LogRocket, etc.
      console.log('Reporting error to external service:', errorInfo);
    }
  }

  /**
   * Handle retry logic
   */
  async retry(operation, context = 'operation') {
    const attempts = this.retryAttempts.get(context) || 0;

    if (attempts >= this.maxRetryAttempts) {
      throw new Error(`Max retry attempts (${this.maxRetryAttempts}) exceeded for ${context}`);
    }

    this.retryAttempts.set(context, attempts + 1);

    try {
      const result = await operation();
      this.retryAttempts.delete(context); // Reset on success
      return result;
    } catch (error) {
      if (attempts + 1 >= this.maxRetryAttempts) {
        this.retryAttempts.delete(context);
      }
      throw error;
    }
  }

  /**
   * Get error logs
   */
  getErrorLogs() {
    return [...this.errorLog];
  }

  /**
   * Clear error logs
   */
  clearErrorLogs() {
    this.errorLog = [];
    this.retryAttempts.clear();
  }

  /**
   * Handle specific error types
   */
  handleNetworkError(error, context) {
    return this.handleError(error, {
      type: ErrorTypes.NETWORK,
      severity: ErrorSeverity.HIGH,
      context
    });
  }

  handleValidationError(error, context) {
    return this.handleError(error, {
      type: ErrorTypes.VALIDATION,
      severity: ErrorSeverity.LOW,
      context
    });
  }

  handleWebSocketError(error, context) {
    return this.handleError(error, {
      type: ErrorTypes.WEBSOCKET,
      severity: ErrorSeverity.MEDIUM,
      context
    });
  }
}

// Create singleton instance
const errorHandler = new ErrorHandler();

export default errorHandler;