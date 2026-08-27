import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import Home from "./Pages/Home"
import Html from './Pages/Html';
import Css from './Pages/Css';
import Javascript from './Pages/Javascript';
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";

let router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
    errorElement:<h1>sorry........</h1>
  },
  {
    path: "/html",
    Component: Html,
    errorElement:<h1>sorry........</h1>
  },
  {
    path: "/css",
    Component: Css,
    errorElement:<h1>sorry........</h1>
  },
  {
    path: "/javascript",
    Component: Javascript,
    errorElement:<h1>sorry........</h1>
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
   <RouterProvider router={router} />,
  </React.StrictMode>
);


