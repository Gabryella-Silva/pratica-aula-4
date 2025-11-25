import { useEffect } from "react";

// primeira parte do ciclo de vida - montagem
export function Saudacao(){

    useEffect (() => {
        console.log("Componente montado!");

    }, []);

    return (
        <div>
        <h2> Olá, estou aprendendo a usar React com useEffect</h2>
        </div>
    )
   
};