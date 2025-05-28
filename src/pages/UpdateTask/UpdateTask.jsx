import React, {use} from 'react';
import { useLoaderData, Link } from 'react-router';
import { AuthContext } from '../../Contexts/AuthContext';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';





const UpdateTask = () => {
      const {user} = use(AuthContext);
      const task = useLoaderData();
    // console.log(task._id);

     const navigate = useNavigate();


    const handleUpdateSubmit = async (e) => {
        e.preventDefault();

           const form = e.target;
           const formData = new FormData(form);
           const updateTaskData = Object.fromEntries(formData.entries())
           console.log(updateTaskData);

        // send updated task into db
              fetch(`https://server-side-xi-six.vercel.app/tasks/${task._id}`,{
                            method: 'PUT',
                            headers: {
                            'content-type': 'application/json'
                            },
                            body: JSON.stringify(updateTaskData)
                        })
                        .then(res =>res.json())
                        .then(data =>{
                            
                            if(data.modifiedCount){
                
                                console.log("added");
                                Swal.fire({
                                    position: "center",
                                    icon: "success",
                                    title: "Your Task has been updated",
                                    showConfirmButton: false,
                                    timer: 2000
                                    });

                                   navigate('/mytask') 
                                }
                    
                        })
    }


    return (
        <div>
        <form onSubmit={handleUpdateSubmit} className="max-w-5xl mx-auto bg-white p-6 py-9 rounded shadow space-y-4">
            <div className="text-3xl font-semibold pb-4 flex justify-between">
            <h2>Update Task</h2>
            <Link to="/mytask" className="btn btn-accent">View All Tasks</Link>
            </div>

            <input
            type="text"
            name="title"
            placeholder="Task Title"
            className="input input-accent w-full"
            defaultValue={task.title}
            required
            />

            <select
            name="category"
            className="input input-accent w-full"
            defaultValue={task.category}
            required
            >
            <option defaultValue="" disabled>Select Category</option>
            <option defaultValue="Web Development">Web Development</option>
            <option defaultValue="Design">Design</option>
            <option defaultValue="Writing">Writing</option>
            <option defaultValue="Marketing">Marketing</option>
            </select>

            <textarea
            name="description"
            placeholder="Describe the task"
            className="textarea textarea-accent w-full"
            rows="4"
            defaultValue={task.description}
            required
            />

            <input
            type="date"
            name="deadline"
            className="input input-accent w-full"
            defaultValue={task.deadline}
            required
            />

            <input
            type="number"
            name="budget"
            placeholder="Budget"
            className="input input-accent w-full"
            defaultValue={task.budget}
            required
            />

            <input
            type="email"
            name="userEmail"
            className="input input-accent w-full"
            defaultValue={user.email}
            readOnly
            />

            <input
            type="text"
            name="userName"
            className="input input-accent w-full"
            defaultValue={user.displayName}
            readOnly
            />

            <button type="submit" className="btn btn-accent w-full">Update Task</button>
        </form>
        </div>


    );
};

export default UpdateTask;