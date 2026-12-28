/** Shortens a text to whole words. */
export const truncate = (text: string, maxLength: number) => {
  if (text.length <= maxLength) {
    return text;
  }

  const end = text.lastIndexOf(' ', maxLength);

  return `${text.slice(0, end).replace(/[\s.,:;–-]+$/, '')}…`;
};
