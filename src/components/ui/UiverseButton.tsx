import React from "react";

interface UiverseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  size?: "sm" | "md" | "lg";
}

export default function UiverseButton({ text, size = "md", className = "", ...props }: UiverseButtonProps) {
  // Split letters for high-fidelity interactive text animations
  const letters = text.split("");

  const sizeClass = 
    size === "sm" ? "scale-[0.55] -my-4 -mx-10" :
    size === "md" ? "scale-[0.75] -my-2 -mx-4" :
    "scale-100";

  return (
    <div className={`inline-block origin-center select-none ${sizeClass}`}>
      <button className={`uiverse-button ${className}`} {...props}>
        <div className="bg"></div>
        <div className="wrap">
          <div className="outline"></div>
          <div className="content">
            <div className="char state-1">
              {letters.map((char, i) => {
                if (char === " ") {
                  return (
                    <span key={i} style={{ "--i": i } as any} className="w-[8px]">
                      &nbsp;
                    </span>
                  );
                }
                return (
                  <span key={i} data-label={char} style={{ "--i": i } as any}>
                    {char}
                  </span>
                );
              })}
            </div>
            
            <div className="icon">
              <div></div>
            </div>
          </div>
        </div>
      </button>
    </div>
  );
}
