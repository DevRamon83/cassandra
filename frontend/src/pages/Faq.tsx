import { useState } from "react";
import {
  standings,
  stats,
  predictions,
  bets,
  strategy,
  addiction,
  legal,
} from "../../../shared";
import { classes } from "../constants/classes";

interface Faq {
  questions: string[];
  answers: string[];
}
const FAQ: Record<string, Faq> = {
  standings,
  stats,
  predictions,
  bets,
  strategy,
  addiction,
  legal,
};

const categories = [
  "standings",
  "stats",
  "predictions",
  "bets",
  "strategy",
  "addiction",
  "legal",
];

export default function Faq() {
  const [category, setCategory] = useState<string>("standings");
  const [answer, setAnswer] = useState<number | null>(null);

  const questionClass = (index: number) => {
    if (FAQ[category].questions.length - 1 === index)
      return "faq__question-last";
    return "faq__question";
  };

  const categoryHandler = (tag: string) => {
    setCategory(tag);
    setAnswer(null);
  };

  const { faq } = classes;

  return (
    <>
      <div className={faq.categories}>
        {categories.map((tag) => (
          <button
            key={tag}
            onClick={() => categoryHandler(tag)}
            className={`${faq.category}${category === tag ? "-active" : ""}`}
          >
            {tag}
          </button>
        ))}
      </div>

      {category && (
        <div className={faq.container}>
          {FAQ[category].questions.map((question, index) => (
            <button
              className={`${questionClass(index)}${index === answer ? "Active" : ""}`}
              onClick={() => setAnswer(index)}
              key={`${category}Question-${index}`}
            >
              {question}
            </button>
          ))}
        </div>
      )}

      {answer !== null && (
        <h3 className={faq.answer}>{FAQ[category].answers[answer]}</h3>
      )}
    </>
  );
}
