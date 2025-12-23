import React from 'react'
import { useState, useEffect } from 'react';
import { FiChevronRight } from "react-icons/fi";
import { FiTrash2, FiEdit } from "react-icons/fi";
import EditTask from './EditTask';
import { useNavigate } from 'react-router-dom';

const TaskTrack = ({tasks, onDeleteTask}) => {
    // const [Tasks, setTasks] = useState([]);
    const Navigate = useNavigate();

    // useEffect(() => {
    //     if (Array.isArray(tasks) && tasks.length > 0) {
    //       setTasks(tasks);
    //     }
    //   }, [tasks]);
      

    const [InProgress, setInProgress] = useState(false);
    const [Pending, setPending] = useState(false);
    const [Completed, setCompleted] = useState(false);

    const PendingTasksCount = tasks.filter((task) => task.status === "Pending").length;
    const InProgressTasksCount = tasks.filter((task) => task.status === "In Progress").length;
    const CompletedTasksCount = tasks.filter((task) => task.status === "Completed").length;

    const ShowPending = () => {
        setPending(!Pending);
    }
    const ShowInProgress = () => {
        setInProgress(!InProgress);
    }
    const ShowCompleted = () => {
        setCompleted(!Completed);
    }

    const Deleted = (id) => {
        onDeleteTask(id);
      };

    const Edit = (task) => {
        Navigate("/edit-task", {
            state: task
        })
    }

    const getStatusDotColor = (status) => {
        switch(status) {
            case 'In Progress': return 'bg-yellow-400';
            case 'Pending': return 'bg-gray-400';
            case 'Completed': return 'bg-green-400';
            default: return 'bg-gray-400';
        }
    }


    const getStatusText = (status) => {
        switch(status) {
            case 'In Progress': return 'In Progress';
            case 'Pending': return 'Pending';
            case 'Completed': return 'Completed';
            default: return status;
        }
    }
   
    const formatDate = (time) => {
        return new Date(time).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric"
        });
      };
      

    const TaskCard = ({ task, index }) => (
        <div className="mt-1 p-3 bg-white flex gap-3" key={task.id}>
            <div className="w-8 h-8 rounded-full border-2 border-blue-600 flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-semibold text-sm">
                    {task.task.charAt(0)}
                </span>
            </div>

            <div className="flex flex-col gap-1 flex-grow">
                <h3 className="font-bold text-sm text-[#034EA2]">
                    {task.task}
                </h3>
                <p className="text-sm mt-2 mb-2 text-gray-600 leading-snug">
                    {task.description}
                </p>
                <p className="text-xs text-gray-400">
                    {formatDate(task.createdAt)}
                </p>
            </div>

            <div className="flex flex-col justify-between items-end flex-shrink-0">
                <div className="flex items-center gap-1">
                    <div className={`w-2 h-2 rounded-full ${getStatusDotColor(task.status)}`}></div>
                    <span className="text-xs text-gray-500">{getStatusText(task.status)}</span>
                </div>
                <div className="flex gap-3 mt-4">
                    <FiEdit onClick={() => Edit(task)}  className="text-blue-500 w-4 h-4 cursor-pointer hover:text-blue-600" />
                    <FiTrash2 
                        onClick={() => Deleted(task.id)} 
                        className="text-red-500 w-4 h-4 cursor-pointer hover:text-red-600" 
                    />
                </div>
            </div>
        </div>
    );

    return (
        <div className="flex flex-col gap-2 p-4 bg-white h-full overflow-y-auto">
            {/* In Progress Section */}
            <div onClick={ShowInProgress} className='flex justify-between bg-[#F1F5F9] p-3 text-sm gap-1 align-middle cursor-pointer'>
                <div className='flex gap-1 '>
                    <p className='text-gray-600'>In Progress</p>
                    <p className='font-bold'>({InProgressTasksCount})</p>
                </div>
                <FiChevronRight
                    size={18}
                    className={`
                        text-blue-800
                        transition-transform
                        duration-300
                        ${InProgress ? "rotate-[90deg]" : "rotate-[-90deg]"}
                    `} 
                />
            </div>

            <div className={InProgress ? "block" : "hidden"}>
                {InProgressTasksCount === 0 ? (
                    <div className="mt-2 p-2 bg-white">
                        <p className="flex justify-center text-xs">No tasks in this section.</p>
                    </div>
                ) : (
                tasks
                        .filter(task => task.status === "In Progress")
                        .map((task) => <TaskCard key={task.id} task={task} />)
                )}
            </div>

            {/* Pending Section */}
            <div onClick={ShowPending} className='flex justify-between bg-[#F1F5F9] p-3 text-sm gap-1 cursor-pointer'>
                <div className='flex gap-1'>
                    <p className='text-gray-600'>Pending</p>
                    <p className='font-bold'>({PendingTasksCount})</p>
                </div>
                <FiChevronRight
                    size={18}
                    className={`
                        text-blue-800
                        transition-transform
                        duration-300
                        ${Pending ? "rotate-[90deg]" : "rotate-[-90deg]"}
                    `}
                />
            </div>

            <div className={Pending ? "block" : "hidden"}>
                {PendingTasksCount === 0 ? (
                    <div className="mt-2 p-2 bg-white">
                        <p className="flex justify-center text-xs">No tasks in this section.</p>
                    </div>
                ) : (
                    tasks
                        .filter(task => task.status === "Pending")
                        .map((task) => <TaskCard key={task.id} task={task} />)
                )}
            </div>

          
            <div onClick={ShowCompleted} className='flex justify-between bg-[#F1F5F9] p-3 text-sm gap-1 cursor-pointer'>
                <div className='flex gap-1 '>
                    <p className='text-gray-600'>Completed</p>
                    <p className='font-bold'>({CompletedTasksCount})</p>
                </div>
                <FiChevronRight
                    size={18}
                    className={`
                        text-blue-800
                        transition-transform
                        duration-300
                        ${Completed ? "rotate-[90deg]" : "rotate-[-90deg]"}
                    `}
                />
            </div>

            <div className={Completed ? "block" : "hidden"}>
                {CompletedTasksCount === 0 ? (
                    <div className="mt-2 p-2 bg-white">
                        <p className="flex justify-center text-xs">No tasks in this section.</p>
                    </div>
                ) : (
                    tasks
                        .filter(task => task.status === "Completed")
                        .map((task) => <TaskCard key={task.id} task={task} />)
                )}
            </div>
        </div>
    )
}

export default TaskTrack