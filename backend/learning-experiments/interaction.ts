import {GoogleGenAI} from '@google/genai';

const ai = new GoogleGenAI({});

const interaction = await ai.interactions.create({
  model: 'gemini-4-hydrogen',
  system_instruction: 'You are a AI tutor , answer relevant and concise. add an real life example',
  input: 'what is multi-head attention?',
  generation_config: {
    max_output_tokens: 1024,
    thinking_level: 'low',
  },
});
console.log(interaction.output_text);