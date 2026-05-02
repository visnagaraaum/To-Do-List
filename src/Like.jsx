import { useState } from "react";

export default function Like(){
    let[ isLiked ,stateIsLiked] = useState(false)
    let[ iscliked ,stateIscliked] = useState(0)
    let Toggle = () =>{
       stateIsLiked(!isLiked);
        stateIscliked(iscliked+1);
    };
   
    let likestyle = {
        color : "red"
    }

    return <div>
        <h3>cliking ={iscliked}</h3>
        <h1 onClick={Toggle}>
            {
            isLiked ? 
            (<i className="fa-solid fa-heart" style={likestyle}></i>) 
            :
            (<i className="fa-regular fa-heart"></i>)
            }
            </h1>
    </div>
}