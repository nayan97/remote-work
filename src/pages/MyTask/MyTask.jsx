import React, {useState, use} from 'react';
import { useLoaderData } from 'react-router';
import Tasktable from '../../pages/MyTask/MyTaskTable';
import { AuthContext } from '../../Contexts/AuthContext';

const MyTask = () => {
    const {user} = use(AuthContext);
    console.log(user)
    const initailTasks = useLoaderData();
    const [tasks, setTasks] = useState(initailTasks);
    return (
        <div>
       <div className="overflow-x-auto min-h-[650px] pt-6">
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
                   tasks.filter(task => task.userEmail === user.email).map(task => <Tasktable 
                    key={task._id} 
                    tasks ={tasks} 
                    setTasks ={setTasks}
                    task={task}>
                         
                    </Tasktable>)
                }
              

                </tbody>
            
            </table>
            </div>
        </div>
    );
};


export default MyTask;