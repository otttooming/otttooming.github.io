import 'react';

/** What browsers and React support, but the types of React do not know. */
declare module 'react' {
  interface ButtonHTMLAttributes<T> {
    command?: 'show-modal' | 'close';
    commandfor?: string;
  }

  interface DialogHTMLAttributes<T> {
    closedby?: 'any' | 'closerequest' | 'none';
  }

  /** The custom properties that components hand over to their styles. */
  interface CSSProperties {
    '--card-background'?: string;
    '--color'?: string | undefined;
    '--columns'?: number;
  }
}
