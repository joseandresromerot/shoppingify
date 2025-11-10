/**
 * Application-wide constants
 * Centralized place for magic strings and configuration values
 */

/**
 * HTTP Status Codes
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  UNPROCESSABLE_ENTITY: 422,
  INTERNAL_SERVER_ERROR: 500
};

/**
 * API Response Messages
 */
export const API_MESSAGES = {
  ITEM_ALREADY_EXISTS: "Item already exists",
  CATEGORY_ALREADY_EXISTS: "Category already exists",
  USERNAME_TAKEN: "Username already taken",
  INVALID_INPUT: "Invalid input",
  USER_NOT_LOGGED_IN: "User not logged in",
  USER_CREATED: "User created successfully! Please log in"
};

/**
 * Validation Rules
 */
export const VALIDATION = {
  MIN_PASSWORD_LENGTH: 8
};

/**
 * Database Table Names
 */
export const DB_TABLES = {
  APPUSER: 'appuser',
  ITEM: 'item',
  CATEGORY: 'category',
  SHOPPING_LIST: 'shopping_list',
  SHOPPING_LIST_ITEM: 'shopping_list_item'
};
