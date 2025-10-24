"use client"

import { getConversationHistory, runAgent } from "@/lib/agent"
import { Avatar } from "@heroui/avatar"
import { Button } from "@heroui/button"
import { Input } from "@heroui/input"
import { useEffect, useState } from "react"

type ROLE = "AGENT" | "USER"

const USER_ID = "itsuki"
const THREAD_ID = "1"

export default function Home() {
    const [input, setInput] = useState("")
    const [error, setError] = useState<string | null>(null)
    const [messages, setMessages] = useState<[ROLE, string][]>([])


    useEffect(() => {
        const fetchExistingMemory = async () => {
            const coreMessages = await getConversationHistory(THREAD_ID, USER_ID)
            let converted: [ROLE, string][] = []
            coreMessages.forEach(core => {
                if (core.role !== "assistant" && core.role !== "user") {
                    return
                }
            })
            for (const core of coreMessages) {
                if (core.role !== "assistant" && core.role !== "user") {
                    continue
                }
                converted.push([core.role === "assistant" ? "AGENT" : "USER", core.content.toString()])
            }
        }

        fetchExistingMemory()
    }, [])

    const sendInput = async () => {
        const prompt = input
        setInput("")
        const newMessages: [ROLE, string][] = [...messages, ["USER", prompt]]
        setMessages(newMessages)
        console.log(prompt)
        try {
            const response = await runAgent(prompt, THREAD_ID, USER_ID)
            setMessages([...newMessages, ["AGENT", response]])
        } catch (e) {
            setError(`${e}`)
        }

    }

    return (
        <div className="w-screen h-screen bg-black flex items-center">

            <div className="flex flex-col gap-0 w-[80vw] h-[80vh] max-w-3xl min-w-md items-center justify-between m-auto bg-gray-900 rounded-2xl">
                <div className="flex flex-col gap-6 w-full overflow-scroll px-8 py-8">
                    {messages.length === 0 ? <div className="text-gray-400">
                        Say something!
                    </div> : null}
                    {messages.map(([role, message], index) => (
                        <div className={`flex flex-row gap-6`} key={index}>
                            {role === "AGENT" ? <Avatar name={role} /> : null}
                            <div className={`w-full text-gray-400 border-1 rounded-xl p-4 ${role === "USER" ? "" : ""}`}>{message}</div>
                            {role === "USER" ? <Avatar name={role} color="success" /> : null}
                        </div>
                    ))}
                </div>
                <div className="flex flex-col gap-0 w-full px-8 py-4">
                    {error === null ? null : <div className="text-red-500 px-1 py-1 text-sm">{error}</div>}

                    <div className="flex flex-row gap-4 w-full">
                        <Input label="" placeholder="Chat With AI" type="text" variant="bordered" value={input} onValueChange={setInput} />
                        <Button radius="md" color="primary" onPress={async () => sendInput()}>Send</Button>
                    </div>
                </div>
            </div>
        </div>
    )
}
