import { Fragment } from "react";

/** Renders `*text*` segments as the italic serif accent (`em.s`). */
export function Accent({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*(.+?)\*/).map((part, i) =>
        i % 2 ? (
          <em className="s" key={i}>
            {part}
          </em>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}
