import { useState, useEffect } from "react";

export function Contador(){
    const [contador, setContador] = useState(0);

    // atualização ciclo de vida 2
    useEffect (() => {
        console.log(`O  contador agora vale ${contador}`)
    }, [contador]);

    return(
        <div>
            <h2> Contador: {contador }</h2>
            <button onClick={() => setContador(contador + 1)}> Aumentar  </button>
        </div>
    );
}