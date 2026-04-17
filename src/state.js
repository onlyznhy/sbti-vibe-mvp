const initialRuntimeState = {
  appStatus: 'home',
  questions: [],
  dimensions: [],
  types: [],
  config: null,
  currentQuestionIndex: 0,
  resultView: 'result-main',
  answers: {},
  dimensionScores: {},
  dimensionLevels: {},
  matchedType: null,
  matchMeta: null,
  loading: true,
  error: null,
};

function createEmptyAssessmentState() {
  return {
    resultView: 'result-main',
    answers: {},
    dimensionScores: {},
    dimensionLevels: {},
    matchedType: null,
    matchMeta: null,
    currentQuestionIndex: 0,
  };
}

export const state = {
  ...initialRuntimeState,
};

export function resetRuntimeState() {
  Object.assign(state, structuredClone(initialRuntimeState));
}

export function setAppData({ questions, dimensions, types, config }) {
  state.questions = questions;
  state.dimensions = dimensions;
  state.types = types.standard ?? [];
  state.config = config;
}

export function resetAssessmentState() {
  Object.assign(state, createEmptyAssessmentState());
}

export function setAnswer(questionId, value) {
  state.answers[questionId] = value;
}

export function getCurrentQuestion() {
  return state.questions[state.currentQuestionIndex] ?? null;
}

export function getAnswerForQuestion(questionId) {
  return state.answers[questionId];
}

export function hasAnsweredQuestion(questionId) {
  return Object.hasOwn(state.answers, questionId);
}
