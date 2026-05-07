import DogItem from "../DogItem/DogItem";
import type { Dog } from "../../types";

interface MainProps {
    mainDog: Dog | null;
    onFavoriteClick: (dog: Dog) => void;
}

function Main({ mainDog, onFavoriteClick }: MainProps) {
    if (!mainDog) {
        return <main className="Main p-4 bg-gray-100 text-center">Loading...</main>;
    }

    return (
        <main className="Main p-4 bg-gray-100 text-center flex items-center justify-center">
            <DogItem
                imageUrl={mainDog.imageUrl}
                breed={mainDog.breed}
                classNames="h-100"
                shouldRenderFavoriteButton={true}
                onFavoriteClick={() => onFavoriteClick(mainDog)}
            />
        </main>
    );
}

export default Main;
