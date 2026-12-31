import React from "react";
import { cn } from "../../lib/utils";
import FlipCard, { FlipCardBack, FlipCardFront } from "./flip-card";

function FlippingCardsRoot({ className, ...props }) {
  return (
    <div
      className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}
      {...props}
    />
  );
}

function FlippingCardsItem({ className, ...props }) {
  return (
    <FlipCard
      className={cn("h-56 w-full rounded-2xl", className)}
      rotate="y"
      {...props}
    />
  );
}

const FlippingCardsItemWithFaces = Object.assign(FlippingCardsItem, {
  Front: FlipCardFront,
  Back: FlipCardBack,
});

const FlippingCards = Object.assign(FlippingCardsRoot, {
  Item: FlippingCardsItemWithFaces,
});

export default FlippingCards;
export { FlippingCards, FlippingCardsItemWithFaces as FlippingCardsItem };
