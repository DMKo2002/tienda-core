'use client'

// Pantalla de entrada "Acceso minorista / Acceso mayorista" sobre la home.
// Se activa por tienda con store_config.access_gate_enabled. La home decide en
// el servidor si la muestra (sin sesión y sin la cookie de abajo); los links
// directos a productos no pasan por acá.
import { useEffect, useState } from 'react'
import Link from 'next/link'

export const ACCESS_GATE_COOKIE = 'gounuri_gate'

interface Props {
  storeName: string
  logoUrl?: string | null
  imageUrl?: string | null
}

export default function AccessGate({ storeName, logoUrl, imageUrl }: Props) {
  const [open, setOpen] = useState(true)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  if (!open) return null

  function enterRetail() {
    // Cookie de sesión: se vuelve a preguntar al cerrar el navegador.
    document.cookie = `${ACCESS_GATE_COOKIE}=1; path=/; SameSite=Lax`
    setOpen(false)
  }

  const button = 'w-full py-4 text-xs tracking-[0.2em] uppercase text-center transition-colors'

  return (
    <div role="dialog" aria-modal="true" aria-label={`Ingresar a ${storeName}`}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[#E3E0DA]">
      {imageUrl && (
        <>
          <img src={imageUrl} alt="" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/35" />
        </>
      )}
      <div className="relative w-full max-w-md bg-white px-8 py-10 flex flex-col items-center gap-4 shadow-xl">
        {logoUrl
          ? <img src={logoUrl} alt={storeName} className="max-h-20 w-auto mb-4" />
          : <p className="font-display text-3xl font-light text-[var(--color-charcoal)] mb-4">{storeName}</p>}
        <button type="button" onClick={enterRetail}
          className={`${button} bg-[var(--color-charcoal)] text-white hover:bg-[var(--color-stone)]`}>
          Acceso minorista
        </button>
        <Link href="/cuenta/login?tipo=mayorista"
          className={`${button} border border-[var(--color-charcoal)] text-[var(--color-charcoal)] hover:bg-[var(--color-charcoal)] hover:text-white`}>
          Acceso mayorista
        </Link>
      </div>
    </div>
  )
}
