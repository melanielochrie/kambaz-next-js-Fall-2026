"use client";

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import * as client from "../client";
import { useAssignmentsStore } from "../../../../store/assignmentsStore";

export default function AssignmentEditor({
    params,
}: {
    params: Promise<{ cid: string; aid: string }>;
}) {
    const { cid, aid } = use(params);
    const router = useRouter();

    const addAssignment = useAssignmentsStore(
        (state) => state.addAssignment
    );

    const updateAssignment = useAssignmentsStore(
        (state) => state.updateAssignment
    );

    const [assignment, setAssignment] = useState({
        _id: aid,
        course: cid,
        title: "",
        description: "",
        points: 100,
        due: "",
        available: "",
    });

    const [pending, setPending] = useState(true);

    useEffect(() => {
        const load = async () => {
            if (aid !== "new") {
                const assignments =
                    await client.findAssignmentsForCourse(cid);

                const existing = assignments.find(
                    (a: { _id: string }) => a._id === aid
                );

                if (existing) {
                    setAssignment(existing);
                } else {
                    router.push(`/courses/${cid}/assignments`);
                    return;
                }
            }

            setPending(false);
        };

        load();
    }, [cid, aid, router]);

    const saveAssignment = async () => {
        if (aid === "new") {
            const created =
                await client.createAssignmentForCourse(
                    cid,
                    assignment
                );

            addAssignment(created);
        } else {
            const updated =
                await client.updateAssignment(assignment);

            updateAssignment(updated);
        }

        router.push(`/courses/${cid}/assignments`);
    };

    if (pending) return null;

    return (
        <div id="wd-assignments-editor" className="max-w-3xl p-4">
            <h2 className="mb-6 text-2xl font-bold">
                Assignment Editor
            </h2>

            <div className="mb-4">
                <label
                    htmlFor="wd-name"
                    className="mb-2 block font-semibold"
                >
                    Assignment Name
                </label>

                <input
                    id="wd-name"
                    type="text"
                    value={assignment.title}
                    onChange={(e) =>
                        setAssignment({
                            ...assignment,
                            title: e.target.value,
                        })
                    }
                    className="w-full rounded border border-neutral-300 p-2"
                />

                <p
                    id="wd-assignment-id"
                    className="mt-2 text-sm text-neutral-600"
                >
                    Assignment id: {aid}
                </p>
            </div>

            <div className="mb-4">
                <label
                    htmlFor="wd-description"
                    className="mb-2 block font-semibold"
                >
                    Description
                </label>

                <textarea
                    id="wd-description"
                    rows={5}
                    value={assignment.description}
                    onChange={(e) =>
                        setAssignment({
                            ...assignment,
                            description: e.target.value,
                        })
                    }
                    className="w-full rounded border border-neutral-300 p-2"
                />
            </div>

            <div className="mb-4">
                <label
                    htmlFor="wd-points"
                    className="mb-2 block font-semibold"
                >
                    Points
                </label>

                <input
                    id="wd-points"
                    type="number"
                    value={assignment.points}
                    onChange={(e) =>
                        setAssignment({
                            ...assignment,
                            points: Number(e.target.value),
                        })
                    }
                    className="w-full rounded border border-neutral-300 p-2"
                />
            </div>

            <div className="mb-6">
                <label
                    htmlFor="wd-due-date"
                    className="mb-2 block font-semibold"
                >
                    Due Date
                </label>

                <input
                    id="wd-due-date"
                    type="date"
                    value={assignment.due}
                    onChange={(e) =>
                        setAssignment({
                            ...assignment,
                            due: e.target.value,
                        })
                    }
                    className="w-full rounded border border-neutral-300 p-2"
                />
            </div>

            <div className="mb-6">
                <label
                    htmlFor="wd-available-from"
                    className="mb-2 block font-semibold"
                >
                    Available from
                </label>

                <input
                    id="wd-available-from"
                    type="date"
                    value={assignment.available}
                    onChange={(e) =>
                        setAssignment({
                            ...assignment,
                            available: e.target.value,
                        })
                    }
                    className="w-full rounded border border-neutral-300 p-2"
                />
            </div>

            <div className="mb-6">
                <label
                    htmlFor="wd-ai-editor-notes"
                    className="mb-2 block font-semibold"
                >
                    Sample notes
                </label>

                <textarea
                    id="wd-ai-editor-notes"
                    rows={3}
                    className="w-full rounded border border-neutral-300 p-2"
                />
            </div>

            <div className="flex justify-end gap-3 border-t pt-4">
                <Link
                    href={`/courses/${cid}/assignments`}
                    id="wd-cancel"
                    className="rounded border border-neutral-300 bg-white px-4 py-2 text-black no-underline"
                >
                    Cancel
                </Link>

                <button
                    type="button"
                    id="wd-save"
                    onClick={saveAssignment}
                    className="rounded bg-red-600 px-4 py-2 text-white"
                >
                    Save
                </button>
            </div>
        </div>
    );
}