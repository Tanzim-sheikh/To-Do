import React, { useState } from 'react'
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';

const AddTask = ({sendTask}) => {

  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const Add = () => {
    if (!title.trim() || !description.trim()) {
      alert("Please fill all fields");
      return;
    }
   
    const timestamp = Date.now();

    const newTask = {
      id: timestamp,
      task: title,
      description: description,
      status: "Pending",
      createdAt: timestamp
    };
    sendTask(newTask)
    console.log("New Task:", newTask);
    navigate("/");
  };

  return (
    <div className="max-w-md mx-auto h-full border border-gray-300 rounded-md bg-white">

     
     <header className='bg-[#034EA2] text-white p-4 font-bold text-xl flex align-middle gap-4'>
        <FiArrowLeft onClick={() => navigate("/") } className="w-8 h-8 text-white hover:cursor-pointer"/>
             <h1>Add Task</h1>
      </header>

      
      <div className='flex flex-col gap-4 m-4 p-4 bg-white mt-10'>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='bg-white border-2 border-blue-800 rounded-sm p-3 placeholder:text-gray-400 placeholder:tracking-tight text-sm'
          type="text"
          placeholder="Enter the title"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className='bg-white border border-gray-300 rounded-sm placeholder:text-gray-400 placeholder:tracking-tight text-sm px-3 py-3 h-30 '
          placeholder="Enter the description..."
        ></textarea>
      </div>

       <div className='flex justify-between mt-3 ml-8 mr-8'>
             <button onClick={() => navigate("/")}
             className='cursor-pointer font-bold text-[#034EA2] border border-[#034EA2] px-5 py-2 rounded-sm'>Cancel</button>
            <button onClick={Add} className='cursor-pointer font-bold text-white bg-[#034EA2] px-6 py-2 rounded-sm'>ADD</button>
      </div>

    </div>
  );
};

export default AddTask;
