import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import AppRoutes from './routes/AppRoutes.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ToastContainer } from "react-toastify";
import { TaskProvider } from './context/TaskContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'

createRoot(document.getElementById("root")).render(
  <ThemeProvider>
    <AuthProvider>
      <TaskProvider>
        <AppRoutes />
        <ToastContainer
          position="top-right"
          autoClose={2500}
          hideProgressBar
          newestOnTop
          closeOnClick
          pauseOnHover
          draggable
          theme="light"
          closeButton={false}
          toastClassName={() =>
            "flex items-center gap-3 rounded-xl border border-[#eee5e5] bg-[#fffdfb] px-4 py-3 text-sm font-medium text-[#55464c] shadow-lg"
          }
          progressClassName="bg-[#82485a]"
        />
      </TaskProvider>
    </AuthProvider>
    ,
  </ThemeProvider>,
);
