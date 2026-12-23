export type Language = 'pt' | 'en'
export type ContactField = 'name' | 'email' | 'phone' | 'project' | 'message'
export type ContactErrors = Partial<Record<ContactField, string>>
export const projectIds = ['institutional', 'ecommerce', 'landing', 'portal', 'other'] as const

const errors = {
  pt: {
    name: 'Informe um nome entre 2 e 100 caracteres.',
    email: 'Informe um e-mail válido.',
    phone: 'Informe um telefone válido com código do país ou DDD.',
    project: 'Selecione o tipo de projeto.',
    message: 'Conte sobre seu projeto (10 a 2.000 caracteres).',
  },
  en: {
    name: 'Enter a name between 2 and 100 characters.',
    email: 'Enter a valid email address.',
    phone: 'Enter a valid phone number including your country or area code.',
    project: 'Select a project type.',
    message: 'Tell us about your project (10–2,000 characters).',
  },
} satisfies Record<Language, Record<ContactField, string>>

export function validPhone(value: string): boolean {
  const trimmed = value.trim()
  if (!/^\+?[\d\s().-]+$/.test(trimmed)) return false
  const digits = trimmed.replace(/\D/g, '')
  return digits.length >= 8 && digits.length <= 15 && !/^(\d)\1+$/.test(digits)
}

export function validateContact(values: Record<ContactField, string>, language: Language): ContactErrors {
  const fields: ContactErrors = {}
  const copy = errors[language]
  if (values.name.trim().length < 2 || values.name.length > 100) fields.name = copy.name
  if (values.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) fields.email = copy.email
  if (!validPhone(values.phone)) fields.phone = copy.phone
  if (!projectIds.some(id => id === values.project)) fields.project = copy.project
  if (values.message.trim().length < 10 || values.message.length > 2000) fields.message = copy.message
  return fields
}

export function confirmedSubmission(responseOk: boolean, result: unknown): boolean {
  if (!responseOk || typeof result !== 'object' || result === null || !('success' in result)) return false
  return result.success === true || result.success === 'true'
}
