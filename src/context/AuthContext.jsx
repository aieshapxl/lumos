import { createContext, useState } from "react";

export const Auth = createContext()

export const AuthProvider = ({ children }) => {

  const [loggedInUser, setLoggedInUser] = useState(() => {
    return JSON.parse(localStorage.getItem("loggedInUser")) || null
  })
  const [registerUsers, setRegisterUsers] = useState(() => {
    return JSON.parse(localStorage.getItem("registerUsers")) || [];
  })

  return <Auth.Provider value={{loggedInUser, setLoggedInUser, registerUsers, setRegisterUsers}}>{ children }</Auth.Provider>
}