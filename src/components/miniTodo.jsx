

function MiniTodo({ tasks }){

    return(
        <>
            <section id="miniTodoContainer">
                <h3>My Task</h3>
                {tasks.map((task,index) => (
                    <div className="miniTasks" key={index}>
                        <h4 >{task.title}</h4>
                        <p >
                            {task.task}
                        </p>
                        <span >{task.deadline}</span>
                    </div>
                    
                ))}
            </section>
        </>
    );
}

export default MiniTodo