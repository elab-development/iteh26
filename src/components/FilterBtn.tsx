import React from "react";

export default function FilterBtn({
    children,
    sid,
    setSubjectId
}: {
    children: React.ReactNode;
    sid: string | null;
    setSubjectId: (value: string | null) => void
}) {
    return (
        <button className="rounded border p-3 transition" onClick={() => setSubjectId(sid)}>
            {children}
        </button>
    )
}