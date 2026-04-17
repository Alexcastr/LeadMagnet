"use client"

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

export const COUNTRY_CODES = [
  { code: "+57", flag: "🇨🇴", name: "Colombia" },
  { code: "+54", flag: "🇦🇷", name: "Argentina" },
  { code: "+52", flag: "🇲🇽", name: "México" },
  { code: "+55", flag: "🇧🇷", name: "Brasil" },
  { code: "+51", flag: "🇵🇪", name: "Perú" },
  { code: "+56", flag: "🇨🇱", name: "Chile" },
  { code: "+34", flag: "🇪🇸", name: "España" },
  { code: "+1",  flag: "🇺🇸", name: "EE.UU." },
  { code: "+58", flag: "🇻🇪", name: "Venezuela" },
  { code: "+593", flag: "🇪🇨", name: "Ecuador" },
  { code: "+598", flag: "🇺🇾", name: "Uruguay" },
  { code: "+591", flag: "🇧🇴", name: "Bolivia" },
  { code: "+44", flag: "🇬🇧", name: "Reino Unido" },
  { code: "+49", flag: "🇩🇪", name: "Alemania" },
] as const

interface PhoneInputProps {
  prefix: string
  number: string
  onPrefixChange: (v: string) => void
  onNumberChange: (v: string) => void
  disabled?: boolean
  className?: string
}

export function PhoneInput({ prefix, number, onPrefixChange, onNumberChange, disabled, className }: PhoneInputProps) {
  const current = COUNTRY_CODES.find((c) => c.code === prefix)

  return (
    <div className={cn("flex gap-1.5", className)}>
      <Select value={prefix} onValueChange={(v) => v && onPrefixChange(v)} disabled={disabled}>
        <SelectTrigger className="w-[106px] shrink-0" aria-label="Código de país">
          <SelectValue>
            <span className="flex items-center gap-1.5 text-sm">
              <span>{current?.flag ?? "🌍"}</span>
              <span className="tabular-nums">{prefix}</span>
            </span>
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {COUNTRY_CODES.map((c) => (
            <SelectItem key={c.code} value={c.code}>
              <span className="flex items-center gap-2">
                <span>{c.flag}</span>
                <span className="text-muted-foreground tabular-nums">{c.code}</span>
                <span>{c.name}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Input
        type="tel"
        inputMode="numeric"
        placeholder="300 000 0000"
        value={number}
        onChange={(e) => onNumberChange(e.target.value.replace(/[^\d\s-]/g, ""))}
        disabled={disabled}
        className="flex-1"
        aria-label="Número de teléfono"
      />
    </div>
  )
}

export function parsePhone(telefono: string | null | undefined): { prefix: string; number: string } {
  if (!telefono) return { prefix: "+57", number: "" }
  const match = telefono.match(/^(\+\d{1,4})\s?(.*)$/)
  if (match) return { prefix: match[1], number: match[2].trim() }
  return { prefix: "+57", number: telefono }
}
