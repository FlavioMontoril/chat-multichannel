"use client"

import { useState, type FormEvent, type ChangeEvent } from "react"
import { useRouter } from "next/navigation"

import { MessageSquare, User } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card"
import { Input } from "@/src/components/ui/input"
import { Button } from "@/src/components/ui/button"
import { useChannelContext } from "../hooks/useChannelContext"

export default function LoginPage() {
    const [userName, setUserName] = useState<string>("")
    const { login } = useChannelContext()

    const router = useRouter()

    function handleSetUserName(e: ChangeEvent<HTMLInputElement>) {
        setUserName(e.target.value)
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        login(userName)
        router.push("/channels/list")
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-background via-background to-muted/20 p-4">
            <Card className="w-full max-w-md border-border/50 shadow-2xl">
                <CardHeader className="space-y-4 text-center">
                    <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <MessageSquare className="w-8 h-8 text-primary" />
                    </div>
                    <div className="space-y-2">
                        <CardTitle className="text-3xl font-bold">Bem-vindo</CardTitle>
                        <CardDescription className="text-base">Entre com seu nome de usuário para começar</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label htmlFor="username" className="text-sm font-medium text-foreground">
                                Nome de Usuário
                            </label>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <Input
                                    id="username"
                                    type="text"
                                    placeholder="Digite seu nome"
                                    onChange={handleSetUserName}
                                    value={userName}
                                    className="pl-10 h-12 text-base"
                                    required
                                />
                            </div>
                        </div>
                        <Button type="submit" className="w-full h-12 text-base font-semibold" size="lg">
                            Entrar no Chat
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
