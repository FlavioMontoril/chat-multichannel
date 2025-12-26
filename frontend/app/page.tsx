"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { MessageCircle } from "lucide-react"

export default function HomePage() {
  const router = useRouter()
  const [progress, setProgress] = useState(0)
  const [status, setStatus] = useState("Inicializando...")

  useEffect(() => {
    const steps = [
      { delay: 500, progress: 25, text: "Conectando ao servidor..." },
      { delay: 1000, progress: 50, text: "Carregando seus canais..." },
      { delay: 1500, progress: 75, text: "Preparando interface..." },
      { delay: 2000, progress: 100, text: "Pronto!" },
    ]

    steps.forEach(({ delay, progress, text }) => {
      setTimeout(() => {
        setProgress(progress)
        setStatus(text)
      }, delay)
    })

    setTimeout(() => {
      router.push("/login")
    }, 2500)
  }, [router])

  return (
    <div className="min-h-screen bg-linear-to-br from-primary/10 via-background to-accent/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8 text-center">
        {/* Logo animado */}
        <div className="flex justify-center mb-8 animate-scale-in">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl animate-pulse" />
            <div className="relative bg-card rounded-full p-6 shadow-2xl border border-border">
              <MessageCircle className="size-16 text-primary animate-pulse" />
            </div>
          </div>
        </div>

        {/* Título */}
        <div className="space-y-3 animate-fade-in">
          <h1 className="text-5xl font-bold text-foreground">ChatFlow</h1>
          <p className="text-lg text-muted-foreground">Sua comunicação em tempo real</p>
        </div>

        {/* Barra de progresso */}
        <div className="space-y-4 animate-fade-in-up">
          <div className="w-full bg-secondary rounded-full h-3 overflow-hidden shadow-inner">
            <div
              className="h-full bg-linear-to-r from-primary to-chart-1 rounded-full transition-all duration-500 ease-out relative overflow-hidden"
              style={{ width: `${progress}%` }}
            >
              <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
            </div>
          </div>

          {/* Status text */}
          <p className="text-sm font-medium text-muted-foreground animate-pulse">{status}</p>

          {/* Porcentagem */}
          <p className="text-3xl font-bold text-primary tabular-nums">{progress}%</p>
        </div>

        {/* Footer hint */}
        <p className="text-xs text-muted-foreground/60 animate-fade-in pt-8">Preparando sua experiência de chat...</p>
      </div>
    </div>
  )
}
