import { useState } from "react";
import MainSection from "./hero";
import MiniTodo from "./miniTodo";
import MyFirst3D from "./mycharacter";

function MainDashboard({tasks, setTasks}){
    const [expanded, setExpand] = useState(false);

    return(
        <section id="dashBoardContainer">
            <div id="dashboardNav">
                <div><a href="#">Logo</a></div>
                <div>Somethings</div>
                <div>Button</div>
            </div>
            <div id="dashboardItem">
                <div id="dashboardItem1" className="dashboardItems">1</div>
                <div id="dashboardItem2" className="dashboardItems">2</div>
                <div id="dashboardItem3" className="dashboardItems">3</div>
                <div id="dashboardItem4" className="dashboardItems" onClick={() => setExpand(true)}>
                    <MiniTodo tasks={tasks}/>
                </div>
                <div id="dashboardItem5" className="dashboardItems">5</div>
                <div id="dashboardItem6" className="dashboardItems">
                    <MyFirst3D />
                </div>
            </div>
            
            {expanded &&(
                <div id="expandedTodo">
                    <button id="cancel" onClick={() => setExpand(false)}>Close</button>
                    <MainSection tasks={tasks} setTasks={setTasks}/>
                </div>
            )}
        </section>
    );
}

export default MainDashboard