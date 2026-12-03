export const siteConfig = {
  name: 'Dr. Edu Mourão',
  profession: 'Cirurgião-Dentista',
  cro: '15260',
  whatsappPhone: '5588999966471',
  whatsappMessage:
    'Olá, Dr. Edu! Gostaria de informações sobre o agendamento de uma consulta.',
  clinicAddress: '',
  mapsUrl: 'https://maps.app.goo.gl/hbr6bxg3za3B2PVw6',
  professionalInfo: {
    presentation: 'Cada sorriso, uma história.',
    education: 'Pós em Implantodontia.',
    qualifications: 'Especializando em Reabilitação Oral.',
    care: 'Localidades indicadas no perfil profissional: Poranga e Fortaleza.',
  },
}

export const whatsappUrl = siteConfig.whatsappPhone
  ? `https://wa.me/${siteConfig.whatsappPhone.replace(/\D/g, '')}?text=${encodeURIComponent(siteConfig.whatsappMessage)}`
  : undefined
