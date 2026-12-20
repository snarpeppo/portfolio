import { StlDrawing, type StlDrawingKind } from "./StlDrawing";

interface StlPlaceholderProps {
  /**
   * Message shown under the drawing. Omitted for the neutral loading/empty
   * state; the error boundary passes a distinct failure message.
   */
  message?: string;
  /** Which technical drawing to show on the stage. */
  drawing?: StlDrawingKind;
}

/**
 * Stage placeholder for the STL viewer: technical drawing + optional status
 * label, absolutely filling the 4:3 job-viewer frame (no layout shift).
 */
export function StlPlaceholder({
  message,
  drawing = "dispenser",
}: StlPlaceholderProps) {
  return (
    <div className="job-placeholder">
      <StlDrawing kind={drawing} />
      {message ? <span className="placeholder-label">{message}</span> : null}
    </div>
  );
}
