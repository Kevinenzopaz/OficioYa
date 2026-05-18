import  { createContext, useContext, useState } from "react";

 export const UserContext=createContext();

export function UserContextProvider(props){
  const [contextData,setContextData] =useState({});
  const userJson= contextData;
  return(
    <UserContext.Provider value ={{ contextData, setContextData }}>
      {props.children}
    </UserContext.Provider>
  )
}