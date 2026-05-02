import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';


export default function ToDoList (){

   
    let [todos , setTodos] = useState([{ task :"Sleep" ,id : uuidv4() , isDone: false } ]) 
    let [ newtodo, setNewtodo] = useState("");

       let upadatelist = () => {
        setTodos( (prvtodo) => {
          return   [...prvtodo, {task :newtodo , id :uuidv4() ,isDone: false}];
        });
        setNewtodo("");
    }
  

    


    let findtask  = (event) => {
        setNewtodo(event.target.value);
        
    }

    let delettask = (todoid) => {
     
     setTodos(todos.filter((todo) => todo.id!= todoid ));

    }
let Uppercase = () => {
  setTodos((prev) => {
    return prev.map((todo) => {
      return {
        ...todo,
          isDone: true,
      };
    });
  });
};

let UppercaseOne = (id) => {
  setTodos((prev) => {
    return prev.map((todo) => {
        if(todo.id===id) {
      return {
        ...todo,
        task: todo.task.toUpperCase(),
      };
    }
    else {
      return  todo;
    }
    });
  });
};

let checkedWork = (id) => {
  setTodos((prev) =>
    prev.map((todo) => {
      if (todo.id === id) {
        return {
          ...todo,
          isDone: true,  
        };
      } else {
        return todo;
      }
    })
  );
};


  
        


 
    return (
        <div>
            <h4>to do list</h4>

            <input placeholder="enter task" value={newtodo} onChange={findtask} ></input>
            <br></br>
            <br></br>
            <br></br>
            <button onClick={upadatelist}> Add tasks</button>
            <br></br>
            <hr></hr>
            <h2>Yout Tsks</h2>
            <ul>
                {
                  todos.map( (todo) => (
                    <li key={todo.id}>
                      <span style={
                          todo.isDone
                          ? { textDecoration:   "line-through" }
                          : { textDecoration:   "none" }
                        }>
                          {todo.task} 
                        </span> 
                      &nbsp;&nbsp;&nbsp;
                    <button onClick={ () => delettask(todo.id)}>delete</button>
                     &nbsp;&nbsp;&nbsp;
                    <button onClick={ () => UppercaseOne(todo.id)}>Uppercase</button>
                    &nbsp;&nbsp;&nbsp;
                    <button onClick={() => checkedWork(todo.id)} >Done</button>
                        </li>
                    
                 ))  

                 
                }
            </ul>

            <button onClick={Uppercase}>Convert Uppercase</button>

           
        
        </div>
    )
}