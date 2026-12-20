import React, { useState } from "react";
import {
  Crown,
  Sparkles,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
} from "lucide-react";

const questions = [
  {
    title: "which quality do you value the most?",
    options: [
      { text: "courage and determination", house: "gryffindor" },
      { text: "ambition and resourcefulness", house: "slytherin" },
      { text: "wisdom and curiosity", house: "ravenclaw" },
      { text: "loyalty and kindness", house: "hufflepuff" },
    ],
  },
  {
    title: "what would you do when faced with a challenge?",
    options: [
      { text: "face it head-on", house: "gryffindor" },
      { text: "find a clever way around it", house: "slytherin" },
      { text: "analyse the situation first", house: "ravenclaw" },
      { text: "work through it with others", house: "hufflepuff" },
    ],
  },
  {
    title: "which subject would you choose to master?",
    options: [
      { text: "defence against the dark arts", house: "gryffindor" },
      { text: "potions and alchemy", house: "slytherin" },
      { text: "ancient runes", house: "ravenclaw" },
      { text: "herbology", house: "hufflepuff" },
    ],
  },
  {
    title: "what would you do if you discovered a hidden passage?",
    options: [
      { text: "explore it without hesitation", house: "gryffindor" },
      { text: "consider how it could be useful", house: "slytherin" },
      { text: "study its history and secrets", house: "ravenclaw" },
      { text: "invite a friend to explore with me", house: "hufflepuff" },
    ],
  },
  {
    title: "what motivates you the most?",
    options: [
      { text: "making a difference", house: "gryffindor" },
      { text: "achieving my ambitions", house: "slytherin" },
      { text: "discovering new things", house: "ravenclaw" },
      { text: "making people feel valued", house: "hufflepuff" },
    ],
  },
  {
    title: "which magical object would you choose?",
    options: [
      { text: "a sword that rewards bravery", house: "gryffindor" },
      { text: "a ring that grants influence", house: "slytherin" },
      { text: "a book containing forgotten knowledge", house: "ravenclaw" },
      {
        text: "an enchanted object that protects loved ones",
        house: "hufflepuff",
      },
    ],
  },
  {
    title: "how would your friends describe you?",
    options: [
      { text: "fearless and outspoken", house: "gryffindor" },
      { text: "determined and clever", house: "slytherin" },
      { text: "thoughtful and imaginative", house: "ravenclaw" },
      { text: "patient and dependable", house: "hufflepuff" },
    ],
  },
  {
    title: "what would you do if someone broke a rule?",
    options: [
      { text: "challenge them if someone was hurt", house: "gryffindor" },
      { text: "consider the consequences before acting", house: "slytherin" },
      { text: "question whether the rule makes sense", house: "ravenclaw" },
      { text: "try to resolve things fairly", house: "hufflepuff" },
    ],
  },
  {
    title: "which place would you explore first at hogwarts?",
    options: [
      { text: "the forbidden forest", house: "gryffindor" },
      { text: "the chamber of secrets", house: "slytherin" },
      { text: "the library's restricted section", house: "ravenclaw" },
      { text: "the greenhouse gardens", house: "hufflepuff" },
    ],
  },
  {
    title: "what would you want to be remembered for?",
    options: [
      {
        text: "having the courage to stand up for others",
        house: "gryffindor",
      },
      { text: "achieving something extraordinary", house: "slytherin" },
      { text: "sharing knowledge that changed the world", house: "ravenclaw" },
      { text: "making the world kinder", house: "hufflepuff" },
    ],
  },
];

const houseResults = {
  gryffindor: {
    name: "gryffindor",
    founder: "godric gryffindor",
    description:
      "your courage and determination set you apart. you stand up for what you believe in and aren't afraid to take a leap of faith.",
    colour: "#8f2635",
    traits: "bravery · courage · determination",
  },
  slytherin: {
    name: "slytherin",
    founder: "salazar slytherin",
    description:
      "your ambition and resourcefulness make you a natural strategist. you know what you want and aren't afraid to pursue it.",
    colour: "#315b4c",
    traits: "ambition · cunning · resourcefulness",
  },
  ravenclaw: {
    name: "ravenclaw",
    founder: "rowena ravenclaw",
    description:
      "your curiosity and wisdom make you a lifelong learner. you value knowledge, creativity and seeing the world differently.",
    colour: "#354d78",
    traits: "wisdom · wit · creativity",
  },
  hufflepuff: {
    name: "hufflepuff",
    founder: "helga hufflepuff",
    description:
      "your loyalty and kindness make you someone others can rely on. you believe in fairness, patience and genuine connections.",
    colour: "#b18a36",
    traits: "loyalty · patience · fairness",
  },
};

const HouseQuiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const question = questions[currentQuestion];
  const selectedAnswer = answers[currentQuestion] ?? null;

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleAnswer = (index) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion]: index,
    }));
  };

  const calculateHouse = () => {
    const scores = {
      gryffindor: 0,
      slytherin: 0,
      ravenclaw: 0,
      hufflepuff: 0,
    };

    Object.entries(answers).forEach(([questionIndex, answerIndex]) => {
      const selectedHouse =
        questions[Number(questionIndex)].options[answerIndex].house;

      scores[selectedHouse]++;
    });

    const highestScore = Math.max(...Object.values(scores));

    const winners = Object.keys(scores).filter(
      (house) => scores[house] === highestScore,
    );

    return winners[0];
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
    } else {
      setResult(calculateHouse());
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setResult(null);
    setShowResult(false);
  };

  return (
    <div className="mx-auto grid min-h-[75vh] max-w-6xl items-center gap-10 py-8 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
      <div className="space-y-6 text-center lg:text-left">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-(--soft) text-(--softText) lg:mx-0">
          <Crown size={30} strokeWidth={1.5} />
        </div>

        <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-(--primary) lg:justify-start">
          <Sparkles size={14} />
          the house ceremony
        </p>

        <h1 className="text-3xl font-semibold leading-tight text-(--text) sm:text-4xl lg:text-5xl">
          discover your house
          <span className="text-(--accent)">.</span>
        </h1>

        <p className="mx-auto max-w-md text-sm leading-7 text-(--muted) lg:mx-0">
          every choice reveals a little more about you. answer honestly, trust
          your instincts, and let the sorting hat decide where you belong.
        </p>

        <div className="flex items-center justify-center gap-3 pt-2 text-xs text-(--muted) lg:justify-start">
          <span className="h-px w-8 bg-(--accent)" />
          four houses. countless possibilities. one place to belong.
        </div>
      </div>

      <div className="mx-auto w-full max-w-lg">
        {showResult ? (
          <div className="rounded-2xl border border-(--border) bg-(--card) p-7 text-center shadow-sm sm:p-9">
            <div
              className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl"
              style={{
                backgroundColor: `${houseResults[result].colour}18`,
                color: houseResults[result].colour,
              }}
            >
              <Crown size={34} strokeWidth={1.5} />
            </div>

            <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-(--primary)">
              <Sparkles size={14} />
              the sorting hat has spoken
            </p>

            <h2
              className="mt-4 text-3xl font-semibold capitalize sm:text-4xl"
              style={{ color: houseResults[result].colour }}
            >
              {houseResults[result].name}
            </h2>

            <p className="mt-2 text-xs text-(--muted)">
              founded by {houseResults[result].founder}
            </p>

            <div className="my-6 h-px bg-(--border)" />

            <p className="text-sm leading-7 text-(--muted)">
              {houseResults[result].description}
            </p>

            <p className="mt-5 text-xs font-medium capitalize text-(--text)">
              {houseResults[result].traits}
            </p>

            <button
              type="button"
              onClick={handleRestart}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-(--primary) px-5 py-2.5 text-xs font-medium text-white transition hover:bg-(--secondary)"
            >
              <RotateCcw size={14} />
              take the quiz again
            </button>
          </div>
        ) : (
          <div className="rounded-2xl border border-(--border) bg-(--card) p-5 shadow-sm sm:p-6">
            <div className="mb-6">
              <div className="mb-3 flex items-center justify-between text-[11px] text-(--muted)">
                <span>
                  question {currentQuestion + 1} of {questions.length}
                </span>
                <span>{Math.round(progress)}% completed</span>
              </div>

              <div className="h-1.5 overflow-hidden rounded-full bg-(--soft)">
                <div
                  className="h-full rounded-full bg-(--primary) transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            <h2 className="text-lg font-semibold text-(--text) sm:text-xl">
              {question.title}
            </h2>

            <p className="mt-2 text-xs text-(--muted)">
              choose the answer that feels most like you.
            </p>

            <div className="mt-5 space-y-2.5">
              {question.options.map((option, index) => (
                <button
                  key={option.text}
                  type="button"
                  onClick={() => handleAnswer(index)}
                  className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left text-xs transition sm:text-sm ${
                    selectedAnswer === index
                      ? "border-(--primary) bg-(--soft) text-(--softText)"
                      : "border-(--border) bg-(--card) text-(--text) hover:border-(--primary) hover:bg-(--background)"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-[11px] font-semibold ${
                      selectedAnswer === index
                        ? "bg(--primary) text-white"
                        : "bg(--soft) text(--softText)"
                    }`}
                  >
                    {String.fromCharCode(65 + index)}
                  </span>

                  {option.text}
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-(--border) pt-4">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="flex items-center gap-1.5 text-xs text-(--muted) transition hover:text-(--text) disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ArrowLeft size={15} />
                previous
              </button>

              <button
                type="button"
                onClick={handleNext}
                disabled={selectedAnswer === null}
                className="flex items-center gap-1.5 rounded-lg bg-(--primary) px-4 py-2 text-xs font-medium text-white transition hover:bg-(--secondary) disabled:cursor-not-allowed disabled:opacity-40"
              >
                {currentQuestion === questions.length - 1
                  ? "reveal my house"
                  : "next question"}
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HouseQuiz;
