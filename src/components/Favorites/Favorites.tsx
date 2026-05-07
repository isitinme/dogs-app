import FavoritesList from "./FavoritesList";
import type { Dog } from "../../types";

interface FavoritesProps {
    items: Dog[];
    onRemove: (index: number) => void;
}

function Favorites({ items, onRemove }: FavoritesProps) {
    return (
        <aside className="Favorites h-full bg-gray-100 p-4 text-center">
            <h1 className="text-2xl font-bold">Favorites</h1>
            <FavoritesList items={items} onRemove={onRemove} />
        </aside>
    );
}

export default Favorites;