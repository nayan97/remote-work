import React from 'react';
import Swal from 'sweetalert2';
import { Link } from 'react-router';

const Tasktable = ({task, tasks, setTasks}) => {
     const {_id, title, category,budget} = task;
  
     const handleDelete = (_id) =>{
        console.log(_id);
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
            }).then((result) => {
            if (result.isConfirmed) {

                fetch(`https://server-side-xi-six.vercel.app/tasks/${_id}`,{
                    method: 'DELETE'
                })
                .then(res =>res.json())
                .then(data =>{
                    
                    if(data.deletedCount){
                        Swal.fire({
                                title: "Deleted!",
                                text: "Your file has been deleted.",
                                icon: "success"
                        });
                        // remove the tasks from state
                        const remainingTasks = tasks.filter(tak => tak._id !== _id);
                        setTasks(remainingTasks);
                    }
                })
      
            }
            });
                    

     }
    return (
        <>
              <tr>
                                <td>
                                <div className="flex items-center gap-3">
                                    <div className="avatar">
                                    <div className="mask mask-squircle h-12 w-12">
                                        <img
                                        src="https://img.daisyui.com/images/profile/demo/2@94.webp"
                                        alt="Avatar Tailwind CSS Component" />
                                    </div>
                                    </div>
                                    <div>
                                    <div className="font-bold">{title}</div>
                                    </div>
                                </div>
                                </td>
                                <td>${budget}</td>
                                <td>{category}</td>
                                <th>
                                  <Link to={`/update/${_id}`}>
                                     <button className="btn btn-warning btn-sm mx-1">Edit</button></Link>
                                <button onClick={ () => handleDelete(_id)} className="btn btn-error btn-sm mx-1">Delete</button>
                        
                                </th>
                            </tr>
        </>
    );
};

export default Tasktable;