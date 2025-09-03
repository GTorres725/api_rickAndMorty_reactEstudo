import { useDataCharacters } from '@/store/data_characters'


export function ListCharactersSection() {

    const { charactersList } = useDataCharacters()

    return (
        <div className="max-w-screen flex justify-center items-center mt-3 bg-transparent">
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 p-4'>
                {charactersList.map((i) => (
                    <div key={i.id} className='bg-black p-4 rounded-lg shadow-lg shadow-black'>
                        <img src={i.image} className='rounded-md' />
                        <h2 className='text-center font-bold text-xl font-sans text-shadow-white mt-2'>{i.name}</h2>
                        <div className='mt-2 text-sm text-gray-400 space-y-1'>
                            <p>{i.species}</p>
                            <p>{i.status}</p>
                            <p>{i.gender}</p>
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}