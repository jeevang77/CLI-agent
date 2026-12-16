import { GoogleGenAI } from "@google/genai";
import readline from "readline"
import dotenv from "dotenv"
import { askquestion, closereadline, projectroot } from "./utils/tool.utils";
import { agentloop } from "./agentloop";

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

        previous_interaction_id = await agentloop({
            ai,
            userinput,
            previous_interaction_id,
            projectPath : projectroot
        });
        firstTurn = false
    }
}


main()
