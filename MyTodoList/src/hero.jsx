import {useEffect, useState } from "react";

function MainSection(){
    const [title,setTitle] = useState("")
    const [task,setTask] = useState("");
    const [deadline,setDeadline] = useState("")

    const [tasks,setTasks] = useState(() => {
        const savedTasks = localStorage.getItem("myTasks")

        return savedTasks? JSON.parse(savedTasks) : [];
    }); 

    const [editIndex, setEditIndex] = useState(null);
    const [taskInput, setTaskInput] = useState("");

    useEffect(() => {
        localStorage.setItem("myTasks", JSON.stringify(tasks));
    }, [tasks]);

    function addTask(){
        if(title.trim() === "" || taskInput.trim() === "" || deadline.trim() === ""){
            alert("Please insert in all fields")
            return
        }

        const newTask = {
            title: title,
            task: taskInput,
            deadline: deadline
        }
        setTasks([...tasks,newTask])
        setTitle("");
        setTaskInput("");
        setDeadline("");
    }

    function deleteItem(index){
        setTasks(tasks.filter((item, i) => i !== index))
    }
    function editTask(index){
        setTitle(tasks[index].title);
        setTaskInput(tasks[index].task);
        setDeadline(tasks[index].deadline);
        setEditIndex(index);    
    }
    function updateTask(){
        if(title.trim() === "" || taskInput.trim() === "" || deadline.trim() === ""){
            alert("Please insert in all fields")
            return;
        }

        const updatedTasks = [...tasks];

        updatedTasks[editIndex] = {
            title: title,
            task: taskInput,
            deadline: deadline
        };

        setTasks(updatedTasks);

        setTitle("");
        setTaskInput("");
        setDeadline("");
        setEditIndex(null);
    }
    return(
        <section id="mainSection">
            <nav id="navSection">
                <a href="#" id="logo">Xale</a>
                <div id="navItem">
                    <a href="#">soon</a>
                    <a href="#">soon</a>
                    <a href="#">Lights On</a>
                </div>
            </nav>
            <div id="todoContainer">
                <h2>Wa sha List</h2>
                <form>
                    <label htmlFor="titleInput">Title:</label>
                    <input id="titleInput" type="text" value={title} onChange={(e) => setTitle(e.target.value)}/>

                    <label htmlFor="taskInput">Task:</label>
                    <input id="taskInput" type="text" value={taskInput} onChange={(e) => setTaskInput(e.target.value)}/>

                    <label htmlFor="taskInput">Deadline:</label>
                    <input id="deadlineInput" type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)}/>

                    <button type="button" id="addBtn" onClick={() => {
                        if(editIndex !== null){
                            updateTask();
                        }else{
                            addTask();
                        }
                    }}>
                        {editIndex !== null? "Update Task" : "Add Task"}</button>
                </form>     

                <table>
                    <tbody>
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
                                <td>
                                    <button onClick={() => editTask(index)}>Edit</button>
                                    <button id="deleteBtn" onClick={() => deleteItem(index)}>Delete</button>
                                </td>
                            </tr>    
                        ))}
                    </tbody>
                    
                </table>
                
            </div>
        </section>
    );
}

export default MainSection