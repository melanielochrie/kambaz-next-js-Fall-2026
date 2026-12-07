"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import * as client from "../../client";
import QuizTaking from "../QuizTaking";
import QuizResults from "../QuizResults";

export default function QuizPreview() {
    const { cid, qid } = useParams<{
        cid: string;
        qid: string;
    }>();

    const [quiz, setQuiz] = useState<any>(null);
    const [questions, setQuestions] = useState<any[]>([]);
    const [result, setResult] = useState<any>(null);

    const fetchQuiz = async () => {
        const quiz = await client.findQuizById(qid);
        const questions =
            await client.findQuestionsForQuiz(qid);

        setQuiz(quiz);
        setQuestions(questions);
    };

    useEffect(() => {
        fetchQuiz();
    }, [qid]);

    const submitPreview = async (answers: any) => {
        const result = await client.gradePreview(
            qid,
            answers
        );

        setResult(result);
    };

    if (!quiz) {
        return <p>Loading quiz...</p>;
    }

    return (
        <div id="wd-quiz-preview">

            <div className="bg-yellow-100 border border-yellow-400 p-3 mb-4">
                This is a preview of the quiz.
                Your answers will not be saved.
            </div>

            <div className="flex justify-end mb-4">
                <Link
                    href={`/courses/${cid}/quizzes/${qid}/edit?tab=questions`}
                    className="bg-gray-200 px-4 py-2 rounded"
                >
                    Edit Quiz
                </Link>
            </div>

            {result ? (
                <QuizResults
                    result={result}
                    questions={questions}
                />
            ) : (
                <QuizTaking
                    quiz={quiz}
                    questions={questions}
                    onSubmit={submitPreview}
                />
            )}
        </div>
    );
}