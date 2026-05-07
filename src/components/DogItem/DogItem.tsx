interface DogItemProps {
    imageUrl: string;
    breed: string;
    classNames?: string;
    onClick?: () => void;
    shouldRenderFavoriteButton?: boolean;
    onFavoriteClick?: () => void;
}

function DogItem({ imageUrl, breed, classNames, onClick, shouldRenderFavoriteButton, onFavoriteClick }: DogItemProps) {
    return (
        <div
            className={`flex min-w-0 flex-col items-center ${classNames || ""}`}
            onClick={onClick}
        >
            <img
                src={imageUrl}
                alt={breed}
                className="min-h-0 w-full flex-1 rounded-lg object-cover"
            />
            <h2 className="mt-2 w-full break-words text-center text-sm font-semibold">
                {breed}
            </h2>
            {shouldRenderFavoriteButton && (
                <button
                    className="mt-2 rounded bg-blue-500 px-4 py-2 text-sm text-white hover:bg-blue-600"
                    onClick={onFavoriteClick}
                >
                    Add to Favorites
                </button>
            )}
        </div>
  );
}

export default DogItem;