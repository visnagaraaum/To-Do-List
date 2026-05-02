import TickitNum from "./TickitNum";
import "./Tikit.css"

export default function Tickit({tikit}){
    return(
      
      <div className="Tikit">
        
        <p>Tickit</p>
       {tikit.map ((num,idx ) => (
        <TickitNum num={num} key={idx}/>
       ))
    }
        </div>
    )
}