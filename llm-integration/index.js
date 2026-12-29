import dotenv from 'dotenv'
dotenv.config()

import rl from 'readline/promises'
import { ChatGroq } from "@langchain/groq"
import {stdin, stdout} from 'process'

const readLine = rl.createInterface({
    input:stdin,
    output:stdout,
})


const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey: process.env.GROQ_API_KEY    
})

while(true){
    let userInput = await readLine.question("Enter Your Message: ")

    const response = await llm.invoke(userInput)

    console.log(response.content)
}


