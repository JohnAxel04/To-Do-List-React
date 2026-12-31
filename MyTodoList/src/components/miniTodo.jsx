

function MiniTodo({ tasks }){

    return(
        <>
            <section id="miniTodoContainer">
                <h3>My Task</h3>
                {tasks.map((task,index) => (
                    <div className="miniTasks">
                        <h4 key={index}>{task.title}</h4>
                        <p key={index}>
                            {task.task}
                        </p>
                        <span key={index}>{task.deadline}</span>
                    </div>
                    
                ))}
            </section>
        </>
    );
}

export default MiniTodo