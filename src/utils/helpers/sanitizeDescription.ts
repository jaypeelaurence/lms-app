/**
 * Converts escaped sequences in raw description strings from the backend.
 * Handles literal \n (backslash + n) → real newline, and \" → real quote.
 */
export const sanitizeDescription = (text: string): string => {
  return text.replace(/\\n/g, '\n').replace(/\\"/g, '"').trim();
};

/**
 * Sanitizes a description and splits it into paragraphs by double newline.
 * Suitable for detail views that render structured paragraph blocks.
 */
export const descriptionToParagraphs = (text: string): string[] => {
  return sanitizeDescription(text)
    .split(/\n{2,}/)
    .map((p) => p.replace(/\n/g, ' ').trim())
    .filter(Boolean);
};
