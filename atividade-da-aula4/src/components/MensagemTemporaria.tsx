import { useState, useEffect } from "react";

export function MensagemTemporaria(){
    const [visivel, setVisivel] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisivel(false);
        }, 5000);

        return () => clearTimeout(timer);
    }, []);


    return(
        <div>
            <h2> Mensagem Temporaria</h2>
            { visivel && <p> Essa mensagem temporaria desaparece em 5 segundos </p>}
        </div>
    )

}