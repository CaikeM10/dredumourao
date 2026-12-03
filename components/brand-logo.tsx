import Image from 'next/image'

export function BrandLogo() {
  return (
    <div className="brand-logo" aria-label="Logotipo oficial do Dr. Edu Mourão">
      <Image
        src="/images/dr-edu-logo.png"
        alt="Dr. Edu Mourão, cirurgião-dentista, CRO 15260"
        fill
        priority
        sizes="(max-width: 640px) 150px, 180px"
        className="brand-logo-image"
      />
    </div>
  )
}
