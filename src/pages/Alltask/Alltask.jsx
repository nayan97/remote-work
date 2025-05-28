import React from 'react';
import { useLoaderData } from 'react-router';
import Tasktable from '../../pages/Alltask/Tasktable';


const Alltask = () => {
    const tasks = useLoaderData();
  
    return (

        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2 gap-6 p-6">
                {
                    tasks.map(task => <Tasktable key={task._id}  task={task}></Tasktable>)
                }
        </div>

     
    );
};

export default Alltask;