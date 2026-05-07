import FavoritesItem from './FavoriteItem';
import type { Dog } from '../../types';

interface FavoritesListProps {
    items: Dog[];
    onRemove: (index: number) => void;
}

function FavoritesList({ items, onRemove }: FavoritesListProps) {
    if (items.length === 0) {
        return <p className="mt-4 text-gray-600">Your favorite dogs will appear here.</p>;
    }

    return (
        <ul className="mt-4 flex flex-col gap-2">
            {items.map((dog, index) => (
                <FavoritesItem
                    key={`${dog.imageUrl}-${index}`}
                    breed={dog.breed}
                    onRemove={() => onRemove(index)}
                />
            ))}
        </ul>
    );
}

export default FavoritesList;