// FIX: Removed unused imports. The import for `AuthContext` was causing an error
// because it is not exported from `../context/AuthContext`.

// This is a re-export to simplify imports. The main logic is in AuthContext.
// Keeping this file allows for future expansion if needed.
export { useAuth } from '../context/AuthContext';
