import React from 'react';
import { useLoaderData } from 'react-router';
import Tasktable from '../../pages/Alltask/Tasktable';


const Alltask = () => {
    const tasks = useLoaderData();
    return (
        <div>
       <div className="overflow-x-auto">
            <table className="table">
                {/* head */}
                <thead>
                <tr>
                    <th>Name</th>
                    <th>Job</th>
                    <th>Favorite Color</th>
                    <th>Action</th>
                </tr>
                </thead>
                <tbody>
                {
                    tasks.map(task => <Tasktable key={task._id}  task={task}>
                         
                    </Tasktable>)
                }
              

                </tbody>
            
            </table>
            </div>
        </div>
    );
};

export default Alltask;