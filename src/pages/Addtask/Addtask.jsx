import React, { useState, use, useRef } from 'react';
import { AuthContext } from '../../Contexts/AuthContext';
import Swal from 'sweetalert2';
import { Link } from 'react-router';



const Addtask = () => {
    const {user} = use(AuthContext);
      const formRef = useRef(null);
   

  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    deadline: '',
    budget: '',
    // userEmail: 'user@example.com',
    // userName: 'John Doe',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
     const forms = formRef.current;

      const form = e.target;
      const formData = new FormData(form);
    //   const {email, password, ...restFormData} = Object.fromEntries(formData.entries())
    const taskData = Object.fromEntries(formData.entries())
    console.log('Task Submitted:', taskData);

    // Add your logic here (e.g., send to backend)
    
        fetch('https://server-side-xi-six.vercel.app/tasks',{
            method: 'POST',
            headers: {
              'content-type': 'application/json'
            },
            body: JSON.stringify(taskData)
          })
            .then(res => res.json())
            .then(data =>{
            
              if(data.insertedId){

                console.log("added");
                Swal.fire({
                    position: "center",
                    icon: "success",
                    title: "Your work has been saved",
                    showConfirmButton: false,
                    timer: 2000
                  });

                  forms.reset();
                 
              }
              
            })
                .catch((error) => {
                 console.log(error)
            
      });
  };

  return (

    <>
        <div>
            <form onSubmit={handleSubmit} className="max-w-5xl mx-auto bg-white p-6 py-9 rounded shadow space-y-4">
                <div className="text-3xl font-semibold pb-4 flex justify-between">
                    <h2>Add a new task here</h2>
                   <Link to="/mytask" className="btn btn-accent">View All Tasks</Link>
                </div>
                <input
                    type="text"
                    name="title"
                    placeholder="Task Title"
                    className="input input-accent w-full"
                    value={form.title}
                    onChange={handleChange}
                    required
                />

                <select
                    name="category"
                    className="input input-accent w-full"
                    value={form.category}
                    onChange={handleChange}
                    required
                >
                    <option value="" disabled>Select Category</option>
                    <option value="Web Development">Web Development</option>
                    <option value="Design">Design</option>
                    <option value="Writing">Writing</option>
                    <option value="Marketing">Marketing</option>
                </select>
                <textarea
                    name="description"
                    placeholder="Describe the task"
                    className="textarea textarea-accent w-full"
                    rows="4"
                    value={form.description}
                    onChange={handleChange}
                    required
                    />

                <input
                    type="date"
                    name="deadline"
                    className="input input-accent w-full"
                    value={form.deadline}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="budget"
                    placeholder="Budget"
                    className="input input-accent w-full"
                    value={form.budget}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="userEmail"
                    className="input input-accent w-full"
                    value={user.email}
                    readOnly
                />

                <input
                    type="text"
                    name="userName"
                    className="input input-accent w-full"
                    value={user.name}
                    readOnly
                />

                <button type="submit" className="btn btn-accent w-full">Add</button>
            </form>
        </div>
    </>
  );
};

export default Addtask;
