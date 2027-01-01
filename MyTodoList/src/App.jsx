import SpotLight from "./components/spotLight";
import MainSection from "./components/hero";
import MainDashboard from "./components/dashboard";
import { useEffect,useState } from "react";


function App(){
  // const [tasks,setTasks] = useState([]);

  const [tasks,setTasks] = useState(() => {
      const savedTasks = localStorage.getItem("myTasks")

      return savedTasks? JSON.parse(savedTasks) : [];
  }); 
  useEffect(() => {
      localStorage.setItem("myTasks", JSON.stringify(tasks));
  }, [tasks]);

  const onAndoff = true;

  return(
    <>
      
      <MainDashboard tasks={tasks} setTasks={setTasks}/>
      {/* <MainSection
          tasks={tasks}
          setTasks={setTasks}
      /> */}
      {/* background */}
      <SpotLight/>
      
    </>
    
  );
}

export default App