export type ExerciseDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  difficulty: ExerciseDifficulty;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of the correct option
  explanation: string;
  difficulty: ExerciseDifficulty;
}

export interface SandboxExercise {
  id: string;
  title: string;
  description: string;
  initialCode: string;
  expectedPattern: string; // Regex pattern to match against user code
  difficulty: ExerciseDifficulty;
}

export const flashcards: Flashcard[] = [
  {
    id: 'f1',
    front: 'How do you create a list in Python?',
    back: 'my_list = [1, 2, 3]',
    difficulty: 'beginner'
  },
  {
    id: 'f2',
    front: 'What is a dictionary?',
    back: 'A collection of key-value pairs, created with curly braces: my_dict = {"key": "value"}',
    difficulty: 'beginner'
  },
  {
    id: 'f3',
    front: 'How do you define a function?',
    back: 'def my_function(arg1, arg2):\n    # do something',
    difficulty: 'beginner'
  },
  {
    id: 'f4',
    front: 'List comprehension syntax?',
    back: '[expression for item in iterable if condition]',
    difficulty: 'intermediate'
  },
  {
    id: 'f5',
    front: 'How to handle exceptions?',
    back: 'try:\n    # code\nexcept Exception as e:\n    # handle error',
    difficulty: 'intermediate'
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    question: 'What is the output of `print(type([]))`?',
    options: ['<class "list">', '<class "tuple">', '<class "array">', '<class "dict">'],
    correctAnswer: 0,
    explanation: 'In Python, [] denotes a list.',
    difficulty: 'beginner'
  },
  {
    id: 'q2',
    question: 'How do you start a for loop in Python?',
    options: ['for i = 0 to 5:', 'for i in range(5):', 'foreach (i in 5):', 'loop i from 0 to 5:'],
    correctAnswer: 1,
    explanation: 'The `in range()` syntax is standard for numerical loops in Python.',
    difficulty: 'beginner'
  },
  {
    id: 'q3',
    question: 'Which of the following is immutable?',
    options: ['List', 'Dictionary', 'Set', 'Tuple'],
    correctAnswer: 3,
    explanation: 'Tuples cannot be modified after they are created.',
    difficulty: 'intermediate'
  }
];

export const sandboxExercises: SandboxExercise[] = [
  {
    id: 's1',
    title: 'Hello World Function',
    description: 'Write a function named `say_hello` that prints "Hello, World!".',
    initialCode: 'def say_hello():\n    # write your code here\n    pass',
    expectedPattern: 'print\\([\'"]Hello, World![\'"]\\)',
    difficulty: 'beginner'
  },
  {
    id: 's2',
    title: 'Even Numbers List Comprehension',
    description: 'Create a list of even numbers from 0 to 10 using list comprehension. Assign it to `evens`.',
    initialCode: 'evens = [] # replace with list comprehension',
    expectedPattern: '\\[.*?for.*?in.*?if.*?\\]',
    difficulty: 'intermediate'
  }
];
