import { useContext, useReducer } from "react";
import { createContext } from "react";

const AuthContext = createContext();
const intialState = {
  user: {},
  isAuthenticated: false,
};
const FAKE_USER = {
  name: "ABOOD",
  email: "abdelrahman.steit@outlook.com",
  password: "just a test",
  avatar: "https://i.avatar.cc/100?u=zz",
};
function reducer(state, action) {
  switch (action.type) {
    case "login":
      return {
        ...state,
        user: action.paylod,
        isAuthenticated: true,
      };
    case "logout":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
      };
    default:
      throw new Error("Unknown Action Type");
  }
}
function AuthProvider({ children }) {
  const [{ user, isAuthenticated }, dispatch] = useReducer(
    reducer,
    intialState,
  );
  function login(email, password) {
    if (email === FAKE_USER.email && password === FAKE_USER.password)
      dispatch({ type: "login", paylod: FAKE_USER });
  }
  function logout() {
    dispatch({ type: "logout" });
  }
  return (
    <AuthContext.Provider value={{ login, user, isAuthenticated, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined)
    throw new Error("AuthContext is used outside of provider");
  return context;
}
export { AuthProvider, useAuth };
