import Image from "next/image"
import { FullDeckDto, FullSubjectDto } from "@/shared/types"

type Props = {
    deck: FullDeckDto;
    subjects: FullSubjectDto[];
}

export default function Card({ deck, subjects }: Props) {

    return (
        <div key={deck.id} className="rounded-lg border overflow-hidden">
            <Image src={"https://picsum.photos/400/300"} alt="Slika" width={400} height={300} className="w-full" />
            <div className="p-4">
                <h3>{deck.name}</h3>
                <p>{subjects.find((s) => s.id === deck.subjectId)?.name}</p>
            </div>
        </div>
    )
}