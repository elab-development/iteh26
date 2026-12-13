"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
// import { mockDecks, mockSubjects } from "@/mock/data"
import { FullDeckDto, FullSubjectDto } from "@/shared/types"
import Card from "./Card"
import Sidebar from "./Sidebar"

export default function DeckBrowser() {
    const [decks, setDecks] = useState<FullDeckDto[]>([]);
    const [allDecks, setAllDecks] = useState<FullDeckDto[]>([]);
    const [search, setSearch] = useState<string>("");
    const [subjectId, setSubjectId] = useState<string | null>(null);
    const [allSubjects, setAllSubjects] = useState<FullSubjectDto[]>([])

    useEffect(() => {
        const loadDecks = async () => {
            const res = await fetch("/api/decks")
            const data = await res.json()
            setAllDecks(data)
            setDecks(data)
        }

        const loadSubjects = async () => {
            const res = await fetch("/api/subjects")
            const data = await res.json()
            setAllSubjects(data)
        }
        loadDecks()
        loadSubjects()
    }, [])

    useEffect(() => {
        //console.log(search)
        console.log(subjectId)
        let data = allDecks;
        if (subjectId !== null) {
            data = data.filter((d) => d.subjectId === subjectId)
        }

        if (search.trim()) {
            data = data.filter((d) => d.name.toLowerCase().includes(search.toLowerCase()))
        }
        setDecks(data)
    }, [search, subjectId, allDecks])

    return (
        <div className="mx-auto max-w-7xl p-4">
            <div className="flex flex-col gap-8 md:flex-row">
                {/* <p>Obo je komponenta DeckBrowser</p> */}
                <Sidebar search={search} onSearch={setSearch} subjectId={subjectId} setSubjectId={setSubjectId} subjects={allSubjects} />

                <section className="flex-1">
                    {/* sve kartice */}
                    {decks.length === 0 ? <p>Nema takvih spilova</p> :
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            {/* Jedna kartica */}
                            {decks.map((deck, idx) => (
                                <Card deck={deck} key={deck.id} subjects={allSubjects} />
                            ))}
                        </div>
                    }
                </section>
            </div>
        </div>
    )
}