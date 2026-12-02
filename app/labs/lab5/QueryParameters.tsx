"use client";

import { useState } from "react";

export default function QueryParameters() {
    const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
    const [a, setA] = useState("34");
    const [b, setB] = useState("23");

    return (
        <div id="wd-query-parameters">
            <h4>Query Parameters</h4>

            <input
                type="number"
                value={a}
                onChange={(e) => setA(e.target.value)}
                className="border rounded p-2"
            />
            <input
                type="number"
                value={b}
                onChange={(e) => setB(e.target.value)}
                className="border rounded p-2"
            />

            <div className="flex flex-wrap gap-2 mt-2">
                <a
                    id="wd-query-parameter-add"
                    href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}
                    className="bg-blue-600 text-white rounded p-2"
                >
                    Add {a} + {b}
                </a>
                <a
                    id="wd-query-parameter-subtract"
                    href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}
                    className="bg-blue-600 text-white rounded p-2"
                >
                    Subtract {a} - {b}
                </a>
                <a
                    id="wd-query-parameter-multiply"
                    href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}
                    className="bg-blue-600 text-white rounded p-2"
                >
                    Multiply {a} × {b}
                </a>
                <a
                    id="wd-query-parameter-divide"
                    href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}
                    className="bg-blue-600 text-white rounded p-2"
                >
                    Divide {a} ÷ {b}
                </a>
            </div>
        </div>
    );
}