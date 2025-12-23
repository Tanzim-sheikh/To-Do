import Header from "./Header"
import Search from "./Search"
import TaskTrack from "./TaskTrack"
import AddButton from "./AddButton"
import { useState } from "react"


const Home = ({tasks, onDeleteTask}) => {

const [searchText, setSearchText]= useState("");

const filteredTasks = tasks.filter(task =>
  task.task.toLowerCase().includes(searchText.toLowerCase()) ||
  task.description.toLowerCase().includes(searchText.toLowerCase())
);

  return (
    <div className=" max-w-md mx-auto h-screen border border-gray-300 rounded-md  bg-white flex flex-col overflow-hidden">
      <Header />
      <Search searchText={searchText} setSearchText={setSearchText}/>
      <div className="flex-1 overflow-hidden">
        <TaskTrack tasks={filteredTasks} onDeleteTask={onDeleteTask} />
      </div>
      <AddButton />
    </div>
  )
}

export default Home
