




const formatter = new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    year: 'numeric',
    month: 'long',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  })

export function formatISOToJakartaTimeZoneLocale(dateString: string): string {
  if(!dateString) return '';
  return formatter.format(new Date(dateString))
}

export function isValidDateString(dateString: string) {
  const date = new Date(dateString);
  return !isNaN(date.getTime());
}