/**
 * State Management Utilities
 * Provides global state management with persistence, synchronization,
 * undo/redo functionality, state history, validation, and computed properties.
 */

const STATE_STORAGE_KEY = 'app_state';
const HISTORY_LIMIT = 50;

let state = {};
let listeners = [];
let history = [];
let historyIndex = -1;
let computedProperties = {};
let validators = {};
let middleware = [];

/**
 * Initialize state
 * @param {Object} initialState - Initial state object
 */
export function initState(initialState = {}) {
  state = { ...initialState };
  history = [{ ...state }];
  historyIndex = 0;
  notifyListeners();
}

/**
 * Get current state
 * @returns {Object} Current state
 */
export function getState() {
  return { ...state };
}

/**
 * Set state
 * @param {Object|Function} updater - New state or update function
 */
export function setState(updater) {
  const prevState = { ...state };
  const newState = typeof updater === 'function' ? updater(prevState) : { ...state, ...updater };

  // Apply middleware
  let processedState = newState;
  for (const fn of middleware) {
    processedState = fn(processedState, prevState);
  }

  // Validate state
  if (!validateState(processedState)) {
    console.error('State validation failed');
    return;
  }

  state = processedState;

  // Add to history
  addToHistory(state);

  // Notify listeners
  notifyListeners();

  // Persist state
  persistState();
}

/**
 * Subscribe to state changes
 * @param {Function} listener - Callback function
 * @returns {Function} Unsubscribe function
 */
export function subscribe(listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

/**
 * Notify all listeners
 */
function notifyListeners() {
  listeners.forEach((listener) => listener(state));
}

/**
 * Add state to history
 * @param {Object} newState - State to add
 */
function addToHistory(newState) {
  // Remove any future states if we're not at the end
  if (historyIndex < history.length - 1) {
    history = history.slice(0, historyIndex + 1);
  }

  // Add new state
  history.push({ ...newState });

  // Limit history size
  if (history.length > HISTORY_LIMIT) {
    history = history.slice(-HISTORY_LIMIT);
  }

  historyIndex = history.length - 1;
}

/**
 * Undo last state change
 */
export function undo() {
  if (historyIndex > 0) {
    historyIndex--;
    state = { ...history[historyIndex] };
    notifyListeners();
    persistState();
  }
}

/**
 * Redo last undone state change
 */
export function redo() {
  if (historyIndex < history.length - 1) {
    historyIndex++;
    state = { ...history[historyIndex] };
    notifyListeners();
    persistState();
  }
}

/**
 * Check if can undo
 * @returns {boolean} True if can undo
 */
export function canUndo() {
  return historyIndex > 0;
}

/**
 * Check if can redo
 * @returns {boolean} True if can redo
 */
export function canRedo() {
  return historyIndex < history.length - 1;
}

/**
 * Get state history
 * @returns {Object[]} State history
 */
export function getHistory() {
  return [...history];
}

/**
 * Clear state history
 */
export function clearHistory() {
  history = [{ ...state }];
  historyIndex = 0;
}

/**
 * Register computed property
 * @param {string} name - Property name
 * @param {Function} compute - Computation function
 */
export function computed(name, compute) {
  computedProperties[name] = compute;
}

/**
 * Get computed property value
 * @param {string} name - Property name
 * @returns {any} Computed value
 */
export function getComputed(name) {
  if (computedProperties[name]) {
    return computedProperties[name](state);
  }
  return undefined;
}

/**
 * Register state validator
 * @param {string} key - State key to validate
 * @param {Function} validator - Validation function
 */
export function registerValidator(key, validator) {
  validators[key] = validator;
}

/**
 * Validate state
 * @param {Object} stateToValidate - State to validate
 * @returns {boolean} True if valid
 */
function validateState(stateToValidate) {
  for (const [key, validator] of Object.entries(validators)) {
    if (!validator(stateToValidate[key], stateToValidate)) {
      return false;
    }
  }
  return true;
}

/**
 * Add middleware
 * @param {Function} fn - Middleware function
 */
export function addMiddleware(fn) {
  middleware.push(fn);
  return () => {
    middleware = middleware.filter((m) => m !== fn);
  };
}

/**
 * Persist state to storage
 */
function persistState() {
  try {
    localStorage.setItem(STATE_STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to persist state:', error);
  }
}

/**
 * Load persisted state
 * @returns {Object|null} Persisted state or null
 */
export function loadPersistedState() {
  try {
    const persisted = localStorage.getItem(STATE_STORAGE_KEY);
    return persisted ? JSON.parse(persisted) : null;
  } catch (error) {
    console.error('Failed to load persisted state:', error);
    return null;
  }
}

/**
 * Clear persisted state
 */
export function clearPersistedState() {
  localStorage.removeItem(STATE_STORAGE_KEY);
}

/**
 * Create selector
 * @param {Function} selector - Selector function
 * @returns {Function} Memoized selector
 */
export function createSelector(selector) {
  let lastState = null;
  let lastResult = null;

  return (state) => {
    if (state === lastState) {
      return lastResult;
    }
    lastState = state;
    lastResult = selector(state);
    return lastResult;
  };
}

/**
 * Create action
 * @param {string} type - Action type
 * @param {Function} payloadCreator - Payload creator function
 * @returns {Function} Action creator
 */
export function createAction(type, payloadCreator) {
  return (...args) => ({
    type,
    payload: payloadCreator ? payloadCreator(...args) : args[0],
  });
}

/**
 * Create reducer
 * @param {Object} initialState - Initial state
 * @param {Object} handlers - Action handlers
 * @returns {Function} Reducer function
 */
export function createReducer(initialState, handlers) {
  return (state = initialState, action) => {
    if (handlers[action.type]) {
      return handlers[action.type](state, action);
    }
    return state;
  };
}

/**
 * Combine reducers
 * @param {Object} reducers - Object of reducers
 * @returns {Function} Combined reducer
 */
export function combineReducers(reducers) {
  return (state = {}, action) => {
    const nextState = {};
    let hasChanged = false;

    for (const [key, reducer] of Object.entries(reducers)) {
      const previousStateForKey = state[key];
      const nextStateForKey = reducer(previousStateForKey, action);
      nextState[key] = nextStateForKey;
      hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
    }

    return hasChanged ? nextState : state;
  };
}

/**
 * Create store
 * @param {Function} reducer - Reducer function
 * @param {Object} preloadedState - Preloaded state
 * @param {Function} enhancer - Store enhancer
 * @returns {Object} Store
 */
export function createStore(reducer, preloadedState, enhancer) {
  if (typeof enhancer === 'function') {
    return enhancer(createStore)(reducer, preloadedState);
  }

  let currentState = preloadedState;
  let currentListeners = [];

  const getState = () => currentState;

  const subscribe = (listener) => {
    currentListeners.push(listener);
    return () => {
      currentListeners = currentListeners.filter((l) => l !== listener);
    };
  };

  const dispatch = (action) => {
    currentState = reducer(currentState, action);
    currentListeners.forEach((listener) => listener());
    return action;
  };

  dispatch({ type: '@@INIT' });

  return { getState, subscribe, dispatch };
}

/**
 * State synchronization
 */
export const sync = {
  /**
   * Sync state with server
   * @param {string} endpoint - Sync endpoint
   * @returns {Promise<void>}
   */
  async withServer(endpoint) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state),
      });
      const serverState = await response.json();
      setState(serverState);
    } catch (error) {
      console.error('Failed to sync with server:', error);
    }
  },

  /**
   * Sync state with another tab
   * @param {string} channel - Broadcast channel name
   */
  withTab(channel = 'state_sync') {
    const broadcastChannel = new BroadcastChannel(channel);

    broadcastChannel.onmessage = (event) => {
      if (event.data.type === 'STATE_UPDATE') {
        setState(event.data.state);
      }
    };

    // Store original setState for reference
    const _originalSetState = setState;
    // Tab sync is handled through broadcast channel messages
    // The original setState continues to work normally

    return () => broadcastChannel.close();
  },
};

export default {
  initState,
  getState,
  setState,
  subscribe,
  undo,
  redo,
  canUndo,
  canRedo,
  getHistory,
  clearHistory,
  computed,
  getComputed,
  registerValidator,
  addMiddleware,
  loadPersistedState,
  clearPersistedState,
  createSelector,
  createAction,
  createReducer,
  combineReducers,
  createStore,
  sync,
};
