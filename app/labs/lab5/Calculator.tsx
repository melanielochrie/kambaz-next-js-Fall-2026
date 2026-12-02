"use client";

import { useState } from "react";

export default function CalculatorNextWebApiClient() {
    const [a, setA] = useState("");
    const [b, setB] = useState("");
    const [operation, setOperation] = useState("add");
    const [result, setResult] = useState("");
    const [error, setError] = useState("");

    const calculate = async (op: string) => {
        setError("");
        setResult("");

        const response = await fetch(
            `/api/lab5/calculator?a=${a}&b=${b}&operation=${op}`
        );

        const data = await response.json();

        if (!response.ok) {
            setError(data.error);
            return;
        }

        const symbols: Record<string, string> = {
            add: "+",
            subtract: "-",
            multiply: "×",
            divide: "÷",
        };

        setResult(
            `${data.a} ${symbols[op]} ${data.b} = ${data.result}`
        );
    };

    return (
        <div id="wd-next-calculator">
            <h3>Calculator (Next.js Web API)</h3>

            <div className="my-2">
                <label>A: </label>
                <input
                    type="number"
                    placeholder="A"
                    value={a}
                    onChange={(e) => setA(e.target.value)}
                    className="border rounded p-2"
                />
            </div>

            <div className="my-2">
                <label>B: </label>
                <input
                    type="number"
                    placeholder="B"
                    value={b}
                    onChange={(e) => setB(e.target.value)}
                    className="border rounded p-2"
                />
            </div>

            <div className="my-2">
                <label>Operation: </label>
                <select
                    value={operation}
                    onChange={(e) => {
                        setOperation(e.target.value);
                        calculate(e.target.value);
                    }}
                    className="border rounded p-2"
                >
                    <option value="add">+</option>
                    <option value="subtract">-</option>
                    <option value="multiply">×</option>
                    <option value="divide">÷</option>
                </select>
            </div>

            <button
                type="button"
                onClick={() => calculate(operation)}
                className="rounded bg-blue-600 px-3 py-1.5 text-white"
            >
                Calculate
            </button>

            <input
                readOnly
                value={result}
                className="border rounded p-2 ml-2"
            />

            {error && (
                <p className="rounded bg-red-100 px-3 py-2 text-red-800">
                    {error}
                </p>
            )}
        </div>
    );
}