/**
 * How wide a picture is on a phone, for `sizes`. Screens with three pixels per
 * point get two of them, which looks the same and saves a third to a half of
 * the download. The originals stay as they are.
 */
export const onPhones = (width: number) =>
  `(resolution >= 2.5dppx) ${Math.round((width * 2) / 3)}vw, ${width}vw`;
