"use client";

import { useState } from "react";

export default function QuizTaking({
    quiz,
    questions,
    onSubmit,
}: any) {

    const [answers, setAnswers] = useState<any>({});
    const [currentIndex, setCurrentIndex] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const updateAnswer = (
        questionId: string,
        answer: any
    ) => {
        setAnswers({
            ...answers,
            [questionId]: answer,
        });
    };

    const submitQuiz = async () => {
        await onSubmit(answers);
        setSubmitted(true);
    };

    const visibleQuestions = quiz.oneQuestionAtATime
        ? questions.slice(currentIndex, currentIndex + 1)
        : questions;

    if (questions.length === 0) {
        return <p>This quiz has no questions yet.</p>;
    }

    return (
        <div id="wd-quiz-taking">

            <h2 className="text-2xl font-bold mb-4">
                {quiz.title}
            </h2>

            <p className="whitespace-pre-wrap mb-4">
                {quiz.description}
            </p>

            <div className="flex gap-4 mb-4 text-gray-600">
                <span>Points: {quiz.points}</span>
                <span>Questions: {questions.length}</span>
                <span>Time Limit: {quiz.timeLimit} minutes</span>
            </div>

            <hr className="mb-4" />

            {visibleQuestions.map((question: any) => (
                <div
                    key={question._id}
                    className="border rounded mb-4"
                >
                    <div className="bg-gray-100 p-3 flex justify-between">
                        <strong>{question.title}</strong>
                        <span>{question.points} pts</span>
                    </div>

                    <div className="p-4 space-y-3">

                        <p className="whitespace-pre-wrap">
                            {question.question}
                        </p>

                        {question.questionType === "Multiple Choice" &&
                            question.choices.map(
                                (choice: string, index: number) => (
                                    <label
                                        key={index}
                                        className="flex items-center gap-3"
                                    >
                                        <input
                                            type="radio"
                                            name={question._id}
                                            checked={
                                                answers[question._id] === index
                                            }
                                            disabled={submitted}
                                            onChange={() =>
                                                updateAnswer(
                                                    question._id,
                                                    index
                                                )
                                            }
                                        />

                                        <span className="whitespace-pre-wrap">
                                            {choice}
                                        </span>
                                    </label>
                                )
                            )}

                        {question.questionType === "True/False" && (
                            <div className="space-y-2">

                                <label className="flex gap-2">
                                    <input
                                        type="radio"
                                        name={question._id}
                                        checked={
                                            answers[question._id] === true
                                        }
                                        disabled={submitted}
                                        onChange={() =>
                                            updateAnswer(question._id, true)
                                        }
                                    />
                                    True
                                </label>

                                <label className="flex gap-2">
                                    <input
                                        type="radio"
                                        name={question._id}
                                        checked={
                                            answers[question._id] === false
                                        }
                                        disabled={submitted}
                                        onChange={() =>
                                            updateAnswer(question._id, false)
                                        }
                                    />
                                    False
                                </label>

                            </div>
                        )}

                        {question.questionType === "Fill in the Blank" && (
                            <input
                                className="border rounded p-2 w-full"
                                placeholder="Enter your answer"
                                value={answers[question._id] || ""}
                                disabled={submitted}
                                onChange={(e) =>
                                    updateAnswer(
                                        question._id,
                                        e.target.value
                                    )
                                }
                            />
                        )}
                    </div>
                </div>
            ))}

            {quiz.oneQuestionAtATime && (
                <div className="flex justify-between items-center mb-4">

                    <button
                        className="bg-gray-200 px-4 py-2 rounded"
                        disabled={
                            currentIndex === 0 ||
                            quiz.lockQuestionsAfterAnswering
                        }
                        onClick={() =>
                            setCurrentIndex(currentIndex - 1)
                        }
                    >
                        Previous
                    </button>

                    <span>
                        Question {currentIndex + 1} of {questions.length}
                    </span>

                    <button
                        className="bg-gray-200 px-4 py-2 rounded"
                        disabled={
                            currentIndex === questions.length - 1
                        }
                        onClick={() =>
                            setCurrentIndex(currentIndex + 1)
                        }
                    >
                        Next
                    </button>
                </div>
            )}

            <hr className="my-4" />

            <div className="flex justify-between items-center">
                <span>
                    Answered: {Object.keys(answers).length} of{" "}
                    {questions.length}
                </span>

                <button
                    className="bg-red-600 text-white rounded px-4 py-2"
                    disabled={submitted}
                    onClick={submitQuiz}
                >
                    {submitted ? "Submitted" : "Submit Quiz"}
                </button>
            </div>
        </div>
    );
}