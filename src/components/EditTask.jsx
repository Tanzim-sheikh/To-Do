import React, { useState } from 'react'
import { FiArrowLeft } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { FiChevronDown } from 'react-icons/fi';

const EditTask = ({ updateTask }) => {

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const location = useLocation();
  const task = location.state;

  const [title, setTitle] = useState(task.task);
  const [description, setDescription] = useState(task.description);
  const [selectedStatus, setSelectedStatus] = useState(task.status);

  if (!task) {
    navigate("/");
    return null;
  }


  const options = [
    { label: "Pending", color: "bg-gray-400" },
    { label: "In Progress", color: "bg-yellow-400" },
    { label: "Completed", color: "bg-green-500" },
  ];

  const Update = () => {
    const updatedTask = {
      ...task,
      task: title,
      description,
      status: selectedStatus,
    };

    updateTask(updatedTask);
    navigate("/");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "Pending":
        return "bg-gray-400";
      case "In Progress":
        return "bg-yellow-400";
      case "Completed":
        return "bg-green-500";
      default:
        return "bg-gray-400";
    }
  };


  return (
    <div className="max-w-md mx-auto h-full border border-gray-300 rounded-md bg-white">


      <header className="bg-[#034EA2] text-white p-4 font-bold text-xl flex items-center gap-4">
        <FiArrowLeft
          onClick={() => navigate("/")}
          className="w-6 h-6 cursor-pointer"
        />
        <h1>Edit Task</h1>
      </header>


      <div className="flex flex-col gap-4 m-8 mt-10">
        <input
          className="border-2 border-blue-800 p-3 text-sm rounded-sm"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder="Enter the title"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border border-gray-300 p-3 text-sm rounded-sm h-24"
          placeholder="Enter the description..."
        />
      </div>


      <div className="relative mx-8 mb-6">
        <button onClick={() => setOpen(!open)} className="w-full border border-gray-300 p-2 text-left text-xs rounded-sm bg-white flex items-center gap-2 justify-between">
          <div className='flex items-center gap-2'>
          <div className={`w-2 h-2 rounded-full ${getStatusColor(selectedStatus)}`}></div>
          <div>{selectedStatus}</div>
          </div>
          <FiChevronDown size={18} className={`text-gray-600 transition-transform duration-300}`} />
        </button>


        {open && (
          <ul className="absolute top-full left-0 w-full bg-white border border-gray-300 mt-2 rounded shadow z-10">
            {options.map((item, index) => (
              <li
                key={index}
                onClick={() => {
                  setSelectedStatus(item.label);
                  setOpen(false);
                }}
                className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer text-xs"
              >
                <span className={`w-2 h-2 rounded-full ${item.color}`}></span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        )}
      </div>


      <div className="flex justify-between mx-8 mb-6">
        <button
          onClick={() => navigate("/")}
          className="border border-[#034EA2] text-[#034EA2] font-bold px-5 py-2 rounded-sm"
        >
          Cancel
        </button>

        <button
          onClick={() => Update()}
          className="bg-[#034EA2] text-white font-bold px-5 py-2 rounded-sm"
        >
          Update
        </button>
      </div>

    </div>
  );
};

export default EditTask; 
