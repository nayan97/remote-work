import React from 'react';
import Layout from '../Layouts/Layout';



import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index:true,
        path:"/",
        // Component: 
      },
      {
        path: 'addUser'
      }
    ]
  },
]);



