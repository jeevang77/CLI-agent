import {stdin as input , stdout as output } from "process"
import readline from "readline";
import path from "path";
import { spawn } from "child_process";

export const projectroot = path.resolve(import.meta.dirname, "../../../sandbox");

const rl = readline.createInterface({ input , output})

export function askquestion(prompt : string): Promise<string>{
    return new Promise((resolve) => {
        rl.question(prompt, (answer) => resolve(answer))
    });
}

export function closereadline(){
    rl.close();
}

export function runBash({command, projectpath}: {command: string, projectpath : string}) : Promise<{stdout:string, stderr: string}>{
    return new Promise((resolve) => {

        const child = spawn("powershell.exe", ["-NoProfile", "-Command", command], {cwd: projectpath})

        let stderr = ""
        let stdout = ""

        child.stdout.on("data", (chunk) => (stdout += chunk.toString()))
        child.stderr.on("data", (chunk) => (stderr += chunk.toString()))
        child.on("error", (err) => resolve({stdout, stderr: err.message}))

        child.on("close", () => resolve({stdout, stderr}))

    });
}

const MAX_RESULT_LENGTH= 3000;
 
function truncate(text:string) : string {
    if(text.length <= MAX_RESULT_LENGTH ) return text;
    const remaining = text.length - MAX_RESULT_LENGTH
    return `${text.slice(0, MAX_RESULT_LENGTH)} [...truncated ${remaining} more characters.narrow your command]`
}

export function truncateresult({stdout = "", stderr = ""} : {stdout?:string, stderr?:string}){
    if(stderr){
        return {stdout :"",stderr: truncate(stderr)}
    }
    return {stdout : truncate(stdout), stderr : ""}
}

