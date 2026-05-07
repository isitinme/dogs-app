import { use } from "react";
import type { DogImageResponse } from "../types";

interface DogDataProps {
    dogsPromise: Promise<DogImageResponse>;
    Component: React.ComponentType<{ imageUrl: string; breed: string }>;
    componentProps?: Record<string, any>;
}

function DogErrorBoundary({ errorMessage }: { errorMessage: string }) {
    return <div className="DogErrorBoundary text-red-500">Error: {errorMessage}</div>;
}

function DogData({ dogsPromise, Component, componentProps }: DogDataProps) {
    const data = use(dogsPromise);

    if (data.status !== 'success') {
        const [message] = data.message;
        return <DogErrorBoundary errorMessage={message} />;
    }

    const dogs = data.message.map((message: string) => {
        const url = new URL(message);
        const breed = url.pathname.match(/^\/\w+\/(\w+)\/*/) ?.[1] || 'Unknown Breed';
        return { imageUrl: message, breed };
    });

    return (
        <>
            {dogs.map((dog, index) => (
                <Component key={index} imageUrl={dog.imageUrl} breed={dog.breed} {...componentProps} />
            ))}
        </>
    );
}

export default DogData;