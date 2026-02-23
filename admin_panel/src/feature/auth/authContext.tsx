import { createContext, useReducer, useContext, ReactNode } from "react";
import { authReducer } from "./authReducer";
import { AuthState, User } from "./types";
import { secureStorage } from "../../utils/secureStorage";
interface AuthContextType extends AuthState {
  login: (user: User, token: string) => void;
  logout: () => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
const initalState: AuthState = {
  user: null,
  token: null,
};
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(authReducer, initalState);
  const login = (user: User, token: string) => {
    secureStorage.set("token", token);
    dispatch({ type: "LOGIN", payload: { user, token } });
  };
  const logout = () => {
    secureStorage.remove("token");
    dispatch({ type: "LOGOUT" });
  };
  return (
    <AuthContext.Provider value={{ ...state, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth mustbe used inside provider");
  return context;
};
