import { createBrowserRouter, RouterProvider } from "react-router";
import React from "react";
import Laoyt from "./components/pages/Layout";

const LazyAbout = React.lazy(() => import("./components/pages/About"));
const LazyLogin = React.lazy(() => import("./components/pages/Login"));
const LazyHome = React.lazy(() => import("./components/pages/Home"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <Laoyt />,
    children: [
      { path: "/", element: <LazyHome /> },
      { path: "/About", element: <LazyAbout /> },
      { path: "/login", element: <LazyLogin /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
