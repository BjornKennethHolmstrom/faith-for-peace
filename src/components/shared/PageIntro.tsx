import type { ReactNode } from 'react';
import PrintButton from './PrintButton';

type Props = { title: string; text: ReactNode; printable?: boolean };

export default function PageIntro({ title, text, printable }: Props) {
  return (
    <section className="mb-14 space-y-5">
      <h1>{title}</h1>
      <p className="text-xl text-muted">{text}</p>
      {printable && <PrintButton />}
    </section>
  );
}
