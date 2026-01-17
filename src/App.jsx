import { Children, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Portfolio from "./components/Portfolio/Portfolio";
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import Layout from './components/Layout/Layout';
import Notfound from './components/Notfound/Notfound';
import Contact from './components/Contact/Contact';
import About from './components/About/About';
import Home from './components/Home/Home';
let x=createBrowserRouter([
  { path: "", element: <Layout/>,
 children: [ {path: "about",element: <About/>},
  {path:"home",element: <Home/>},
  {path: "contact",element:<Contact/>},
  {path: "portfolio",element:<Portfolio/>},
{path: "*",element:<Notfound/>}]}
])


function App() {
  //const [count, setCount] = useState(0)

  return (
    <>
 <RouterProvider router={x}></RouterProvider>
    </>
  )
}

export default App
