import React, { useContext } from 'react'
import {useForm} from 'react-hook-form'
import { useNavigate } from 'react-router'
import { Auth } from '../context/AuthContext'
import {toast} from 'react-toastify'

const useAuth = () => {

  const { registerUsers, setRegisterUsers, setLoggedInUser } = useContext(Auth)

  let navigate = useNavigate()

  const { 
    register, handleSubmit, reset, formState: {errors}
  } = useForm()

  const loginFormSubmit = (data) => { 
    let user = registerUsers.find((val) => {
      return val.email === data.email && val.password === data.password
    })

    if (!user) {
      toast.error("incorrect email or password.", {
        icon: "✦",
      });
      reset()
      return
    }
    setLoggedInUser(user)
    localStorage.setItem("loggedInUser", JSON.stringify(user))
    toast.success("welcome back!", {
      icon: "✦",
    });
    navigate("/main")
    reset()
  }
  
  const registerFormSubmit = (data) => { 
    let arr = [...registerUsers, data]
    setRegisterUsers(arr)
    toast.success("your account is ready!", {
      icon: "✦",
    });
    localStorage.setItem("registerUsers", JSON.stringify(arr))
    setLoggedInUser(data)
    localStorage.setItem("loggedInUser", JSON.stringify(data))
    navigate("/main")
    reset()
  }
  
  return {
    register, handleSubmit, reset, errors, loginFormSubmit, registerFormSubmit, navigate
  }
}

export default useAuth