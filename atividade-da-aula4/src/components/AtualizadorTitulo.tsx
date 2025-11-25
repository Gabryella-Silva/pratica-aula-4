import { useState, useEffect } from "react";

export function AtualizadorDeTitulo(){
    const[titulo, setTitulo] = useState(0);

    useEffect(() => {
        document.title = `Titulo: ${titulo}`;
    }, [titulo]);


    return (
        <div>
            <h2> Atualizador de Título</h2>
            <p> Atualizou para {titulo}</p>
         <button onClick={() => setTitulo(titulo + 1)}> Mudar</button>
        </div>
    );
};