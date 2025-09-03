import { useState } from "react"
import { useDataCharacters } from "@/store/data_characters"

export function SearchCharactersSection() {
  const { takeCharacter, takeFullListCharacter } = useDataCharacters()

  const [inputSearch, setInputSearch] = useState<string>('')

  const [status, setStatus] = useState('')
  const [gender, setGender] = useState('')



  const handleSearchButton = () => {
    takeCharacter(inputSearch, status, gender);
    setInputSearch('');
    setStatus('')
    setGender('')
  }


  return (
    <div className="max-w-screen bg-transparent flex justify-center items-center gap-4 flex-col lg:pt-8 pb-4">
      <div className="flex items-center gap-2">
        <input type="text"
          placeholder="Digite o nome do boneco..."
          className="w-72 sm:w-xs md:w-xl lg:w-2xl border-white bg-black rounded-md pl-2 py-2 text-2xl"
          value={inputSearch}
          onChange={(e) => setInputSearch(e.target.value)}
          onKeyUp={(e) => { if (e.key == 'Enter') handleSearchButton() }} />
        <button className="bg-black cursor-pointer rounded-md hover:opacity-70 p-3" onClick={handleSearchButton}>Search</button>
      </div>

      <div className="flex items-center justify-center flex-col lg:flex-row gap-4">
          <select value={status}
          className="bg-black p-2 rounded-md cursor-pointer"
          onChange={(e) => {setStatus(e.target.value)}}>
            <option value="">Selecione o status do personagem</option>
            <option value="Alive">Vivo</option>
            <option value="Dead">Morto</option>
            <option value="unknown">Desconhecido</option>
          </select>
          {/*  */}
          <select value={gender}
          className="bg-black p-2 rounded-md cursor-pointer"
          onChange={(e) => {setGender(e.target.value)}}>
            <option value="">Selecione o genero do personagem</option>
            <option value="Male">Masculino</option>
            <option value="Female">Feminino</option>
            <option value="Genderless">Genderless</option>
            <option value="unknown">Desconhecido</option>
          </select>
      </div>
    </div>
  )
} 