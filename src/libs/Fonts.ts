import { Outfit } from 'next/font/google';

/** Publishes the variable Outfit face used throughout First Light. */
const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  weight: 'variable',
  display: 'swap',
});

export const fontVariables = outfit.variable;
