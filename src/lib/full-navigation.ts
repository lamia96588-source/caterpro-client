const KEY = "caterpro:message";

/**
 * Loads the next page from scratch. Used when the account changes, because the
 * router remembers pages and redirects that belong to the previous account.
 */
export function goWithMessage(path: string, message: string) {
  sessionStorage.setItem(KEY, message);
  window.location.replace(path);
}

export function takeMessage() {
  const message = sessionStorage.getItem(KEY);
  sessionStorage.removeItem(KEY);
  return message;
}
