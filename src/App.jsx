import axios from "axios";
import { useEffect, useState } from "react";
import Post from "./Components/Post";
import Delete from "./Components/Delete";
import Put from "./Components/Put";
import api from "./services/config.js";
function App() {
  const [todos, setTodos]= useState([]) ;

  useEffect(() => {

    api.get("/todos").then((res) => console.log(res)); 

    // axios.get("https://jsonplaceholder.typicode.com/todos")
    // .then((res) =>console.log(res));
    // axios.all([
    //   axios.get("https://jsonplaceholder.typicode.com/todos"),
    //   axios.get("https://jsonplaceholder.typicode.com/posts"),
    //   axios.get("https://jsonplaceholder.typicode.com/users"),
    // ]).then(axios.spread((todos , posts , users) => {
    //   console.log(todos); 
    // }))
    
  }, []);
  


  return (
    <>
      {/* <h1>BotoSatrt | React Course</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id} >{todo.title}</li>
        ))}
      </ul> */}
      {/* <Post/> */}
      {/* <Delete/> */}
      <Put/>
    </>
  )
}

export default App
