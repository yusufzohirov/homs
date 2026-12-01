import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter,RouterProvider } from "react-router";
import "./index.css"
import Layout from "./components/pages/Layout";
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Auth from "./components/pages/Auth";
import  Login from "./components/pages/Login";

const router=createBrowserRouter([
   { path: "/login", element: <Login /> },
  {
    
    element:(  
      <Auth>
        <Layout/>,
      </Auth>
    ),
    children:[
      {path:"/", element:<Home/>},
      {path:"/about",element:<About/>}
    ]
  }
])


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
)