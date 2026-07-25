import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from "./Components/Home/Home";
import Layout from "./Layout";
import About from "./Components/About/About";
import Contact from './Components/ContactUs/Contact.jsx';
import User from './Components/User/User.jsx';
import Github, { githubInfoLoader } from './components/Github/Github.jsx'

const router = createBrowserRouter([
  
  {
    path:'/',
    element : <Layout/>,
    children:[
      {
        path:"",
        element:<Home/>
      },
      {
        path:"about",
        element : <About/>
      },
      {
        path:"contact",
        element : <Contact/>
      },
      {
        path:"user/:userid",
        element : <User/>
      }
  
    ]
  }
]
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)
