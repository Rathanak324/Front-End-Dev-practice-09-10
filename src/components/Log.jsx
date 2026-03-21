import React from "react";

function Log({ listLog }){
    
    return(
    <>
        <section id="log" className="container">
        <h2>Battle Log</h2>
        <ul>
            {listLog.map((list, i) =>(
                <li key={i}>
                    <span style={{color: list.isPlayer ? "purple": "orange"}}>{list.isPlayer ? "Player" : "Monster"}</span>
                    <span style={{color: list.isDamage ? "red": "green"}}>{list.text}</span>
                </li>
            ))}
        </ul>
        </section>
    </>
    );
}

export default Log