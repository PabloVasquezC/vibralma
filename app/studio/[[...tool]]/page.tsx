'use client'

import { notFound } from 'next/navigation'
import { NextStudio } from 'next-sanity/studio'
import config from '@/sanity.config'
import { esMuestra } from '@/lib/vibralma'

export default function Studio() {
  // En la muestra no se abre el editor, para no tocar el contenido real.
  if (esMuestra) notFound()
  return <NextStudio config={config} />
}
