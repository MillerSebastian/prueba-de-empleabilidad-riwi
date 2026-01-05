export interface FiltersProps {
    search: string;
    setSearch: (value: string) => void;
    statusFilter: string;
    setStatusFilter: (value: string) => void;
    totalCharacters: number;
}

export const Filters = ({
    search,
    setSearch,
    statusFilter,
    setStatusFilter,
    totalCharacters,
}: FiltersProps) => {
    return (
        <div className="mb-6 p-4 rounded-lg bg-gray-50 border border-gray-100">
            <div className="flex flex-wrap gap-4 items-center">
                <div className="w-full md:w-1/2">
                    <input
                        type="text"
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                        placeholder="Buscar personaje..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="w-full md:w-1/3">
                    <select
                        className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                    >
                        <option value="all">Todos</option>
                        <option value="Alive">Alive</option>
                        <option value="Dead">Dead</option>
                        <option value="unknown">Unknown</option>
                    </select>
                </div>

                <div className="w-full md:w-auto flex-grow flex justify-end">
                    <span className="text-sm font-medium text-gray-500">
                        Total visibles: <span className="text-gray-800">{totalCharacters}</span>
                    </span>
                </div>
            </div>
        </div>
    );
};