const WHITESPACE = /\s/g;

export const getURISafeString = (value: unknown) =>
  typeof value === 'string'
    ? encodeURIComponent(value.replace(WHITESPACE, '-').toLowerCase())
    : undefined;
