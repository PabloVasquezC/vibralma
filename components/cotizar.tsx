"use client"

import { useState } from "react"
import { wa } from "@/lib/vibralma"

const FORMATOS = ["Una sesión de sonidos", "Un taller", "Un día completo de bienestar"]
const TAMANOS = ["Hasta 15 personas", "16 a 30", "31 a 60", "Más de 60"]

export function Cotizar() {
  const [formato, setFormato] = useState(FORMATOS[0])
  const [personas, setPersonas] = useState(TAMANOS[0])
  const [empresa, setEmpresa] = useState("")

  const mensaje =
    `Hola Hugo, quiero cotizar para ${empresa.trim() || "mi empresa"}. ` +
    `Nos interesa: ${formato.toLowerCase()}. Somos: ${personas.toLowerCase()}.`

  return (
    <div className="cotizar">
      <h3>Pide tu cotización</h3>
      <label htmlFor="empresa">Empresa o institución</label>
      <input
        id="empresa"
        value={empresa}
        onChange={(e) => setEmpresa(e.target.value)}
        autoComplete="organization"
        maxLength={80}
      />
      <label htmlFor="formato">Qué necesitan</label>
      <select id="formato" value={formato} onChange={(e) => setFormato(e.target.value)}>
        {FORMATOS.map((f) => <option key={f}>{f}</option>)}
      </select>
      <label htmlFor="personas">Cuántas personas</label>
      <select id="personas" value={personas} onChange={(e) => setPersonas(e.target.value)}>
        {TAMANOS.map((t) => <option key={t}>{t}</option>)}
      </select>
      <a className="btn btn-oro" href={wa(mensaje)} target="_blank" rel="noopener noreferrer">
        Cotizar por WhatsApp
      </a>
      <p>Se abre WhatsApp con el mensaje listo para enviar.</p>
    </div>
  )
}
