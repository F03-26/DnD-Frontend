import { useState, useEffect } from "react";
import { pipeline } from '@huggingface/transformers';

function Step6Assistant({class_, race}){

    const [resultado, setResultado] = useState("");
    const [loading, setLoading] = useState(false);
    const [generator, setGenerator] = useState(null);

    useEffect(() => {
    const loadModel = async () => {
        try{
            const pipe = await pipeline("text-generation", 'Xenova/distilgpt2');
            setGenerator(pipe);
            console.log("Modelo cargado");
        }
        catch(error){
            console.log("Error:", error.message);
        }
      
    };
    loadModel();
  }, []);

  const generarTrasfondo = async () => {
    if (!generator) return;

    setLoading(true);
    setResultado("Generando trasfondo...");

    const prompt = `Create a brief background for a Dungeons & Dragons character.`;

    try{
        const a = await pipeline("text-generation", 'Xenova/distilgpt2');
        const output = await a(prompt, {
            temperature: 2,
            max_new_tokens: 50
        });

        setResultado(output[0].generated_text);
        setLoading(false);
    }
    catch(e){
        console.log(e);
        setResultado("Error generando respuesta");
        setLoading(false);
    }    
  };

    return(
        <>
            <button className="step6-button" onClick={generarTrasfondo} disabled={!generator || loading}>Generar</button>
            <div>
                <p>{resultado}</p>
            </div>
        </>
    )
}

export default Step6Assistant;