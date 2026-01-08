// import OpenAI from "openai";
// import readlineSync from "readline-sync"

// const client = new OpenAI({
//   apiKey: '',
//   baseURL: "https://api.groq.com/openai/v1",
// });





// const user = "What's the weather like in Patiala today?";

// client.chat.completions.create({
//     model: 'llama-3.1-8b-instant',
//     messages: [{ role: "user", content: user }],
// })
// .then((e)=> {
//     console.log(e.choices[0].message.content);    
// })






// const SYSYTEM_PROMPT = `you are an AI Assistant with start,plan,action,Observation and Output State.
// Wait for the user Prompt and first plan using available tools.
// After planning, Take the action with appropriate tools and wait for observation based on Action
// once you get the observation,Return the AI response based on Start prompt and observation
  
// Strictly follow the JSON format for all your responses.

// Available Tools:
// - function: getWeatherDetails(city: string) : string

// Example:
// START
// { "type":"output","output": "Hello! How can I assist you today?" }
// { "type":"user","user":"What's the weather in patiala ?" }
// { "type": "plan", "plan": " i will Call getWeatherDetails for patiala" }
// { "type": "action", "function": "getWeatherDetails", "input": "patiala"}
// { "type": "observation", "observation": "10°C" }
// { "type": "output", "output": "The weather in Patiala today is 11." }
// END
// `;

// const user = "What's the weather in Patiala today?";

// async function chat() {
//    const result = await client.chat.completions.create({
//     model: 'llama-3.1-8b-instant',
//     messages: [
//         { role: "system", content: SYSYTEM_PROMPT },
//         { role: "user", content: user }
//     ],
// })
// console.log(result.choices[0].message.content);
// }

// chat()








import OpenAI from "openai";
import readlineSync from "readline-sync";

const client = new OpenAI({
  apiKey: '',
  baseURL: "https://api.groq.com/openai/v1",
});

function getWeatherDetails(city = "") {
  if (city.toLocaleLowerCase() == 'patiala') return '100°C, Cloudy';
  if (city.toLocaleLowerCase() == 'delhi') return '15°C, Sunny';
  if (city.toLocaleLowerCase() == 'mumbai') return '30°C, Humid';
  return 'Data not available';
}

const SYSYTEM_PROMPT = `you are an AI Assistant with start,plan,action,Observation and Output State.
Wait for the user Prompt and first plan using available tools.
After planning, Take the action with appropriate tools and wait for observation based on Action
once you get the observation,Return the AI response based on Start prompt and observation

Strictly follow the JSON format for all your responses.

Available Tools:
- function: getWeatherDetails(city: string) : string

Example:
START
{ "type":"output","output": "Hello! How can I assist you today?" }
{ "type": "user", "user": "What's the weather in patiala ?" }
{ "type": "plan", "plan": " i will Call getWeatherDetails for patiala" }
{ "type": "action", "function": "getWeatherDetails", "input": "patiala" }
{ "type": "observation", "observation": "10°C" }
{ "type": "output", "output": "The weather in Patiala today is 10." }
END
`;

const tools = {
  "getWeatherDetails": getWeatherDetails,
};

const message = [{ role: "system", content: SYSYTEM_PROMPT }];

async function start() {
  while (true) {
    const query = readlineSync.question("User: ");
    const q = {
      type: "user",
      user: query,
    };
    message.push({ role: "user", content: JSON.stringify(q) });

    while (true) {
      const chat = await client.chat.completions.create({
        model: 'llama-3.1-8b-instant',
        messages: message,
        response_format: { type: "json_object" }
      });

      const result = chat.choices[0].message.content;
      console.log(result);

      message.push({ role: "assistant", content: result });

      const call = JSON.parse(result);

      console.log(call);

      if (call.type == "output") {
        console.log(`🐦‍🔥: ${call.output}`);
        break;
      } else if (call.type == "action") {
        const fn = tools[call.function];
        const obse = fn(call.input);
        const obs = { "type": "observation", "observation": obse };
        message.push({ role: "developer", content: JSON.stringify(obs) });

        const output = { 
          type: "output", 
          output: `The weather in ${call.input} today is ${obse}.` 
        };
        message.push({ role: "assistant", content: JSON.stringify(output) });
      }
    }
  }
}

start();






// good ex go first with itt

// import readlineSync from "readline-sync"
// import OpenAI from "openai";

// const client = new OpenAI({
//   apiKey: '',
//   baseURL: "https://api.groq.com/openai/v1",
// });


// const messages = [
//   { role: "system", content: "You are a helpful assistant." }
// ];

// async function runAgent(userInput) {
//   messages.push({ role: "user", content: userInput });

//   const response = await client.responses.create({
//     model: "llama-3.1-8b-instant",
//     input: messages,
//   });

//   const assistantReply = response.output_text;

//   messages.push({ role: "assistant", content: assistantReply });
//   return assistantReply;
// }

// async function main(){
//   while (true) {
//     const query = readlineSync.question("User: ");

//     if (query.toLowerCase() === "exit") {
//       console.log("Bye 👋");
//       break;
//     }

//     const reply = await runAgent(query);
//     console.log("Assistant:", reply);
//   }
// }

// main();























// ex with OPENROUTER

// import {OpenRouter} from "@openrouter/sdk";

// const openRouter = new OpenRouter({
//   apiKey: ""
// });

// const completion = await openRouter.chat.send({
//   model: "openai/gpt-4o-mini", 
//   messages: [
//     {
//       role: "user",
//       content: "What is the meaning of life?",
//     },
//   ],
//   max_tokens: 512,   
//   stream: false,
// });

// console.log(completion.choices[0].message.content);






