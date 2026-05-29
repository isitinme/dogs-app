import { Suspense, useState } from "react";
import Main from '../Main/Main';
import Thumbs from '../Thumbs/Thumbs';
import Favorites from '../Favorites/Favorites';
import { useDogs } from "./hooks";
import type { Dog } from "../../types";

interface AppProps {
    mainDogAmount: number;
    thumbsDogAmount: number;
    favoritesSize: number;
}

function App({ mainDogAmount, thumbsDogAmount, favoritesSize }: AppProps) {
    const [selectedMainDog, setSelectedMainDog] = useState<Dog | null>(null);
    const [favorites, setFavorites] = useState<Dog[]>([]);

    const allDogs = useDogs({ amount: mainDogAmount + thumbsDogAmount });
    const [initialMainDog = null, ...dogThumbs] = allDogs;
    const mainDog = selectedMainDog ?? initialMainDog;

    const handleFavoriteClick = (dog: Dog) => {
        setFavorites((currentFavorites) => {
            const updatedFavoritesSet = new Set([dog, ...currentFavorites]);
            if (updatedFavoritesSet.size > favoritesSize) {
                const favoritesArray = Array.from(updatedFavoritesSet);
                favoritesArray.pop();
                return favoritesArray;
            }
            return Array.from(updatedFavoritesSet);
        });
    }

    return (
        <div className="App flex w-full flex-col">
            <Suspense fallback={<div>Loading...</div>}>
                <div className="mx-auto w-3/5">
                    <Main
                        mainDog={mainDog}
                        onFavoriteClick={handleFavoriteClick}
                    />
                </div>
                <div className="grid w-full grid-cols-12 gap-4">
                    <div className="col-span-6 col-start-4">
                        <Thumbs onSelectDog={setSelectedMainDog} items={dogThumbs} />
                    </div>
                    <div className="col-span-2 col-start-11">
                        <Favorites
                            items={favorites}
                            onRemove={(indexToRemove) => {
                                setFavorites((currentFavorites) =>
                                    currentFavorites.filter((_, index) => index !== indexToRemove),
                                );
                            }}
                        />
                    </div>
                </div>
            </Suspense>
        </div>
    )
}

export default App;
