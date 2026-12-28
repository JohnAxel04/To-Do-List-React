import { useState } from "react";

function MainSection(){
    const [title,setTitle] = useState("")
    const [task,setTask] = useState("");
    const [deadline,setDeadline] = useState("")

    const [tasks,setTasks] = useState([]); //This store all the data


    function addTask(){
        const newTask = {
            title: title,
            task: task,
            deadline: deadline
        }
        setTasks([...tasks,newTask])
        setTitle("");
        setTask("");
        setDeadline("");
    }

    function deleteItem(index){
        setTasks(tasks.filter((item, i) => i !== index))
    }

    return(
        <section id="mainSection">
            <nav id="navSection">
                <div><a href="#">Xale</a></div>
                <div id="navItem">
                    <a href="#">soon</a>
                    <a href="#">soon</a>
                    <a href="#">Lights On</a>
                </div>
            </nav>
            <div>
                <form>
                    <h2>TodoList</h2>

                    <label htmlFor="titleInput">Title:</label>
                    <input id="titleInput" type="text" value={title} onChange={(e) => setTitle(e.target.value)}/>

                    <label htmlFor="taskInput">Task:</label>
                    <input id="taskInput" type="text" value={task} onChange={(e) => setTask(e.target.value)}/>

                    <label htmlFor="taskInput">Deadline:</label>
                    <input id="deadlineInput" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)}/>

                    <button type="button" id="addBtn" onClick={addTask}>Add Task:</button>
                </form>     

                <table>
                    <tr>
                        <th>Index</th>
                        <th>Title</th>
                        <th>Task</th>
                        <th>Deadline</th>
                        <th>Options</th>
                    </tr>
                    {tasks.map((item, index) => (
                        <tr>
                            <td>{index}</td>
                            <td>{item.title}</td>
                            <td>{item.task}</td>
                            <td>{item.deadline}</td>
                            <div>
                                <button id="deleteBtn" onClick={() => deleteItem(index)}>Delete</button>
                                <button>Edit</button>
                            </div>
                        </tr>    
                    ))}
                </table>
                
            </div>
        </section>
    );
}

export default MainSection