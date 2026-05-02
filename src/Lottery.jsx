import { useState } from "react"
import Tikit from "./Tikit.jsx";
import { genTikit,sum } from "./tickit.js";
import "./Lottery.css"



export default function Lottery({ n=3 , winingsum=15}){
    let [tickit,setTickit] = useState(genTikit(n))

   let isWining =sum(tickit) === winingsum;

  let moreTickit = () => {
    setTickit(genTikit(n));
  } 

    return(<div >
            <h1>Welocome To lottery Game</h1>
      <Tikit tikit={tickit} />
        <h2>{isWining && "Congratulations You Are Win!"}</h2>
        <button onClick={moreTickit}>Buy Tickit</button>
        </div>
    )
}