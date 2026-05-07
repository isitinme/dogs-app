import type { DogImageResponse } from "../components/types";

const RANDOM_DOG_API_URL = 'https://dog.ceo/api/breeds/image/random';

export const fetchRandomDogs = async ({ amount }: { amount?: number }): Promise<DogImageResponse> => {
    const url = amount ? `${RANDOM_DOG_API_URL}/${amount}` : RANDOM_DOG_API_URL;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch random dogs');
        }
        return response.json();
    } catch (error) {
        console.error('Error fetching random dogs:', error);
        return { message: [error.message], status: 'error' };
    }
}