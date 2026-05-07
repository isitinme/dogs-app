import { Suspense, useEffect, useState } from "react";
import DogItem from "../DogItem/DogItem";
import DogData from "../DogData/DogData";
import { fetchRandomDogs } from "../../api/dogsApi";

function Main() {
    const [dogItemsPromise, setDogItemsPromise] = useState<Promise<any> | null>(null);
    
    useEffect(() => {
        const dogItemsPromise = fetchRandomDogs({ amount: 10 });
        setDogItemsPromise(dogItemsPromise);
    }, []); 

    if (!dogItemsPromise) {
        return <main className="Main grid grid-cols-5 grid-rows-2 gap-4 p-4">Loading...</main>;
    }

    return (
        <main className="Main grid grid-cols-5 grid-rows-2 gap-4 p-4">
            <Suspense fallback="Loading...">
                <DogData
                    dogsPromise={dogItemsPromise}
                    Component={DogItem}
                    componentProps={{ classNames: "transition-transform duration-300 hover:scale-105 aspect-3/2 cursor-pointer" }}
                />
            </Suspense>
        </main>
    );
}  

export default Main;