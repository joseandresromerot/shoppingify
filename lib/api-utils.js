/**
 * API utilities for error handling and logging
 */

/**
 * Handles API errors in a consistent way
 * @param {Error} error - The error object
 * @param {Object} res - Next.js response object
 * @param {string} defaultMessage - Default error message to show to users
 */
export function handleApiError(error, res, defaultMessage = "An error occurred") {
  // Log the full error server-side for debugging
  console.error('API Error:', error);

  // Don't expose internal error details to the client in production
  const isDevelopment = process.env.NODE_ENV === 'development';
  const errorMessage = isDevelopment ? error.message : defaultMessage;

  res.status(500).json({
    success: false,
    message: errorMessage
  });
}

/**
 * Validates required environment variables
 * @param {string[]} requiredVars - Array of required environment variable names
 * @throws {Error} If any required variable is missing
 */
export function validateEnvVars(requiredVars) {
  const missing = requiredVars.filter(varName => !process.env[varName]);

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}`
    );
  }
}

/**
 * Validates request method
 * @param {Object} req - Next.js request object
 * @param {Object} res - Next.js response object
 * @param {string|string[]} allowedMethods - Allowed HTTP method(s)
 * @returns {boolean} True if method is allowed, false otherwise
 */
export function validateMethod(req, res, allowedMethods) {
  const methods = Array.isArray(allowedMethods) ? allowedMethods : [allowedMethods];

  if (!methods.includes(req.method)) {
    res.status(405).json({
      success: false,
      message: `Method ${req.method} not allowed`
    });
    return false;
  }

  return true;
}
