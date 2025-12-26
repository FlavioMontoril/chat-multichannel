"use client"

import { useEffect, useState, useRef, type FormEvent, type ChangeEvent } from "react"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/src/components/ui/button"
import { ArrowLeft, Hash, Send, User } from "lucide-react"
import { Card } from "@/src/components/ui/card"
import { ScrollArea } from "@/src/components/ui/scroll-area"
import { Input } from "@/src/components/ui/input"
import { Avatar } from "@/src/components/ui/avatar"
import { useChannelContext } from "@/app/hooks/useChannelContext"

export default function ChatPage() {
    const [message, setMessage] = useState("")
    const { channel, joinChannel, createMessage, userName } = useChannelContext()
    const { channelId } = useParams<{ channelId: string }>()

    const router = useRouter()
    const joinedRef = useRef(false)
    const bottomRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [channel?.messages])

    useEffect(() => {
        if (!channelId) {
            router.push("/channels")
            return
        }

        if (!userName) {
            router.push("/login")
            return
        }

        if (!joinedRef.current) {
            joinChannel(channelId)
            joinedRef.current = true
        }
    }, [channelId, userName, router, joinChannel])

    function handleSetMesssage(e: ChangeEvent<HTMLInputElement>) {
        setMessage(e.target.value)
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        createMessage(message)
        setMessage("")
    }

    if (!userName) {
        return null
    }

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Header */}
            <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="container max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/channels/list">
                            <Button variant="ghost" size="sm" className="gap-2">
                                <ArrowLeft className="w-4 h-4" />
                                Voltar
                            </Button>
                        </Link>
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                <Hash className="w-5 h-5 text-primary" />
                            </div>
                            <div>
                                <h1 className="font-bold text-lg">{channel?.name}</h1>
                                <p className="text-xs text-muted-foreground">Canal público</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="w-4 h-4" />
                        <span>{userName}</span>
                    </div>
                </div>
            </header>

            {/* Messages Area */}
            <div className="flex-1 container max-w-5xl mx-auto px-4 py-6">
                <ScrollArea className="h-[calc(100vh-200px)]">
                    <div className="space-y-4 pb-4">
                        {channel?.messages.map((msg, index) => {
                            const isOwnMessage = msg.userName === userName
                            return (
                                <div key={index} className={`w-full flex gap-3 ${isOwnMessage ? "flex-row-reverse" : "flex-row"}`}>
                                    <Avatar className="w-10 h-10">
                                        {/* <AvatarFallback className={isOwnMessage ? "bg-primary text-primary-foreground" : "bg-muted"}>
                                            {msg.userName.charAt(0).toUpperCase()}
                                        </AvatarFallback> */}
                                    </Avatar>
                                    <div className={`flex-1 ${isOwnMessage ? "items-end" : "items-start"} flex flex-col max-w-[85%] sm:max-w-[70%]`}>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-semibold text-sm">{msg.userName}</span>
                                            <span className="text-xs text-muted-foreground">{new Date(msg.createdAt).toLocaleString("pt-BR")}</span>
                                        </div>
                                        <Card
                                            className={`p-3 ${isOwnMessage ? "bg-primary text-primary-foreground border-primary" : "bg-muted border-border/50"
                                                }`}
                                        >
                                            <p className="text-sm leading-relaxed wrap-break-words">{msg.message}</p>
                                        </Card>
                                    </div>
                                </div>
                            )
                        })}
                        <div ref={bottomRef} />
                    </div>
                </ScrollArea>
            </div>

            {/* Input Area */}
            <div className="border-t border-border/50 bg-card/50 backdrop-blur-sm sticky bottom-0">
                <div className="container max-w-5xl mx-auto px-4 py-4">
                    <form onSubmit={handleSubmit} className="flex gap-3">
                        <Input
                            type="text"
                            placeholder="Digite sua mensagem..."
                            onChange={handleSetMesssage}
                            value={message}
                            className="flex-1 h-12 text-base"
                        />
                        <Button type="submit" size="lg" className="gap-2 px-6">
                            <Send className="w-5 h-5" />
                            Enviar
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    )
}
