import React from "react";
import { CardWrapper } from "../ui";
import { useSelector } from "react-redux";
import type { RootState } from "../../app/store";

const ProductCardShimmer: React.FC = () => {
  const { cardLayout } = useSelector((state: RootState) => state.app);

  if (cardLayout) {
    return (
      <CardWrapper className="p-4 flex flex-col h-62 animate-pulse">
        <div className="grid grid-cols-3 gap-4 h-full">
          <div className="flex items-center justify-center">
            <div className="w-32 h-32 bg-silver rounded-md" />
          </div>

          <div className="flex flex-col justify-center gap-2">
            <div className="w-20 h-4 bg-silver rounded mb-2" />
            <div className="w-90 h-5 bg-silver rounded mb-1" />
            <div className="w-24 h-4 bg-silver rounded" />
          </div>

          <div className="flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-4 bg-silver rounded w-full" />
              <div className="h-4 bg-silver rounded w-full" />
              <div className="h-4 bg-silver rounded w-full" />
              <div className="h-4 bg-silver rounded w-full" />
              <div className="h-4 bg-silver rounded w-3/4" />
            </div>
            <div className="mt-4 h-10 bg-silver rounded-md w-full" />
          </div>
        </div>
      </CardWrapper>
    );
  }

  return (
    <CardWrapper className="p-4 flex flex-col h-full animate-pulse">
      <div className="w-32 h-32 bg-silver rounded-md mx-auto mb-4" />

      <div className="h-4 bg-silver rounded w-1/4 mb-4" />

      <div className="h-5 bg-silver rounded w-3/4 mb-2" />

      <div className="h-4 bg-silver rounded w-full mb-1" />
      <div className="h-4 bg-silver rounded w-5/6 mb-2" />

      <div className="mt-auto flex flex-col gap-2 mb-4">
        <div className="h-5 bg-silver rounded w-1/3" />
        <div className="h-4 bg-silver rounded w-1/2" />
      </div>

      <div className="h-10 bg-silver rounded-md w-full" />
    </CardWrapper>
  );
};

export default ProductCardShimmer;
