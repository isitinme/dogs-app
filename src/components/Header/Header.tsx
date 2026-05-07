import { Suspense, useEffect, useState }  from "react";
import DogData from "../DogData/DogData";
import DogItem from "../DogItem/DogItem";
import { fetchRandomDogs } from "../../api/dogsApi";

function Header() {
    const [dogItemPromise, setDogItemPromise] = useState<Promise<any> | null>(null);

    useEffect(() => {
        const dogItemPromise = fetchRandomDogs({ amount: 1 });
        setDogItemPromise(dogItemPromise);
    }, []);

    if (!dogItemPromise) {
        return <header className="Header p-4 bg-blue-500 text-white text-center">Loading...</header>;
    }

    return (
        <header className="Header p-4 bg-blue-500 text-white text-center">
            <Suspense fallback="Loading...">
                <DogData
                    dogsPromise={dogItemPromise}
                    Component={DogItem}
                    componentProps={{ classNames: "h-100" }}
                />
            </Suspense>
        </header>
    );
}

export default Header;