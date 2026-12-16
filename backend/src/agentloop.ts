import { GoogleGenAI, type Interactions } from "@google/genai";
import { TOOLS } from "./tools";
import { getSystemPrompt } from "./prompt";
import { askquestion, runBash, truncateresult } from "./utils/tool.utils";


const MAX_STEPS = 10

export async function agentloop({
    ai,
    userinput,
    previous_interaction_id,
    projectPath,
}:{ ai: GoogleGenAI; userinput:string; previous_interaction_id?:string; projectPath:string;}) :Promise<string | undefined>{

    let steps = 0;
    let currentId = previous_interaction_id;
    let nextInput : Interactions.CreateModelInteractionParamsStreaming["input"] = userinput

    while(true){
        steps++

        if(steps > MAX_STEPS){
            const answer = await askquestion(
                `\n Agent stopped before finishing task . ${MAX_STEPS} steps for agent completed do you want to continue (y/n)`
            )
            if(answer.trim().toLowerCase() === "y"){
                steps = 0
            }else{
                console.log("stopped at max steps")
                return currentId;
            }
        }

        const stream = await ai.interactions.create({
            model : "gemini-3.5-flash-lite",
            input : nextInput,
            tools : TOOLS,
            system_instruction : getSystemPrompt(projectPath),
            previous_interaction_id : currentId,
            stream : true,
        })


        let tool_call : {id: string, name : string, arguments: Record<string, any>} | undefined
        

        for await(const event of stream){
            if(event.event_type === "interaction.completed" || event.event_type === "interaction.created"){
                currentId = event.interaction.id;
            }
            if(event.event_type === "step.start" && event.step.type === "function_call"){
                tool_call = {
                    id : event.step.id,
                    name : event.step.name,
                    arguments : event.step.arguments ?? {}
                }
                

            };
            
            if(event.event_type === 'step.delta' && event.delta.type === "text" ){
                process.stdout.write(event.delta.text)
            }
        }

        if(!tool_call){
            console.log()
            return currentId
        }

        let tooloutput : unknown

        if(tool_call.name === "BASH"){
            const {command, purpose} = tool_call.arguments as {command: string; purpose: string;}

            const approval = await askquestion(
            `\n\nAGENT wants to run BASH:\n  Purpose: ${purpose}\n  Command: ${command}\nApprove? (y/n): `
        );
        if (approval.trim().toLowerCase() === "y"){
            const raw = await runBash({command, projectpath : projectPath})
            tooloutput = truncateresult(raw);
        }else{
            tooloutput ={
                denied : true,
                message : "user denied to run BASH avoid running it again"
            }
        }
    }
        nextInput = [
            {
                type :"function_result",
                call_id : tool_call.id,
                name : tool_call.name,
                result : JSON.stringify(tooloutput)
            }
        ];
    

    }
}