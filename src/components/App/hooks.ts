import { useEffect, useState } from "react";
import { fetchRandomDogs } from "../../api/dogsApi";
import type { Dog } from "../../types";
import { convertToDogs } from "../../utils";

export const useDogs = ({ amount }: { amount: number }) => {
    const [dogs, setDogs] = useState<Dog[]>([]);

    useEffect(() => {
        let isMounted = true;

        const fetchDogs = async () => {
            const dogsData = await fetchRandomDogs({ amount });
            const dogs = convertToDogs(dogsData);

            if (isMounted) {
                setDogs(dogs);
            }
        };

        fetchDogs();

        return () => {
            isMounted = false;
        };
    }, [amount]);

    return dogs;
}
