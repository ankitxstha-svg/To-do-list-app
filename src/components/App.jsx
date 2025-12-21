import React, {useState} from "react";

function App() {

  const [task, setTask] = useState("");
  const [addTaskList, setAddTaskList] = useState([]);

  function handleSetTask(event){
    const inputTask = event.target.value;
    setTask(inputTask);
  }

  function handleSetAddTaskList(task){
    setAddTaskList(prevList => [...prevList, task]);
    setTask("")
  }

  return (
    <div className="container">
      <div className="heading">
        <h1>To-Do List</h1>
      </div>
      <div className="form">
        <input onChange={handleSetTask} type="text" value={task}/>
        <button onClick={()=>{handleSetAddTaskList(task)}}>
          <span>Add</span>
        </button>
      </div>
      <div>
        <ul>
          {addTaskList.map(task =>{return <li>{task}</li>})} 
        </ul>
      </div>
    </div>
  );
}

export default App;
