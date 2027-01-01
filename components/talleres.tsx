"use client"

import Image from "next/image"
import { useState } from "react"
import { talleres } from "@/lib/vibralma"

export function Talleres() {
  const [activo, setActivo] = useState(0)

  return (
    <>
      <div className="pestanas" role="group" aria-label="Tipo de taller">
        {talleres.map((t, i) => (
          <button key={t.grupo} type="button" aria-pressed={i === activo} onClick={() => setActivo(i)}>
            {t.grupo}
          </button>
        ))}
      </div>
      <ul className="lista-talleres" key={activo}>
        {talleres[activo].items.map((t) => (
          <li key={t.nombre}>
            {t.foto ? (
              <Image src={`/muestra/equipo/${t.foto}.webp`} alt={t.guia ?? ""} width={84} height={84} />
            ) : (
              <span className="sin-foto" aria-hidden="true" />
            )}
            <div>
              <h3>{t.nombre}</h3>
              {t.guia && <p className="guia">Con {t.guia}</p>}
              <p>{t.texto}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
