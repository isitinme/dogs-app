import DogItem from "../DogItem/DogItem";
import type { Dog } from "../../types";

interface ThumbsProps {
    onSelectDog: (dog: Dog) => void;
    items: Dog[];
}

function Thumbs({ onSelectDog, items }: ThumbsProps) {
    return (
        <div className="Thumbs grid grid-cols-5 grid-rows-2 gap-4 p-4">
            {items.map((dog, index) => (
                <DogItem
                    key={index}
                    imageUrl={dog.imageUrl}
                    breed={dog.breed}
                    classNames="transition-transform duration-300 hover:scale-105 aspect-3/2 cursor-pointer"
                    onClick={() => onSelectDog(dog)}
                />
            ))}
        </div>
    );
}

export default Thumbs;
