import { useEffect } from "react";

export function Timer(){
    useEffect (() => {
        const intervalo = setInterval(() => {
            console.log("Atualizando tempo....");
        }, 50);

        return () => clearInterval(intervalo);
    }, []);

    return (
        <div>
            <p> timer rodando... Clique no console! </p>
        </div>
    )
}