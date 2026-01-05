'use client';

interface DataCardProps {
    stats: {
        total: number;
        alive: number;
        dead: number;
        unknown: number;
    };
}

export const DataCard = ({ stats }: DataCardProps) => {
    return (
        <div className="flex flex-wrap gap-4 justify-center mb-6">
            <div className="w-full sm:w-1/2 md:w-1/4 lg:w-1/5 min-w-[150px]">
                <div className="bg-white rounded-lg shadow-sm p-4 text-center border border-gray-100 h-full">
                    <h6 className="text-gray-500 font-medium mb-1 uppercase text-xs tracking-wider">Total</h6>
                    <p className="font-bold text-2xl text-gray-800">{stats.total}</p>
                </div>
            </div>
            <div className="w-full sm:w-1/2 md:w-1/4 lg:w-1/5 min-w-[150px]">
                <div className="bg-white rounded-lg shadow-sm p-4 text-center border border-gray-100 h-full">
                    <h6 className="text-gray-500 font-medium mb-1 uppercase text-xs tracking-wider">Alive</h6>
                    <p className="font-bold text-2xl text-green-500">{stats.alive}</p>
                </div>
            </div>
            <div className="w-full sm:w-1/2 md:w-1/4 lg:w-1/5 min-w-[150px]">
                <div className="bg-white rounded-lg shadow-sm p-4 text-center border border-gray-100 h-full">
                    <h6 className="text-gray-500 font-medium mb-1 uppercase text-xs tracking-wider">Dead</h6>
                    <p className="font-bold text-2xl text-red-500">{stats.dead}</p>
                </div>
            </div>
            <div className="w-full sm:w-1/2 md:w-1/4 lg:w-1/5 min-w-[150px]">
                <div className="bg-white rounded-lg shadow-sm p-4 text-center border border-gray-100 h-full">
                    <h6 className="text-gray-500 font-medium mb-1 uppercase text-xs tracking-wider">Unknown</h6>
                    <p className="font-bold text-2xl text-yellow-500">{stats.unknown}</p>
                </div>
            </div>
        </div>
    );
};