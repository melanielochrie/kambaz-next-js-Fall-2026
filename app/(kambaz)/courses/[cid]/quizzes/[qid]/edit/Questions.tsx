"use client";

import { useEffect, useState } from "react";
import * as client from "../../client";
import QuestionEditor from "./QuestionEditor";

export default function Questions({
    qid,
}: {
    qid: string;
}) {
    const [questions, setQuestions] = useState<any[]>([]);
    const [editingId, setEditingId] = useState("");

    const fetchQuestions = async () => {
        const questions =
            await client.findQuestionsForQuiz(qid);

        setQuestions(questions);
    };

    useEffect(() => {
        fetchQuestions();
    }, [qid]);

    const addQuestion = async () => {
        const question = await client.createQuestion(
            qid,
            {
                title: `Question ${questions.length + 1}`,
                questionType: "Multiple Choice",
            }
        );

        await fetchQuestions();
        setEditingId(question._id);
    };

    const updateQuestion = async (question: any) => {
        await client.updateQuestion(
            question._id,
            question
        );

        setEditingId("");
        fetchQuestions();
    };

    const deleteQuestion = async (questionId: string) => {
        await client.deleteQuestion(questionId);
        setEditingId("");
        fetchQuestions();
    };

    const totalPoints = questions.reduce(
        (total, question) => total + question.points,
        0
    );

    return (
        <div id="wd-quiz-questions">

            <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">
                    Questions
                </h3>

                <span className="font-bold">
                    Total Points: {totalPoints}
                </span>
            </div>

            {questions.length === 0 && (
                <p className="mb-4">
                    No questions yet.
                </p>
            )}

            {questions.map((question) => (
                <div key={question._id}>

                    {editingId === question._id ? (
                        <QuestionEditor
                            question={question}
                            onSave={updateQuestion}
                            onCancel={() => setEditingId("")}
                        />
                    ) : (
                        <div className="border rounded mb-4">

                            <div className="bg-gray-100 p-3 flex justify-between">
                                <span className="font-bold">
                                    {question.title}
                                </span>

                                <div className="flex gap-3">
                                    <span>
                                        {question.points} pts
                                    </span>

                                    <button
                                        className="text-blue-600"
                                        onClick={() =>
                                            setEditingId(question._id)
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button
                                        className="text-red-600"
                                        onClick={() =>
                                            deleteQuestion(question._id)
                                        }
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>

                            <div className="p-4 space-y-3">
                                <p className="text-sm text-gray-500">
                                    {question.questionType}
                                </p>

                                <p className="whitespace-pre-wrap">
                                    {question.question}
                                </p>

                                {question.questionType === "Multiple Choice" &&
                                    question.choices.map(
                                        (choice: string, index: number) => (
                                            <p
                                                key={index}
                                                className={
                                                    index === question.correctAnswer
                                                        ? "text-green-600 font-bold"
                                                        : ""
                                                }
                                            >
                                                {index === question.correctAnswer
                                                    ? "✓ "
                                                    : "○ "}
                                                {choice}
                                            </p>
                                        )
                                    )}

                                {question.questionType === "True/False" && (
                                    <p className="text-green-600">
                                        Correct Answer:{" "}
                                        {question.correctBoolean
                                            ? "True"
                                            : "False"}
                                    </p>
                                )}

                                {question.questionType === "Fill in the Blank" &&
                                    question.correctAnswers.map(
                                        (answer: string, index: number) => (
                                            <p
                                                key={index}
                                                className="text-green-600"
                                            >
                                                ✓ {answer}
                                            </p>
                                        )
                                    )}
                            </div>
                        </div>
                    )}
                </div>
            ))}

            <button
                onClick={addQuestion}
                className="bg-gray-200 px-4 py-2 rounded"
            >
                + New Question
            </button>
        </div>
    );
}