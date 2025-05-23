import React from 'react';

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Layout from '../Layouts/Layout';
import Home from '../pages/Home/Home';
import Login from '../pages/Auth/login';
import Register from '../pages/Auth/Register';
import Addtask from '../pages/Addtask/Addtask';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index:true,
        path:"/",
        Component: Home
      },
      {
        path: "login",
        Component: Login
      }
      ,
      {
        path: "register",
        Component: Register
      },
      {
        path: "addtask",
        Component: Addtask
      }
    ]
  },
]);



