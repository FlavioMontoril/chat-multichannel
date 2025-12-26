"use client"

import { useState, type FormEvent, type ChangeEvent, useEffect } from "react"
import { useRouter } from "next/navigation"
import { ArrowLeft, Hash, MessageSquare } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Button } from "@/src/components/ui/button"
import { Input } from "@/src/components/ui/input"
import { useChannelContext } from "@/app/hooks/useChannelContext"

export default function ChannelCreatePage() {
    const [channelName, setChannelName] = useState("")
    const { createChannel, userName } = useChannelContext()
    const router = useRouter()

    useEffect(() => {
        if (!userName) {
            router.push("/login")
            return
        }
    }, [])

    function handleSetChannelName(e: ChangeEvent<HTMLInputElement>) {
        setChannelName(e.target.value)
    }
    
    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        createChannel(channelName)
        setChannelName("")
        router.push("/channels/list")

    }

    if (!userName) {
        return null
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-background to-muted/20 p-4">
            <Card className="w-full max-w-md border-border/50 shadow-2xl">
                <CardHeader className="space-y-4">
                    <Link href="/login">
                        <Button variant="ghost" size="sm" className="gap-2 -ml-2">
                            <ArrowLeft className="w-4 h-4" />
                            Voltar
                        </Button>
                    </Link>
                    <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <MessageSquare className="w-8 h-8 text-primary" />
                    </div>
                    <div className="space-y-2">
                        <CardTitle className="text-3xl font-bold">Criar Novo Canal</CardTitle>
                        <CardDescription className="text-base">Escolha um nome único para seu canal</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="channelName" className="text-sm font-medium text-foreground">
                                Nome do Canal
                            </label>
                            <div className="relative">
                                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <Input
                                    id="channelName"
                                    type="text"
                                    placeholder="Digite o nome do canal"
                                    onChange={handleSetChannelName}
                                    value={channelName}
                                    className="pl-10 h-12 text-base"
                                    required
                                />
                            </div>
                        </div>
                        <Button type="submit" className="w-full h-12 text-base font-semibold" size="lg">
                            Criar Canal
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
