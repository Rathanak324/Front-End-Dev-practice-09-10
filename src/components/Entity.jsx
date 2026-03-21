import React from 'react';

function Entity ({ enName, pex }){
    return (
    <>
        <section className="container">
        <h2>{enName} Health</h2>
        <div className="healthbar">
            <div style={{ width: `${pex}%`}} className="healthbar__value"></div>
        </div>
        </section>
    </>
    );
}

export default Entity