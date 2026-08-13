interface WaveDividerProps {
  /** Color of the wave shape (matches the section it "reveals") */
  fill?: string;
  flip?: boolean;
  className?: string;
}

export default function WaveDivider({
  fill = "#FBF8F3",
  flip = false,
  className = "",
}: WaveDividerProps) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-[0] ${
        flip ? "rotate-180" : ""
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 120"
        xmlns="http://www.w3.org/2000/svg"
        className="block h-16 w-full sm:h-24"
        preserveAspectRatio="none"
      >
        <path
          d="M0,64 C240,120 480,0 720,32 C960,64 1200,120 1440,64 L1440,120 L0,120 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}
