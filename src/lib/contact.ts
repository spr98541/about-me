export function buildMailto(to: string, name: string, message: string): string {
  const sender = name.trim();
  const subject = sender ? `Portfolio enquiry from ${sender}` : 'Portfolio enquiry';
  const body = sender ? `${message.trim()}\n\n${sender}` : message.trim();
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}
