import { createContext, useState, useContext } from "react";

export const SearchPropertyContext = createContext();

export const SearchPropertyProvider = ({ children }) => {
  const [propertyCity, setPropertyCity] = useState("");

  return (
    <SearchPropertyContext.Provider value={{ propertyCity, setPropertyCity }}>
      {children}
    </SearchPropertyContext.Provider>
  );
};

// Custom hook to consume the city context easily
export const usePropertyCity = () => useContext(SearchPropertyContext);