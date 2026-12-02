"use client";

import { useState, useEffect } from "react";
import * as client from "./client";

export default function WorkingWithRemoteObjectsAsynchronously() {
    const [assignment, setAssignment] = useState({
        title: "",
        description: "",
        due: "",
        completed: false,
        score: 0,
    });

    const fetchAssignment = async () => {
        setAssignment(await client.fetchAssignment());
    };

    const updateTitle = async () => {
        setAssignment(await client.updateTitle(assignment.title));
    };

    useEffect(() => {
        fetchAssignment();
    }, []);

    return (
        <div id="wd-working-with-remote-objects-asynchronously">
            <h3>Working with Objects Asynchronously</h3>

            <div className="my-2">
                <input
                    value={assignment.title}
                    onChange={(e) =>
                        setAssignment({ ...assignment, title: e.target.value })
                    }
                    className="border rounded p-2"
                />
            </div>

            <div className="my-2">
                <textarea
                    value={assignment.description}
                    onChange={(e) =>
                        setAssignment({ ...assignment, description: e.target.value })
                    }
                    className="border rounded p-2"
                />
            </div>

            <div className="my-2">
                <input
                    type="date"
                    value={assignment.due}
                    onChange={(e) =>
                        setAssignment({ ...assignment, due: e.target.value })
                    }
                    className="border rounded p-2"
                />
            </div>

            <div className="my-2">
                <label>
                    <input
                        type="checkbox"
                        checked={assignment.completed}
                        onChange={(e) =>
                            setAssignment({
                                ...assignment,
                                completed: e.target.checked,
                            })
                        }
                    />
                    {" "}Completed
                </label>
            </div>

            <button
                type="button"
                onClick={updateTitle}
                className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white"
            >
                Update Title
            </button>

            <pre>{JSON.stringify(assignment, null, 2)}</pre>
        </div>
    );
}