interface FavoritesItemProps {
    breed: string;
    onRemove: () => void;
}

function FavoritesItem({ breed, onRemove }: FavoritesItemProps) {
    return (
        <li className="flex items-center justify-between gap-2 rounded bg-white px-3 py-2 text-left shadow-sm">
            <span className="min-w-0 break-words text-sm font-medium">{breed}</span>
            <button
                type="button"
                className="shrink-0 rounded px-2 py-1 text-sm font-semibold text-gray-500 hover:bg-gray-100 hover:text-gray-900"
                aria-label={`Remove ${breed} from favorites`}
                onClick={onRemove}
            >
                x
            </button>
        </li>
    );
}

export default FavoritesItem;