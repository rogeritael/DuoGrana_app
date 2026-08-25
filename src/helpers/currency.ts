  function parseCurrencyToCents(value: string): number {
    if (!value) return 0

    const cleanValue = value.replace(/[^\d.,]/g, '')

    const normalized = cleanValue.replace(/\./g, '').replace(/,(\d{2})$/, '.$1')

    const numberValue = Number(normalized)

    if (isNaN(numberValue)) return 0

    return Math.round(numberValue * 100)
  }

  function formatCentsToBRL(valueInCents: number): string {
    return (valueInCents / 100).toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    })
  }

export { formatCentsToBRL, parseCurrencyToCents }

