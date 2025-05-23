import React, { useState } from 'react';

const Addtask = () => {
  const [form, setForm] = useState({
    title: '',
    category: '',
    description: '',
    deadline: '',
    budget: '',
    userEmail: 'user@example.com',
    userName: 'John Doe',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Task Submitted:', form);
    // Add your logic here (e.g., send to backend)
  };

  return (

    <>
        <div>
            <form onSubmit={handleSubmit} className="max-w-5xl mx-auto bg-white p-6 py-9 rounded shadow space-y-4">
                <div className="text-3xl font-semibold pb-4">
                    <h2>Add a new task here</h2>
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
                    value={form.userEmail}
                    readOnly
                />

                <input
                    type="text"
                    name="userName"
                    className="input input-accent w-full"
                    value={form.userName}
                    readOnly
                />

                <button type="submit" className="btn btn-accent w-full">Add</button>
            </form>
        </div>
    </>
  );
};

export default Addtask;
