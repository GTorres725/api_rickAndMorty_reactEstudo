"use client"

import { ListCharactersSection } from "./components/ListCharacters"
import { SearchCharactersSection } from "./components/SearchCharacters"

export default function Page() {


  return(
    <div className="flex flex-col bg-gradient-to-b from-cyan-700 via-gray-800 to-gray-800 min-h-screen">
      {/* Input and Buttons Section Search*/}
      <div>
        <SearchCharactersSection />
      </div>
      {/* Conteúdo */}
      <div className="flex-1">
        <ListCharactersSection/>
      </div>
    </div>
  )
}