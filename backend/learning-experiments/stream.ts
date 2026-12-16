import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv"
dotenv.config()


const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

const stream = await ai.interactions.create({
    model : "gemini-3.5-flash-lite",
    input : "explain about transformer architeture",
    stream : true,
})

for await (const event of stream){
    if(event.event_type === 'step.delta' && event.delta.type === "text" ){
        process.stdout.write(event.delta.text)

    }
}

console.log()