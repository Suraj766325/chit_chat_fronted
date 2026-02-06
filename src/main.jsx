import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Login from './components/Login.jsx'
import Register from './components/Register.jsx'
import { Toaster } from 'react-hot-toast'
import store from './store/store.js'
import { Provider } from 'react-redux'

const router=createBrowserRouter(
  createRoutesFromElements(
    <Route  >
        <Route path='/' element={<App/>}/>
        <Route path='/login' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <>
    <Toaster position="top-right" />
    <Provider store={store}>
      <RouterProvider router={router}/>
    </Provider>
    
  </>,
)
