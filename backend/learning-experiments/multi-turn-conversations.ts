import {GoogleGenAI} from '@google/genai';
import dotenv from "dotenv"


dotenv.config()

const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});

const firstTurn = {
  type: 'user_input' as const,
  content: [{type: 'text' as const, text: 'Hi, my name is Amir.'}],
};
const first = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [firstTurn],
  store: false,
});
console.log(first.output_text);

const second = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  input: [
    firstTurn,
    ...(first.steps ?? []),
    {type: 'user_input', content: [{type: 'text', text: 'What is my name?'}]},
  ],
  store: false,
});
console.log(second.output_text);