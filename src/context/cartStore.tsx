import React, { createContext, useContext } from "react";
import type { ElementArr } from "../data/myCart";

// 1. Interfaz para tipar los datos que viajan en el contexto
interface CartContextType {
  onClickInfo: (id: string) => void;
  statePrdt: ElementArr[]
  setPrdt: (n: ElementArr[]) => void

}

// 2. Creamos el contexto nativo de React
const CartContext = createContext<CartContextType | undefined>(undefined);

// 3. Tipamos las Props del proveedor para aceptar componentes hijos (children)
interface CartProviderProps extends CartContextType {
  children: React.ReactNode;
}

// 4. El componente Proveedor que envolverá tu aplicación o pantalla
export const CartProvider: React.FC<CartProviderProps> = ({ children, onClickInfo, statePrdt, setPrdt }) => {
  return (
    <CartContext.Provider value={{ onClickInfo, statePrdt, setPrdt }}>
      {children}
    </CartContext.Provider>
  );
};

// 5. El Hook personalizado para que los hijos consuman la información de manera limpia
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe ser utilizado dentro de un CartProvider");
  }
  return context;
};