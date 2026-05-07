interface DogItemProps {
    imageUrl: string;
    breed: string;
    classNames?: string;
}

function DogItem({ imageUrl, breed, classNames }: DogItemProps) {
    return (
        <div className={`flex flex-col items-center ${classNames || ''}`}>
            <img src={imageUrl} alt="Random Dog" className="h-full object-cover rounded-lg" />
            <h2 className="text-xl font-semibold mt-4 text-center">{breed}</h2>
        </div>
    )
}

export default DogItem;