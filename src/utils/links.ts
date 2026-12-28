export const isExternalLink = (url: string) => /^https?:\/\//.test(url);

/** Links to a file next to the content, such as `thesis.pdf`. */
export const isRelativeLink = (url: string) => !/^([a-z]+:|\/|#)/i.test(url);

export const isFile = (url: string) => /\.[a-z]+$/i.test(url);
