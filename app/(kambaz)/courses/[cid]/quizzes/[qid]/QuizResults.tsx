"use client";

export default function QuizResults({
    result,
    questions,
}: any) {

    const displayAnswer = (item: any) => {
        const question = questions.find(
            (q: any) => q._id === item.questionId
        );

        if (
            item.answer === undefined ||
            item.answer === null ||
            item.answer === ""
        ) {
            return "No answer";
        }

        if (item.questionType === "Multiple Choice") {
            return question?.choices[item.answer] || "Invalid answer";
        }

        if (item.questionType === "True/False") {
            return item.answer ? "True" : "False";
        }

        return item.answer;
    };

    return (
        <div id="wd-quiz-results" className="mt-4">

            <div className="border rounded p-4 mb-4">
                <h2 className="text-2xl font-bold mb-2">
                    Quiz Results
                </h2>

                <p className="text-xl font-bold">
                    Score: {result.score} / {result.totalPoints}
                </p>
            </div>

            {result.results.map((item: any) => (
                <div
                    key={item.questionId}
                    className={`border rounded p-4 mb-3 ${item.correct
                            ? "border-green-600"
                            : "border-red-600"
                        }`}
                >
                    <div className="flex justify-between mb-3">

                        <strong
                            className={
                                item.correct
                                    ? "text-green-600"
                                    : "text-red-600"
                            }
                        >
                            {item.correct ? "✓ Correct" : "✗ Incorrect"}
                        </strong>

                        <span>
                            {item.earnedPoints} / {item.points} pts
                        </span>
                    </div>

                    <h3 className="font-bold">
                        {item.title}
                    </h3>

                    <p className="whitespace-pre-wrap my-2">
                        {item.question}
                    </p>

                    <p>
                        <strong>Your Answer:</strong>{" "}
                        {displayAnswer(item)}
                    </p>
                </div>
            ))}
        </div>
    );
}