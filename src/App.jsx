// import Home from "./components/Home"
// import { Route, Routes } from "react-router-dom"
// import AddTask from "./components/AddTask"
// import EditTask from "./components/EditTask"


// function App() {
//   return (
//     <>
//     <Routes>
//       <Route path="/" element={<Home />} />
//       <Route path="/add-task" element={<AddTask />} />
//       <Route path="/edit-task" element={<EditTask  />} />
//     </Routes>
//     </>
//   )
// }

// export default App


import Home from "./components/Home"
import { Route, Routes } from "react-router-dom"
import AddTask from "./components/AddTask"
import EditTask from "./components/EditTask"
import { useState } from "react"

function App() {


  const [tasks, setTasks] = useState([]);


  const receiveNewTask = (task) => {
    setTasks(prev => [...prev, task]);
  };

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const updateTask = (updatedTask) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === updatedTask.id ? updatedTask : task
      )
    );
  };


  return (
    <Routes>
      <Route path="/" element={<Home tasks={tasks} onDeleteTask={deleteTask} />} />
      <Route path="/add-task" element={<AddTask sendTask={receiveNewTask} />} />
      <Route path="/edit-task" element={<EditTask updateTask={updateTask} />} />
    </Routes>
  )
}

export default App
