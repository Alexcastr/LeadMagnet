"use client"

import { useRef, useState } from "react"
import { Sparkles, RefreshCw, AlertCircle, Cpu, Copy, Check } from "lucide-react"
import ReactMarkdown from "react-markdown"
import { useQuery } from "@tanstack/react-query"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { AiSummaryContentSkeleton } from "./skeletons/AiSummaryContentSkeleton"
import { getLeads } from "@/services/api"
import { LEAD_SOURCES, type Lead, type LeadSource } from "@/types"

const SOURCE_LABELS: Record<LeadSource, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  landing_page: "Landing Page",
  referido: "Referido",
  otro: "Otro",
}

const PROVIDER_LABELS: Record<string, string> = {
  groq: "Groq · Kimi K2",
  cerebras: "Cerebras · Llama 3.1",
}

type SummaryMode = "ejecutivo" | "comercial" | "operativo"

const SUMMARY_MODE_LABELS: Record<SummaryMode, string> = {
  ejecutivo: "Ejecutivo",
  comercial: "Comercial",
  operativo: "Operativo",
}

export function AiSummary() {
  const callCount = useRef(0)
  const [filterFuente, setFilterFuente] = useState<LeadSource | "all">("all")
  const [summaryMode, setSummaryMode] = useState<SummaryMode>("ejecutivo")
  const [result, setResult] = useState<{ content: string; provider: string } | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)

  const { data: allLeads = [] } = useQuery<Lead[]>({
    queryKey: ["leads"],
    queryFn: getLeads,
  })

  const filteredLeads =
    filterFuente === "all" ? allLeads : allLeads.filter((l) => l.fuente === filterFuente)

  const generate = async () => {
    if (!filteredLeads.length) return
    setIsGenerating(true)
    setError(null)

    const provider = callCount.current % 2 === 0 ? "groq" : "cerebras"
    callCount.current += 1

    try {
      const res = await fetch("/api/ai-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leads: filteredLeads, provider, mode: summaryMode }),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error ?? "Error al generar el resumen")

      setResult({ content: data.content, provider: data.provider })
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido")
    } finally {
      setIsGenerating(false)
    }
  }

  const copySummary = async () => {
    if (!result?.content) return
    try {
      await navigator.clipboard.writeText(result.content)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setError("No se pudo copiar al portapapeles")
    }
  }

  return (
    <Card className="p-5 space-y-4" role="region" aria-label="Resumen inteligente de leads">
      <header className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-accent/20">
            <Sparkles className="w-4 h-4 text-accent" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Resumen Inteligente</h3>
            <p className="text-xs text-muted-foreground">
              Análisis generado por IA · alternando Groq / Cerebras
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Select value={summaryMode} onValueChange={(v) => setSummaryMode(v as SummaryMode)}>
            <SelectTrigger size="sm" className="w-36">
              <SelectValue placeholder="Modo" />
            </SelectTrigger>
            <SelectContent>
              {(Object.keys(SUMMARY_MODE_LABELS) as SummaryMode[]).map((mode) => (
                <SelectItem key={mode} value={mode}>
                  {SUMMARY_MODE_LABELS[mode]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filterFuente} onValueChange={(v) => setFilterFuente(v as LeadSource | "all")}>
            <SelectTrigger size="sm" className="w-40">
              <SelectValue placeholder="Todos los leads" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos los leads</SelectItem>
              {LEAD_SOURCES.map((s) => (
                <SelectItem key={s} value={s}>
                  {SOURCE_LABELS[s]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button size="sm" onClick={generate} disabled={isGenerating || filteredLeads.length === 0}>
            {isGenerating ? (
              <>
                <RefreshCw className="animate-spin" />
                Analizando…
              </>
            ) : (
              <>
                <Sparkles />
                Generar resumen
              </>
            )}
          </Button>
        </div>
      </header>

      <p className="text-xs text-muted-foreground">
        Analizando{" "}
        <span className="font-medium text-foreground">{filteredLeads.length}</span>{" "}
        lead{filteredLeads.length !== 1 ? "s" : ""}
        {filterFuente !== "all" && ` · Fuente: ${SOURCE_LABELS[filterFuente]}`}
      </p>

      {isGenerating && (
        <AiSummaryContentSkeleton />
      )}

      {error && !isGenerating && (
        <div className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Error al generar</p>
            <p className="text-xs mt-0.5 opacity-80">{error}</p>
          </div>
        </div>
      )}

      {result && !isGenerating && (
        <section className="space-y-3" aria-label="Resultado del resumen IA">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              <Cpu className="w-3 h-3 text-muted-foreground" />
              <Badge variant="secondary" className="text-xs font-normal">
                {PROVIDER_LABELS[result.provider] ?? result.provider}
              </Badge>
              <Badge variant="outline" className="text-xs font-normal">
                Modo {SUMMARY_MODE_LABELS[summaryMode]}
              </Badge>
            </div>
            <Button variant="outline" size="sm" onClick={copySummary}>
              {copied ? (
                <>
                  <Check />
                  Copiado
                </>
              ) : (
                <>
                  <Copy />
                  Copiar
                </>
              )}
            </Button>
          </div>
          <div className="prose prose-sm dark:prose-invert max-w-none text-foreground leading-relaxed [&_h2]:text-sm [&_h2]:font-semibold [&_h2]:mt-3 [&_h2]:mb-1.5 [&_p]:text-sm [&_li]:text-sm [&_hr]:my-3">
            <ReactMarkdown>{result.content}</ReactMarkdown>
          </div>
        </section>
      )}

      {!result && !isGenerating && !error && (
        <div className="rounded-lg border border-dashed flex flex-col items-center justify-center py-8 gap-2 text-center">
          <Sparkles className="w-8 h-8 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">
            Presiona «Generar resumen» para analizar tus leads con IA
          </p>
        </div>
      )}
    </Card>
  )
}
