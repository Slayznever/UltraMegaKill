import { Fragment } from 'react';

/**
 * Rend le signe de multiplication « × » dans la police de texte (Barlow), lisible même
 * dans un titre en Anton où le glyphe retombe sur une police étroite et se lit mal.
 */
export function Times({ text }: { text: string }) {
  if (!text.includes('×')) return <>{text}</>;
  const parts = text.split('×');
  return (
    <>
      {parts.map((part, index) => (
        <Fragment key={index}>
          {index > 0 ? <span className="times">×</span> : null}
          {part}
        </Fragment>
      ))}
    </>
  );
}
