import { createContext, useContext, ReactNode } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../store/store";
import { setUser, logout as logoutAction } from "../store/slices/authSlice";
import AuthService from "../api/AuthService";

interface AuthContextType {
  user: any | null;
  token: string | null;
  loading: boolean;
  error: string | null;
  login: (memberNick: string, memberPassword: string) => Promise<void>;
  signup: (userData: any) => Promise<void>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const authService = new AuthService();

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, token, loading, error } = useSelector(
    (state: RootState) => state.auth
  );

  const login = async (memberNick: string, memberPassword: string) => {
    try {
      const member = await authService.login({ memberNick, memberPassword });
      dispatch(setUser(member));
      // Token is stored in cookies by backend
    } catch (err: any) {
      throw err;
    }
  };

  const signup = async (userData: any) => {
    try {
      const member = await authService.signup(userData);
      dispatch(setUser(member));
    } catch (err: any) {
      throw err;
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
      dispatch(logoutAction());
    } catch (err: any) {
      console.error("Logout error:", err);
    }
  };

  const value = {
    user,
    token,
    loading,
    error,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
