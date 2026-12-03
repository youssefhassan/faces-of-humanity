/** Shown while a round's portraits are still arriving, so none appears before the rest. */
export function FaceLoader({ loaded, total }: { loaded: number; total: number }) {
  return (
    <div className="flex flex-col items-center gap-4" role="status" aria-live="polite">
      <h1 className="prompt">Loading the faces.</h1>
      <div className="countdown" style={{ width: 240 }}>
        <span
          style={{
            animation: "none",
            transform: `scaleX(${total ? loaded / total : 0})`,
            transition: "transform 200ms linear",
          }}
        />
      </div>
      <p className="small">
        {loaded} of {total}. Every face is loaded first so that none shows up before the others.
      </p>
    </div>
  );
}
