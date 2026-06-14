import axios from "axios";
import { useState } from "react"

function Put() {
    const [id , setId] = useState("");
    const [title , setTitle] = useState("");

    const updateHandler = () => { 
        // axios.put(`https://jsonplaceholder.typicode.com/posts/${id}` , { title }).then((res) => console.log(res));
        axios.patch(`https://jsonplaceholder.typicode.com/posts/${id}` , { title }).then((res) => console.log(res)).catch((err)=> console.log(err)); 
    }

  return (
    <div>
        <input type="text" value={id} placeholder="id" onChange={(e) => setId(e.target.value)} />
        <input type="text" value={title} placeholder="Title" onChange={(e) => setTitle(e.target.value)} />
        <button onClick={updateHandler} >Update</button>
    </div>
  )
}

export default Put