import { createContext, useState } from "react";

export const SearchContext = createContext();

export const SearchProvider = ({ children }) => {
  const [city, setCity] = useState("");

  return (
    <SearchContext.Provider value={{ city, setCity }}>
      {children}
    </SearchContext.Provider>
  );
};