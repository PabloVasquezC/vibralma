import Link from "next/link"

export default function NotFound() {
  return (
    <main className="vacio">
      <h1>Esta página no existe</h1>
      <p>Puede que el enlace haya cambiado.</p>
      <Link className="btn btn-oro" href="/">Ir al inicio</Link>
    </main>
  )
}
