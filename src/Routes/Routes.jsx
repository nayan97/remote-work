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
import PrivateRoutes from './PrivateRoutes';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index:true,
        loader: ()=> fetch('http://localhost:3000/tasks'),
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
        // Component: Addtask
        element: <PrivateRoutes>
              <Addtask></Addtask>
          </PrivateRoutes>
      }
    ]
  },
]);



