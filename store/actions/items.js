import { Types } from "../reducers/itemsReducer";

/**
 * Helper function to create simple action creators
 * Reduces boilerplate code for standard Redux actions
 * @param {string} type - Action type constant
 * @param {string} payloadKey - Key name for the payload
 * @returns {Function} Action creator function
 */
const createAction = (type, payloadKey) => (value) => ({
  type,
  payload: { [payloadKey]: value }
});

/**
 * Sets the items in the store
 * @param {Array} items - Array of shopping items
 */
export const setItems = createAction(Types.SET_ITEMS, 'items');

/**
 * Sets the active shopping list
 * @param {Object} activeShoppingList - The active shopping list object
 */
export const setActiveShoppingList = createAction(Types.SET_ACTIVE_SHOPPING_LIST, 'activeShoppingList');

/**
 * Sets the current application mode
 * @param {string} appMode - Application mode (VIEW_SHOPPING_LIST, EDIT_SHOPPING_LIST, etc.)
 */
export const setAppMode = createAction(Types.SET_APP_MODE, 'appMode');

/**
 * Sets whether the shopping list has unsaved changes
 * @param {boolean} shoppingListDirty - True if there are unsaved changes
 */
export const setShoppingListDirty = createAction(Types.SET_SHOPPING_LIST_DIRTY, 'shoppingListDirty');

/**
 * Sets the ID of the currently selected item
 * @param {string} itemId - Item identifier
 */
export const setItemId = createAction(Types.SET_ITEM_ID, 'itemId');

/**
 * Sets the available categories
 * @param {Array} categories - Array of category objects
 */
export const setCategories = createAction(Types.SET_CATEGORIES, 'categories');

/**
 * Sets the shopping list history
 * @param {Array} history - Array of past shopping lists
 */
export const setHistory = createAction(Types.SET_HISTORY, 'history');

/**
 * Sets sidebar visibility (for mobile)
 * @param {boolean} sidebarVisible - True if sidebar should be visible
 */
export const setSidebarVisible = createAction(Types.SET_SIDEBAR_VISIBLE, 'sidebarVisible');