export const metadata = {
  title: 'MiToma | Tu medicación, a tiempo',
  description:
    'MiToma - Dispensador inteligente de medicamentos con recordatorios, aplicación móvil y entrega controlada de una pastilla por toma.'
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
