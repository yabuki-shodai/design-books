export const CurvedText = () => {
  return (
    <div className="flex items-center justify-center rounded-2xl bg-slate-50 px-4 py-6">
      <svg
        viewBox="0 0 420 220"
        className="h-48 w-full max-w-md"
        role="img"
        aria-label="楕円に沿った文字"
      >
        <defs>
          <path
            id="ellipse-path"
            d="M 60 110
               A 150 70 0 0 1 360 110"
          />
        </defs>

        <ellipse
          cx="210"
          cy="110"
          rx="150"
          ry="70"
          fill="none"
          stroke="rgb(226 232 240)"
          strokeDasharray="6 8"
        />

        <text fill="rgb(15 23 42)" fontSize="22" fontWeight="600" letterSpacing="0.12em">
          <textPath href="#ellipse-path" startOffset="50%" textAnchor="middle">
            NEW ARRIVAL SPRING COLLECTION
          </textPath>
        </text>
      </svg>
    </div>
  );
};
