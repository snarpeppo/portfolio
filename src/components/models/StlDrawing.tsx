export type StlDrawingKind = "dispenser" | "burago";

/**
 * Static technical drawings shown before the STL canvas loads, when WebGL is
 * unavailable, and without JS. Same 400×300 stage as the live viewer.
 */
export function StlDrawing({ kind }: { kind: StlDrawingKind }) {
  if (kind === "burago") {
    return (
      <svg
        className="stage-svg"
        viewBox="0 0 400 300"
        aria-hidden="true"
        focusable="false"
      >
        <line className="s-guide" x1="92" y1="38" x2="92" y2="242" />
        <line className="s-guide" x1="308" y1="38" x2="308" y2="242" />
        <line className="s-guide" x1="84" y1="38" x2="100" y2="38" />
        <line className="s-guide" x1="84" y1="242" x2="100" y2="242" />
        <line className="s-guide" x1="300" y1="38" x2="316" y2="38" />
        <line className="s-guide" x1="300" y1="242" x2="316" y2="242" />
        <rect className="s-face" x="122" y="38" width="156" height="204" />
        <rect className="s-cut" x="140.5" y="53" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="164.5" y="53" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="188.5" y="53" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="212.5" y="53" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="236.5" y="53" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="260.5" y="53" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="140.5" y="79" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="164.5" y="79" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="188.5" y="79" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="212.5" y="79" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="236.5" y="79" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="260.5" y="79" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="140.5" y="105" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="164.5" y="105" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="188.5" y="105" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="212.5" y="105" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="236.5" y="105" width="5" height="14" rx="2.5" />
        <rect className="s-cut" x="260.5" y="105" width="5" height="14" rx="2.5" />
        <polygon className="s-face" points="122,158 278,158 258,170 102,170" />
        <polygon className="s-face-alt" points="102,170 258,170 258,178 102,178" />
        <polygon className="s-face-alt" points="278,158 278,166 258,178 258,170" />
        <line className="s-line-accent" x1="102" y1="170" x2="258" y2="170" />
        <polyline className="s-line" points="150,178 150,194 165,178" />
        <polyline className="s-line" points="250,178 250,194 235,178" />
        <path
          className="s-face"
          d="M146 157 L148 148 Q149 143 157 142 L173 140 Q183 128 196 127 L212 127 Q224 128 233 139 L250 141 Q256 143 256 148 L256 157 Z"
        />
        <path
          className="s-cut"
          d="M182 142 Q188 133 197 132 L207 132 Q216 133 222 142 Z"
        />
        <circle className="s-face" cx="170" cy="158" r="8" />
        <circle className="s-cut" cx="170" cy="158" r="2.5" />
        <circle className="s-face" cx="232" cy="158" r="8" />
        <circle className="s-cut" cx="232" cy="158" r="2.5" />
      </svg>
    );
  }

  return (
    <svg
      className="stage-svg"
      viewBox="0 0 400 300"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse className="s-guide" cx="200" cy="246" rx="112" ry="21" />
      <polygon className="s-face-alt" points="149.8,77 200,106 200,248 149.8,219" />
      <polygon className="s-face" points="200,106 250.2,77 250.2,219 200,248" />
      <polygon className="s-face" points="200,48 250.2,77 200,106 149.8,77" />
      <polygon className="s-cut" points="241.2,108.2 209,126.8 209,137.8 241.2,119.2" />
      <polygon className="s-cut" points="241.2,140.2 209,158.8 209,169.8 241.2,151.2" />
      <polygon className="s-accent" points="241.2,178.2 209,196.8 209,224.8 241.2,206.2" />
      <polygon className="s-line" points="200,55 240,77 200,99 160,77" />
      <polygon className="s-face-alt" points="106,240 130,254 130,261 106,247" />
      <polygon className="s-face" points="130,254 154,240 154,247 130,261" />
      <polygon className="s-face" points="106,240 130,226 154,240 130,254" />
    </svg>
  );
}
