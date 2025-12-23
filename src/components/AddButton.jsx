import React from 'react'
import { FiPlus } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';

const AddButton = () => {


    const navigate = useNavigate();

    return (

        <button onClick={() => navigate("/add-task")} className="bg-[#034EA2] p-5 rounded-full hover:bg-blue-600 hover:cursor-pointer transition shadow-lg fixed bottom-8 left-6/10 flex items-center justify-center">
            <FiPlus className="text-white w-6 h-6" />
        </button>

    )
}

export default AddButton
