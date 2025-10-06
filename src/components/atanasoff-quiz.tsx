"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, RotateCcw, Trophy } from "lucide-react"

interface Question {
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
}

const questions: Question[] = [
  {
    question: "In what year did John Atanasoff complete the ABC computer?",
    options: ["1939", "1942", "1945", "1950"],
    correctAnswer: 1,
    explanation: "The Atanasoff-Berry Computer (ABC) was completed in 1942 at Iowa State College.",
  },
  {
    question: "What was John Atanasoff's country of birth?",
    options: ["United States", "Bulgaria", "Greece", "Russia"],
    correctAnswer: 1,
    explanation: "John Vincent Atanasoff was born in Hamilton, New York, but his father was a Bulgarian immigrant.",
  },
  {
    question: "What type of memory did the ABC computer use?",
    options: ["Magnetic tape", "Punch cards", "Capacitor drums", "Vacuum tubes"],
    correctAnswer: 2,
    explanation:
      "The ABC used regenerative capacitor memory, a revolutionary concept that was a precursor to modern RAM.",
  },
  {
    question: "Who was Atanasoff's graduate student assistant who helped build the ABC?",
    options: ["Alan Turing", "Clifford Berry", "John Mauchly", "Grace Hopper"],
    correctAnswer: 1,
    explanation:
      "Clifford Berry was Atanasoff's graduate student who helped construct the ABC computer, which is why it's called the Atanasoff-Berry Computer.",
  },
  {
    question: "What number system did the ABC computer use?",
    options: ["Decimal", "Binary", "Hexadecimal", "Octal"],
    correctAnswer: 1,
    explanation:
      "The ABC was one of the first computers to use binary arithmetic, which became the foundation for all modern computing.",
  },
  {
    question: "What was the primary purpose of the ABC computer?",
    options: ["Military calculations", "Solving linear equations", "Weather prediction", "Code breaking"],
    correctAnswer: 1,
    explanation:
      "The ABC was specifically designed to solve systems of linear algebraic equations, a common problem in physics and engineering.",
  },
]

export function AtanasoffQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)

  const handleAnswerSelect = (index: number) => {
    if (showResult) return
    setSelectedAnswer(index)
  }

  const handleSubmit = () => {
    if (selectedAnswer === null) return

    setShowResult(true)
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setQuizComplete(true)
    }
  }

  const handleRestart = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setQuizComplete(false)
  }

  if (quizComplete) {
    const percentage = Math.round((score / questions.length) * 100)
    let message = ""
    let badgeVariant: "default" | "secondary" | "destructive" = "default"

    if (percentage >= 80) {
      message = "Outstanding! You're an Atanasoff expert!"
      badgeVariant = "default"
    } else if (percentage >= 60) {
      message = "Great job! You know your computing history!"
      badgeVariant = "default"
    } else if (percentage >= 40) {
      message = "Not bad! Keep learning about Atanasoff's legacy."
      badgeVariant = "secondary"
    } else {
      message = "Keep exploring! There's so much to learn."
      badgeVariant = "secondary"
    }

    return (
      <Card className="glass-card mx-auto max-w-2xl">
        <CardHeader className="text-center">
          <Trophy className="mx-auto mb-4 h-16 w-16 text-primary" />
          <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
          <CardDescription>Here&apos;s how you did</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <div className="rounded-lg border-2 border-primary bg-primary/10 p-8">
            <p className="mb-2 text-sm font-semibold text-muted-foreground">Your Score</p>
            <p className="mb-4 font-mono text-6xl font-bold text-primary">
              {score}/{questions.length}
            </p>
            <Badge variant={badgeVariant} className="text-base">
              {percentage}% Correct
            </Badge>
          </div>

          <p className="text-lg font-medium">{message}</p>

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Button onClick={handleRestart} size="lg">
              <RotateCcw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/about">Learn More</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    )
  }

  const question = questions[currentQuestion]
  const isCorrect = selectedAnswer === question.correctAnswer

  return (
    <Card className="glass-card mx-auto max-w-2xl">
      <CardHeader>
        <div className="mb-4 flex items-center justify-between">
          <Badge variant="outline">
            Question {currentQuestion + 1} of {questions.length}
          </Badge>
          <Badge variant="secondary">
            Score: {score}/{currentQuestion + (showResult && isCorrect ? 1 : 0)}
          </Badge>
        </div>
        <CardTitle className="text-xl leading-relaxed text-balance">{question.question}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Options */}
        <div className="space-y-3">
          {question.options.map((option, index) => {
            let buttonClass = "w-full justify-start text-left h-auto py-4 px-6"
            let icon = null

            if (showResult) {
              if (index === question.correctAnswer) {
                buttonClass += " border-green-500 bg-green-500/10 text-green-700 dark:text-green-400"
                icon = <CheckCircle2 className="ml-auto h-5 w-5 flex-shrink-0" />
              } else if (index === selectedAnswer) {
                buttonClass += " border-red-500 bg-red-500/10 text-red-700 dark:text-red-400"
                icon = <XCircle className="ml-auto h-5 w-5 flex-shrink-0" />
              }
            } else if (selectedAnswer === index) {
              buttonClass += " border-primary bg-primary/10"
            }

            return (
              <Button
                key={index}
                variant="outline"
                className={buttonClass}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
              >
                <span className="mr-3 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-current font-mono text-sm">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="flex-1 text-pretty">{option}</span>
                {icon}
              </Button>
            )
          })}
        </div>

        {/* Explanation */}
        {showResult && (
          <div
            className={`rounded-lg border-2 p-4 ${
              isCorrect ? "border-green-500 bg-green-500/10" : "border-red-500 bg-red-500/10"
            }`}
          >
            <div className="mb-2 flex items-center gap-2">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
                  <span className="font-semibold text-green-700 dark:text-green-400">Correct!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                  <span className="font-semibold text-red-700 dark:text-red-400">Incorrect</span>
                </>
              )}
            </div>
            <p className="text-sm leading-relaxed text-muted-foreground">{question.explanation}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3">
          {!showResult ? (
            <Button onClick={handleSubmit} disabled={selectedAnswer === null} className="flex-1" size="lg">
              Submit Answer
            </Button>
          ) : (
            <Button onClick={handleNext} className="flex-1" size="lg">
              {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"}
            </Button>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Progress</span>
            <span>{Math.round(((currentQuestion + (showResult ? 1 : 0)) / questions.length) * 100)}%</span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{
                width: `${((currentQuestion + (showResult ? 1 : 0)) / questions.length) * 100}%`,
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
