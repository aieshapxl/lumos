import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import PublicRoutes from './PublicRoutes'
import AuthLayout from '../layout/AuthLayout'
import Login from '../pages/Login'
import Register from '../pages/Register'
import ProtectedRoutes from './ProtectedRoutes'
import MainLayout from '../layout/MainLayout'
import Home from '../pages/Home'
import Tasks from '../pages/Tasks'
import Weather from '../pages/Weather'
import Books from '../pages/Books'
import SettingsPage from '../pages/SettingsPage'
import About from '../pages/About'
import Pomodoro from '../pages/Pomodoro'
import SortingHat from '../pages/SortingHat'
import HouseQuiz from '../components/HouseQuiz'

const AppRoutes = () => {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <PublicRoutes />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            { path: "", element: <Login /> },
            { path: "register", element: <Register /> },
          ],
        },
      ],
    },
    {
      path: "/main",
      element: <ProtectedRoutes />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            { path: "", element: <Home /> },
            { path: "about", element: <About /> },
            { path: "tasks", element: <Tasks /> },
            { path: "weather", element: <Weather /> },
            { path: "books", element: <Books /> },
            { path: "settings", element: <SettingsPage /> },
            { path: "pomodoro", element: <Pomodoro /> },
            { path: "sorting-hat", element: <SortingHat /> },
            { path: "house-quiz", element: <HouseQuiz /> },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />
}

export default AppRoutes