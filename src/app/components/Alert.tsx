import React from "react";

interface AlertProps {
    message: string;
    type?: "error" | "info" | "warning";
}

export const Alert = ({ message, type = "error" }: AlertProps) => {
    const styles = {
        error: "bg-red-50 text-red-700 border-red-200",
        info: "bg-blue-50 text-blue-700 border-blue-200",
        warning: "bg-yellow-50 text-yellow-700 border-yellow-200",
    };

    return (
        <div className={`p-4 mb-4 text-sm rounded-lg border ${styles[type]} flex items-center justify-center`}>
            <span className="font-medium">{message}</span>
        </div>
    );
};
