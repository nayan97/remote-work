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
import Alltask from '../pages/Alltask/Alltask';
import TaskDetail from '../pages/TaskDetail/TaskDetail';
import PrivateRoutes from './PrivateRoutes';
import UpdateTask from '../pages/UpdateTask/UpdateTask';
import Spiner from '../components/Spiner/Spiner';
import ErrorPage from '../pages/ErrorPage/ErrorPage';
import MyTask from '../pages/MyTask/MyTask';


export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
     hydrateFallbackElement: <Spiner /> ,
      errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index:true,
        loader: ()=> fetch('https://server-side-xi-six.vercel.app/tasks?limit=6'),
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
        path: "alltask",
          loader: ()=> fetch('https://server-side-xi-six.vercel.app/tasks'),
        Component: Alltask
      },
      {
        path: "addtask",
        element: (
          <PrivateRoutes>
            <Addtask />
          </PrivateRoutes>
        ),
      }
      ,
      {
        path: "mytask",
        loader: () => fetch("https://server-side-xi-six.vercel.app/tasks"),
        element: (
          <PrivateRoutes>
            <MyTask />
          </PrivateRoutes>
        ),
      },
           {
        path: "tasks/:id",
        loader: ({params}) => fetch(`https://server-side-xi-six.vercel.app/tasks/${params.id}`),
        element: (
          <PrivateRoutes>
            <TaskDetail />
          </PrivateRoutes>
        ),
      },

        {
        path: "update/:id",
        loader: ({params}) => fetch(`https://server-side-xi-six.vercel.app/tasks/${params.id}`),
        element: (
          <PrivateRoutes>
            <UpdateTask />
          </PrivateRoutes>
        ),
      }
    ]
  },
]);



