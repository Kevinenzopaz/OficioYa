import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserContextProvider(props) {
  const [contextData, setContextData] = useState(() => {
    const savedData = localStorage.getItem('userContext');
    return savedData ? JSON.parse(savedData) : {};
  });

  useEffect(() => {
    localStorage.setItem('userContext', JSON.stringify(contextData));
  }, [contextData]);

  return (
    <UserContext.Provider value={{ contextData, setContextData }}>
      {props.children}
    </UserContext.Provider>
  );
}