import React, { createContext, useContext } from "react";
import { cn } from "../../lib/utils";
import "./flip-card.css";

const FlipCardContext = createContext(null);

function useFlipCard() {
  const context = useContext(FlipCardContext);
  if (!context) {
    throw new Error("FlipCard.Front and FlipCard.Back must be used within FlipCard.");
  }
  return context;
}

function FlipCardRoot({
  rotate = "y",
  className,
  children,
  onClick,
  onKeyDown,
  ...props
}) {
  const handleKeyDown = (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onClick?.(event);
    }
    onKeyDown?.(event);
  };

  return (
    <FlipCardContext.Provider value={{ rotate }}>
      <div
        className={cn("animata-flip-card", className)}
        onClick={onClick}
        onKeyDown={handleKeyDown}
        role="button"
        data-rotate={rotate}
        tabIndex={0}
        {...props}
      >
        <div className="animata-flip-card-inner">{children}</div>
      </div>
    </FlipCardContext.Provider>
  );
}

function FlipCardFront({ className, ...props }) {
  useFlipCard();
  return <div className={cn("animata-flip-card-front", className)} {...props} />;
}

function FlipCardBack({ className, ...props }) {
  const { rotate } = useFlipCard();
  return (
    <div
      className={cn("animata-flip-card-back", `animata-flip-card-back-${rotate}`, className)}
      {...props}
    />
  );
}

const FlipCard = Object.assign(FlipCardRoot, {
  Front: FlipCardFront,
  Back: FlipCardBack,
});

export default FlipCard;
export { FlipCard, FlipCardBack, FlipCardFront, FlipCardRoot };
