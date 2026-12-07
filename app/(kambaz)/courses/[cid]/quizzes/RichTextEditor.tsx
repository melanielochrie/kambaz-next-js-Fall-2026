"use client";

import { useEffect, useRef } from "react";
import DOMPurify from "dompurify";

export default function RichTextEditor({
    value,
    onChange,
}: {
    value: string;
    onChange: (value: string) => void;
}) {
    const editorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (
            editorRef.current &&
            editorRef.current.innerHTML !== value
        ) {
            editorRef.current.innerHTML =
                DOMPurify.sanitize(value || "");
        }
    }, [value]);

    const handleInput = () => {
        if (editorRef.current) {
            onChange(
                DOMPurify.sanitize(
                    editorRef.current.innerHTML
                )
            );
        }
    };

    const formatText = (command: string) => {
        editorRef.current?.focus();
        document.execCommand(command, false);
        handleInput();
    };

    return (
        <div className="border rounded">
            <div className="flex flex-wrap gap-2 border-b bg-gray-100 p-2">
                <button
                    type="button"
                    className="border rounded px-3 py-1 font-bold"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => formatText("bold")}
                >
                    B
                </button>

                <button
                    type="button"
                    className="border rounded px-3 py-1 italic"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => formatText("italic")}
                >
                    I
                </button>

                <button
                    type="button"
                    className="border rounded px-3 py-1 underline"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => formatText("underline")}
                >
                    U
                </button>

                <button
                    type="button"
                    className="border rounded px-3 py-1"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() =>
                        formatText("insertUnorderedList")
                    }
                >
                    • List
                </button>

                <button
                    type="button"
                    className="border rounded px-3 py-1"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() =>
                        formatText("insertOrderedList")
                    }
                >
                    1. List
                </button>
            </div>

            <div
                ref={editorRef}
                contentEditable
                suppressContentEditableWarning
                onInput={handleInput}
                className="min-h-40 p-3 outline-none
                    [&_ul]:list-disc [&_ul]:pl-6
                    [&_ol]:list-decimal [&_ol]:pl-6"
            />
        </div>
    );
}