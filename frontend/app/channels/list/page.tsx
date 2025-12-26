"use client"

import Link from "next/link"
import { Hash, Plus, Users, MessageSquare } from "lucide-react"
import { Button } from "@/src/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/src/components/ui/card"
import { ScrollArea } from "@/src/components/ui/scroll-area"
import { useChannelContext } from "@/app/hooks/useChannelContext"


export default function ChannelsListPage() {

    const { channels, userName } = useChannelContext()


    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
                            <MessageSquare className="w-10 h-10 text-primary" />
                            Chat Rooms
                        </h1>
                        <p className="text-muted-foreground text-lg">
                            Olá, <span className="font-semibold text-foreground">{userName}</span>
                        </p>
                    </div>
                    <Link href="/channels/create">
                        <Button size="lg" className="gap-2">
                            <Plus className="w-5 h-5" />
                            Criar Canal
                        </Button>
                    </Link>
                </div>

                <Card className="border-border/50">
                    <CardHeader>
                        <CardTitle className="text-2xl">Canais Disponíveis</CardTitle>
                        <CardDescription>Selecione um canal para começar a conversar</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ScrollArea className="h-500 pr-4">
                            <div className="space-y-3">
                                {channels.map((channel) => (
                                    <Link key={channel.id} href={`/chat/${channel.id}`}>
                                        <div className="group relative overflow-hidden rounded-xl border border-border/50 bg-card hover:bg-accent/50 hover:border-primary/50 transition-all duration-200 p-4 cursor-pointer">
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                                        <Hash className="w-6 h-6 text-primary" />
                                                    </div>
                                                    <div>
                                                        <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                                                            {channel.name}
                                                        </h3>
                                                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                                            <Users className="w-4 h-4" />
                                                            <span>{channels.length || 0} membros</span>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}
