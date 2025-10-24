import { Agent } from '@mastra/core/agent'
import { Memory } from '@mastra/memory'
import { LibSQLStore } from '@mastra/libsql'
import { weatherAgent } from './weather-agent'
import { weatherTool } from '../tools/weather-tool'
import { weatherWorkflow } from '../workflows/weather-workflow'
import { OpenAIRealtimeVoice } from '@mastra/voice-openai-realtime'

export const generalAgent = new Agent({
    name: 'General Agent',
    instructions: `
      You are a helpful assistant helping the user completing their request.
`,
    model: 'openai/gpt-4o-mini',
    // tool uses
    // tools: {
    //     weatherTool
    // },
    // agent as tool
    // agents: { weatherAgent },
    // allow agent to execute workflows
    workflows: { weatherWorkflow },
    memory: new Memory({
        options: {
            lastMessages: 10
        },
        storage: new LibSQLStore({
            // Conversation into memory storage, if it needs to persist, change to file:../mastra.db
            url: ":memory:",
        },),
    }),
    voice: new OpenAIRealtimeVoice()
})
