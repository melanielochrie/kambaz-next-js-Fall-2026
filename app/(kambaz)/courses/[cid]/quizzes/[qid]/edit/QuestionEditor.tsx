"use client";

import { useState } from "react";

export default function QuestionEditor({
    question,
    onSave,
    onCancel,
}: any) {
    const [draft, setDraft] = useState({
        ...question,
    });

    const updateChoice = (
        index: number,
        value: string
    ) => {
        const choices = [...draft.choices];
        choices[index] = value;
        setDraft({ ...draft, choices });
    };

    const removeChoice = (index: number) => {
        const choices = draft.choices.filter(
            (_: string, i: number) => i !== index
        );

        let correctAnswer = draft.correctAnswer;

        if (index === correctAnswer) {
            correctAnswer = 0;
        } else if (index < correctAnswer) {
            correctAnswer--;
        }

        setDraft({
            ...draft,
            choices,
            correctAnswer,
        });
    };

    const updateBlankAnswer = (
        index: number,
        value: string
    ) => {
        const correctAnswers = [
            ...draft.correctAnswers,
        ];

        correctAnswers[index] = value;

        setDraft({
            ...draft,
            correctAnswers,
        });
    };

    return (
        <div className="border rounded p-4 mb-4 space-y-4">

            <div className="flex gap-3 flex-wrap">
                <input
                    className="border rounded p-2"
                    value={draft.title}
                    onChange={(e) =>
                        setDraft({
                            ...draft,
                            title: e.target.value,
                        })
                    }
                />

                <select
                    className="border rounded p-2"
                    value={draft.questionType}
                    onChange={(e) =>
                        setDraft({
                            ...draft,
                            questionType: e.target.value,
                        })
                    }
                >
                    <option>Multiple Choice</option>
                    <option>True/False</option>
                    <option>Fill in the Blank</option>
                </select>

                <input
                    type="number"
                    min="0"
                    className="border rounded p-2 w-20"
                    value={draft.points}
                    onChange={(e) =>
                        setDraft({
                            ...draft,
                            points: Number(e.target.value),
                        })
                    }
                />

                <span>pts</span>
            </div>

            <div>
                <label className="font-bold block mb-1">
                    Question
                </label>

                <textarea
                    className="border rounded p-2 w-full"
                    rows={4}
                    value={draft.question}
                    onChange={(e) =>
                        setDraft({
                            ...draft,
                            question: e.target.value,
                        })
                    }
                />
            </div>

            {draft.questionType === "Multiple Choice" && (
                <div className="space-y-3">

                    <h3 className="font-bold">
                        Answers
                    </h3>

                    <p className="text-sm text-gray-500">
                        Select the radio button next to
                        the correct answer.
                    </p>

                    {draft.choices.map(
                        (choice: string, index: number) => (
                            <div
                                key={index}
                                className="flex items-center gap-3"
                            >
                                <input
                                    type="radio"
                                    checked={
                                        draft.correctAnswer === index
                                    }
                                    onChange={() =>
                                        setDraft({
                                            ...draft,
                                            correctAnswer: index,
                                        })
                                    }
                                />

                                <textarea
                                    className="border rounded p-2 flex-1"
                                    value={choice}
                                    onChange={(e) =>
                                        updateChoice(
                                            index,
                                            e.target.value
                                        )
                                    }
                                />

                                <button
                                    className="text-red-600"
                                    disabled={
                                        draft.choices.length <= 2
                                    }
                                    onClick={() =>
                                        removeChoice(index)
                                    }
                                >
                                    Remove
                                </button>
                            </div>
                        )
                    )}

                    <button
                        className="text-red-600"
                        onClick={() =>
                            setDraft({
                                ...draft,
                                choices: [
                                    ...draft.choices,
                                    "",
                                ],
                            })
                        }
                    >
                        + Add Another Answer
                    </button>
                </div>
            )}

            {draft.questionType === "True/False" && (
                <div className="space-y-3">
                    <h3 className="font-bold">
                        Correct Answer
                    </h3>

                    <label className="flex gap-2">
                        <input
                            type="radio"
                            checked={draft.correctBoolean === true}
                            onChange={() =>
                                setDraft({
                                    ...draft,
                                    correctBoolean: true,
                                })
                            }
                        />
                        True
                    </label>

                    <label className="flex gap-2">
                        <input
                            type="radio"
                            checked={draft.correctBoolean === false}
                            onChange={() =>
                                setDraft({
                                    ...draft,
                                    correctBoolean: false,
                                })
                            }
                        />
                        False
                    </label>
                </div>
            )}

            {draft.questionType === "Fill in the Blank" && (
                <div className="space-y-3">
                    <h3 className="font-bold">
                        Acceptable Answers
                    </h3>

                    {draft.correctAnswers.map(
                        (answer: string, index: number) => (
                            <div
                                key={index}
                                className="flex gap-3"
                            >
                                <input
                                    className="border rounded p-2 flex-1"
                                    value={answer}
                                    onChange={(e) =>
                                        updateBlankAnswer(
                                            index,
                                            e.target.value
                                        )
                                    }
                                />

                                <button
                                    className="text-red-600"
                                    disabled={
                                        draft.correctAnswers.length <= 1
                                    }
                                    onClick={() =>
                                        setDraft({
                                            ...draft,
                                            correctAnswers:
                                                draft.correctAnswers.filter(
                                                    (_: string, i: number) =>
                                                        i !== index
                                                ),
                                        })
                                    }
                                >
                                    Remove
                                </button>
                            </div>
                        )
                    )}

                    <button
                        className="text-red-600"
                        onClick={() =>
                            setDraft({
                                ...draft,
                                correctAnswers: [
                                    ...draft.correctAnswers,
                                    "",
                                ],
                            })
                        }
                    >
                        + Add Another Answer
                    </button>
                </div>
            )}

            <div className="flex justify-end gap-2">
                <button
                    onClick={onCancel}
                    className="bg-gray-200 rounded px-4 py-2"
                >
                    Cancel
                </button>

                <button
                    onClick={() => onSave(draft)}
                    className="bg-red-600 text-white rounded px-4 py-2"
                >
                    Update Question
                </button>
            </div>
        </div>
    );
}