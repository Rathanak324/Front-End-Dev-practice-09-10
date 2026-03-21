import React from "react";

function GameOver ( {title , restartKey, OnAttack, OnHeal, OnSpecial, OnKill, canUseSpecial} ){
    const isGameOver = title === "";

    return (
        <>
        {isGameOver && (
            <section id="controls">
                <button onClick={OnAttack}>ATTACK</button>
                <button onClick={OnSpecial} disabled={!canUseSpecial}>SPECIAL !</button>
                <button onClick={OnHeal}>HEAL</button>
                <button onClick={OnKill}>KILL YOURSELF</button>
            </section>
        )}

        {!isGameOver && (
            <section className="container">
                <h2>Game Over!</h2>
                <h3>{title}</h3>
                <button onClick={restartKey}>Start New Game</button>
            </section>
        )}
        </>
    );
}

export default GameOver