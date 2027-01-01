"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"

/** Colores del logo, de izquierda a derecha. */
const COLORES = ["#4fc3f7", "#3f7be0", "#8a6be0", "#c774c9", "#f08a7d", "#ffc56b"]

/** Parciales de un gong: no son armónicos exactos y vienen en pares que "baten". */
const PARCIALES = [
  [98, 0.5, 7],
  [98.7, 0.4, 7],
  [147, 0.25, 5.5],
  [203, 0.2, 4.5],
  [204.1, 0.16, 4.5],
  [281, 0.1, 3.2],
  [349, 0.07, 2.4],
  [467, 0.04, 1.5],
]

export function Gong() {
  const lienzo = useRef<HTMLCanvasElement>(null)
  const energia = useRef(0)
  const despertar = useRef<() => void>(() => {})
  const audio = useRef<AudioContext | null>(null)
  const [golpes, setGolpes] = useState(0)

  useEffect(() => {
    const c = lienzo.current!
    const ctx = c.getContext("2d")!
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches
    let ancho = 0
    let alto = 0
    let cuadro = 0
    let visible = true
    let degradado: CanvasGradient

    const medir = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2)
      ancho = c.clientWidth
      alto = c.clientHeight
      c.width = ancho * dpr
      c.height = alto * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      degradado = ctx.createLinearGradient(0, 0, ancho, 0)
      COLORES.forEach((color, i) => degradado.addColorStop(i / (COLORES.length - 1), color))
      dibujar(performance.now())
    }

    const dibujar = (ahora: number) => {
      const t = quieto ? 0 : ahora / 1000
      const e = energia.current
      ctx.clearRect(0, 0, ancho, alto)
      ctx.strokeStyle = degradado
      ctx.lineWidth = 1
      const medio = alto / 2
      const lineas = 18
      for (let n = 0; n < lineas; n++) {
        const k = n / (lineas - 1)
        ctx.globalAlpha = 0.16 + 0.5 * k
        ctx.beginPath()
        for (let x = 0; x <= ancho; x += 6) {
          const u = x / ancho
          // Crestas que nacen de una misma línea, como las del logo.
          const cresta =
            Math.sin(u * 9.5 + t * 0.35) * 0.55 +
            Math.sin(u * 17 - t * 0.5) * 0.3 +
            Math.sin(u * 31 + t * 5) * 0.35 * e
          const y = medio + cresta * (alto * (0.2 + 0.24 * e)) * (0.25 + 0.75 * k)
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
        }
        ctx.stroke()
      }
      ctx.globalAlpha = 1
    }

    const ciclo = (ahora: number) => {
      energia.current *= 0.988
      if (energia.current < 0.004) energia.current = 0
      dibujar(ahora)
      cuadro = visible ? requestAnimationFrame(ciclo) : 0
    }
    despertar.current = () => {
      if (!quieto && !cuadro && visible) cuadro = requestAnimationFrame(ciclo)
    }

    const tamano = new ResizeObserver(medir)
    tamano.observe(c)
    const vista = new IntersectionObserver(([v]) => {
      visible = v.isIntersecting
      despertar.current()
    })
    vista.observe(c)
    return () => {
      cancelAnimationFrame(cuadro)
      tamano.disconnect()
      vista.disconnect()
      audio.current?.close()
      audio.current = null
    }
  }, [])

  const tocar = () => {
    energia.current = 1
    despertar.current()
    setGolpes((g) => g + 1)

    const ac = (audio.current ??= new AudioContext())
    ac.resume()
    const ahora = ac.currentTime
    const filtro = ac.createBiquadFilter()
    filtro.type = "lowpass"
    filtro.frequency.setValueAtTime(1400, ahora)
    filtro.frequency.exponentialRampToValueAtTime(260, ahora + 4)
    const salida = ac.createGain()
    salida.gain.value = 0.32
    filtro.connect(salida).connect(ac.destination)
    for (const [hz, volumen, dura] of PARCIALES) {
      const o = ac.createOscillator()
      const g = ac.createGain()
      o.frequency.value = hz
      g.gain.setValueAtTime(0, ahora)
      g.gain.linearRampToValueAtTime(volumen, ahora + 0.05)
      g.gain.exponentialRampToValueAtTime(0.0001, ahora + dura)
      o.connect(g).connect(filtro)
      o.start(ahora)
      o.stop(ahora + dura)
    }
  }

  return (
    <div className="gong">
      <canvas ref={lienzo} className="ondas" aria-hidden="true" />
      <button type="button" className="aro" onClick={tocar} aria-label="Tocar el gong, con sonido">
        {golpes > 0 && <span key={golpes} className="eco" aria-hidden="true" />}
        <Image
          src="/muestra/hugo-gong.webp"
          alt="Hugo Polz sentado junto a su gong durante una sesión al aire libre"
          width={422}
          height={422}
          priority
        />
        <span className="toca">Toca el gong</span>
      </button>
    </div>
  )
}
