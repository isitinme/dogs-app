import type { Dog, DogImageResponse } from '../types';

export const convertToDogs = (data: DogImageResponse | null): Dog[] => {
    if (!data) return [];
    return data.message.map((message: string) => {
        const url = new URL(message);
        const breed = url.pathname.match(/^\/\w+\/(\w+)\/*/) ?.[1] || 'Unknown Breed';
        return { imageUrl: message, breed };
    });
}