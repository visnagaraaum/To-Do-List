import { useState } from "react";


export default function LudoBoard(){
    let [moves,setMoves] =useState({blue :0 ,yellow:0, red:0,green :0})
    let upadateBlue = () => {
       return setMoves({...moves , blue :moves.blue+1});
    }
     let upadateYellow = () => {
       return setMoves({...moves , yellow :moves.yellow+1});
    } 
    let upadateRed = () => {
       return setMoves({...moves , red :moves.red+1});
    } 
    let upadateGreen = () => {
       return setMoves({...moves , green :moves.green+1});
    }
    return  (
        <div className="board">
            <h1>Normal LudoDeshBoard</h1>

           <p>Blue Moves={moves.blue}</p>
           <button style={{backgroundColor :"blue"}} onClick={upadateBlue}>+1</button>
            <p>Yellow Moves={moves.yellow}</p>
           <button style={{backgroundColor :"yellow"}} onClick={upadateYellow}> +1</button>
            <p>Red Moves={moves.red}</p>
           <button style={{backgroundColor :"red"}} onClick={upadateRed}>+1</button>
            <p>Green Moves={moves.green}</p>
           <button style={{backgroundColor :"green"}} onClick={upadateGreen}>+1</button>
        </div>
    )
   
}