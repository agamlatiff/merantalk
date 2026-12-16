export const BLANK_TOKEN_REGEX = /\[blank\]|_{3,}|(?<!\S)_{2,}(?!\S)/g

export const formatSentenceTemplateWithBlank = (
  template: string,
  previewValue: string
): string => {
  const normalized = template.replace(BLANK_TOKEN_REGEX, '[blank]')
  const segments = normalized.split('[blank]')
  if (segments.length <= 1) return template
  const blankCount = segments.length - 1
  if (!previewValue) {
    return segments.join(' ______ ')
  }
  if (blankCount > 1) {
    const parts = previewValue
      .split(/\s*(?:[・/／…]|\.{3})\s*/)
      .map((part) => part.trim())
      .filter(Boolean)
    if (parts.length === blankCount) {
      return segments.reduce(
        (acc, seg, idx) =>
          idx < blankCount ? `${acc}${seg} 「${parts[idx]}」 ` : `${acc}${seg}`,
        ''
      )
    }
  }
  return segments.join(` 「${previewValue}」 `)
}
