"use client";

import { useEffect, useState } from "react";
import DOMPurify from "dompurify";

export default function RichText({
    value,
}: {
    value: string;
}) {
    const [safeHtml, setSafeHtml] = useState("");

    useEffect(() => {
        setSafeHtml(
            DOMPurify.sanitize(value || "")
        );
    }, [value]);

    return (
        <div
            className="break-words
                [&_ul]:list-disc [&_ul]:pl-6
                [&_ol]:list-decimal [&_ol]:pl-6"
            dangerouslySetInnerHTML={{
                __html: safeHtml,
            }}
        />
    );
}