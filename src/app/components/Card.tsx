import React from "react";

interface CardProps {
  title: string;
  description?: string;
  imageUrl?: string;
  status?: string;
  species?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  title,
  description,
  imageUrl,
  status,
  species,
  onClick,
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "Alive":
        return "bg-green-500";
      case "Dead":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div
      onClick={onClick}
      className="w-[300px] rounded-xl shadow-lg bg-white overflow-hidden cursor-pointer transition-transform duration-200 ease-in-out hover:-translate-y-1 hover:shadow-xl"
    >
      {imageUrl && (
        <img src={imageUrl} alt={title} className="w-full h-40 object-cover" />
      )}
      <div className="p-4">
        <h3 className="m-0 mb-2 text-xl font-bold text-gray-800">{title}</h3>

        {status && (
          <div className="mb-2">
            <span
              className={`inline-block px-2 py-1 text-xs font-semibold text-white rounded-full ${getStatusColor(
                status
              )}`}
            >
              {status}
            </span>
          </div>
        )}

        {species && (
          <p className="text-sm text-gray-500 mb-2">Species: {species}</p>
        )}

        {description && (
          <p className="m-0 text-sm text-gray-600 leading-snug">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};
