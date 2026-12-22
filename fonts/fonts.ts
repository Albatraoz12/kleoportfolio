import { Gloock, Inter, Space_Mono, Work_Sans } from 'next/font/google';

export const gloock = Gloock({
  subsets: ['latin'],
  weight: '400',
});

export const inter = Inter({
  subsets: ['latin'],
});

export const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['700', '400'],
});

export const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
});
