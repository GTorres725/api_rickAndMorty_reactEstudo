import axios from "axios"
import { useState } from "react";
import { create } from "zustand"


type Character = {
    id: number;
    name: string;
    image: string;
    status: string;
    species: string;
    gender: string;
    origin: string;
}

type DataCharacters = {
    charactersList: Character[];
    takeCharacter: (name: string, status: string, gender: string) => Promise<void>;
    takeFullListCharacter: () => Promise<void>
}


//

export const useDataCharacters = create<DataCharacters>((set) => ({
    charactersList: [],

    takeCharacter: async (name: string, status: string, gender: string) => {
        try {
            const res = await axios.get(`https://rickandmortyapi.com/api/character/?name=${name}&status=${status}&gender=${gender}`);
            set({ charactersList: res.data.results })
        }
        catch (err) {
            set({ charactersList: [] });
        }
    },

    takeFullListCharacter: async () => {
        try {
            const res = await axios.get(`https://rickandmortyapi.com/api/character`)
            set({ charactersList:res.data.results })
        }
        catch (err) {
            set({ charactersList: [] });
        }
    }
}))