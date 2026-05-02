import { useState } from "react";

export default function Counter (){
    let [count ,setcount] = useState(0);

    let countable = () =>{
        setcount(count+1);
    }
    return <>
    <p>counte ={count}</p>
    <button onClick={countable}>clike me!</button>
    </>
}