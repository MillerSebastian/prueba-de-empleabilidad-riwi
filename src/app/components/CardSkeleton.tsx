import React from "react";

export const CardSkeleton = () => {
    return (
        <div className="w-[300px] rounded-xl shadow-lg bg-white overflow-hidden animate-pulse">
            <div className="w-full h-40 bg-gray-200"></div>
            <div className="p-4">
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4 mb-3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-3"></div>
                <div className="h-12 bg-gray-200 rounded w-full"></div>
            </div>
        </div>
    );
};
