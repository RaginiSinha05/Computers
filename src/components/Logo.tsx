import { motion } from "motion/react";

export default function Logo({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <div className={`relative ${className} flex items-center justify-center`}>
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Arched Text Path for the semi-circle */}
        <path
          id="textCurve"
          d="M 10,55 A 40,40 0 0,1 90,55"
          fill="transparent"
        />
        
        {/* Black Semi-circle Text */}
        <text className="fill-black font-sans font-black text-[11px] uppercase tracking-[0.1em]">
          <textPath xlinkHref="#textCurve" startOffset="50%" textAnchor="middle">
            SOS COMPUTERS
          </textPath>
        </text>

        {/* Central Man Silhouette */}
        <g transform="translate(50, 65) scale(0.7)">
          {/* Head */}
          <circle cx="0" cy="-25" r="12" className="fill-black" />
          {/* Shoulders/Suit */}
          <path
            d="M -20,10 C -20,-5 20,-5 20,10 L 22,25 L -22,25 Z"
            className="fill-black"
          />
          {/* Collar/Tie Detail in White for contrast within the black man silhouette */}
          <path d="M 0,-5 L 6,2 L 0,12 L -6,2 Z" className="fill-white" />
          <path d="M 0,2 L 3,8 L 0,18 L -3,8 Z" className="fill-white" />
        </g>

        {/* Optional: Subtle decorative ring around the man */}
        <circle cx="50" cy="55" r="35" className="stroke-black/5 fill-transparent stroke-[0.5]" />
      </svg>
    </div>
  );
}
