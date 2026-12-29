/**
 * Reads one field of a content file. A mistake throws an error that says what to
 * change, so that it stops the build and never reaches the site.
 */
export type Field<Value> = (value: unknown, name: string) => Value;

type Values<Fields> = {
  [Name in keyof Fields]: Fields[Name] extends Field<infer Value>
    ? Value
    : never;
};

const isMissing = (value: unknown) =>
  value === undefined || value === null || value === '';

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isKeyOf = <Key extends string>(
  object: Record<Key, unknown>,
  value: unknown,
): value is Key => typeof value === 'string' && Object.hasOwn(object, value);

const fail = (name: string, value: unknown, advice: string): never => {
  throw new Error(
    isMissing(value)
      ? `${name} is missing`
      : `${name} can't be ${JSON.stringify(value)}. ${advice}`,
  );
};

export const text: Field<string> = (value, name) =>
  typeof value === 'string' && value
    ? value
    : fail(name, value, 'It has to be text, so put quotes around it');

/** Text in a fixed form, such as a date. */
export const textLike =
  (pattern: RegExp, example: string): Field<string> =>
  (value, name) => {
    const result = text(value, name);

    return pattern.test(result)
      ? result
      : fail(name, value, `It has to look like ${example}`);
  };

export const number: Field<number> = (value, name) =>
  isMissing(value) || Number.isNaN(Number(value))
    ? fail(name, value, 'It has to be a number')
    : Number(value);

export const oneOf =
  <Option extends string>(...options: Option[]): Field<Option> =>
  (value, name) =>
    options.find((option) => option === value) ??
    fail(name, value, `Choose from: ${options.join(', ')}`);

/** One of the names in an object. New ones are added in `file`. */
export const keyOf =
  <Key extends string>(
    object: Record<Key, unknown>,
    file: string,
  ): Field<Key> =>
  (value, name) =>
    isKeyOf(object, value)
      ? value
      : fail(
          name,
          value,
          `Add it to ${file}, or choose from: ${Object.keys(object).join(', ')}`,
        );

export const listOf =
  <Value>(field: Field<Value>): Field<Value[]> =>
  (value, name) =>
    Array.isArray(value)
      ? value.map((item) => field(item, name))
      : fail(name, value, 'It has to be a list, with a dash before every item');

export const optional =
  <Value>(field: Field<Value>): Field<Value | undefined> =>
  (value, name) =>
    isMissing(value) ? undefined : field(value, name);

/** A group of fields. Leaves out any others. */
export const group =
  <Fields extends Record<string, Field<unknown>>>(
    fields: Fields,
  ): Field<Values<Fields>> =>
  (value, name) => {
    const values = isObject(value) ? value : {};
    // The name of the file ends with a colon, and groups are joined with a dot.
    const prefix = name.endsWith(':') ? `${name} ` : `${name}.`;

    // TypeScript does not know which values belong to which names here.
    return Object.fromEntries(
      Object.entries(fields).map(([key, field]) => [
        key,
        field(values[key], prefix + key),
      ]),
    ) as Values<Fields>;
  };
