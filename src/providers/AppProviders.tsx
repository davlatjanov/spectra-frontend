import React from "react";
import { Provider } from "react-redux";
import { store } from "../store/store";
import { CartProvider } from "../contexts/CartContext";
import { AuthProvider } from "../contexts/AuthContext";

interface AppProvidersProps {
  children: React.ReactNode;
}

const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <Provider store={store}>
      <AuthProvider>
        <CartProvider>{children}</CartProvider>
      </AuthProvider>
    </Provider>
  );
};

export default AppProviders;
