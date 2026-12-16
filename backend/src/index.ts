import { GoogleGenAI } from "@google/genai";
import readline from "readline"
import dotenv from "dotenv"
import { askquestion, closereadline } from "./utils/tool.utils";

dotenv.config()


const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});


async function main (){
    let firstTurn = true;
    let previous_interaction_id : string | undefined

    while(true){
        const userinput = await askquestion(
            firstTurn? "\nhi how can i help today\n" : "\nany follow up\n"
        )
        if (userinput.trim().toLowerCase() === "exit"){
            closereadline();
            break;
        }

        const stream = await ai.interactions.create({
        model : "gemini-3.5-flash-lite",
        input : userinput,
        previous_interaction_id : previous_interaction_id,
        stream : true,
        })
   
        
        for await (const event of stream){
            if(event.event_type === "interaction.completed"){
                previous_interaction_id = event.interaction.id
            }
            if(event.event_type === 'step.delta' && event.delta.type === "text" ){
                process.stdout.write(event.delta.text)
            }
        }
        console.log()
        firstTurn = false
    }
}


main()
