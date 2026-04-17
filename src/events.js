import {
  getCurrentQuestion,
  hasAnsweredQuestion,
  resetAssessmentState,
  setAnswer,
  state,
} from './state.js';
import { buildAssessmentResult, buildDebugAssessmentResult } from './engine.js';

export function bindAppEvents(rootElement, rerender) {
  rootElement.addEventListener('click', (event) => {
    const actionTarget = event.target.closest('[data-action]');

    if (!actionTarget) {
      return;
    }

    const action = actionTarget.dataset.action;

    if (action === 'start-test') {
      resetAssessmentState();
      state.appStatus = 'quiz';
      state.currentQuestionIndex = 0;
      rerender();
      return;
    }

    if (action === 'open-debug-result') {
      if (!import.meta.env.DEV) {
        return;
      }

      resetAssessmentState();

      const result = buildDebugAssessmentResult({
        types: state.types,
        dimensions: state.dimensions,
        config: state.config,
      });

      state.dimensionScores = result.dimensionScores;
      state.dimensionLevels = result.dimensionLevels;
      state.matchedType = result.matchedType;
      state.matchMeta = result.matchMeta;
      state.resultView = 'result-main';
      state.appStatus = 'result';
      rerender();
      return;
    }

    if (action === 'open-result-dimensions') {
      state.resultView = 'result-dimensions';
      rerender();
      return;
    }

    if (action === 'open-result-interpretation') {
      state.resultView = 'result-interpretation';
      rerender();
      return;
    }

    if (action === 'back-to-result-main') {
      state.resultView = 'result-main';
      rerender();
      return;
    }

    if (action === 'select-option') {
      const questionId = actionTarget.dataset.questionId;
      const optionValue = Number(actionTarget.dataset.optionValue);

      setAnswer(questionId, optionValue);
      rerender();
      return;
    }

    if (action === 'go-prev-question') {
      if (state.currentQuestionIndex === 0) {
        return;
      }

      state.currentQuestionIndex -= 1;
      rerender();
      return;
    }

    if (action === 'go-next-question') {
      const currentQuestion = getCurrentQuestion();

      if (!currentQuestion || !hasAnsweredQuestion(currentQuestion.id)) {
        return;
      }

      if (state.currentQuestionIndex >= state.questions.length - 1) {
        return;
      }

      state.currentQuestionIndex += 1;
      rerender();
      return;
    }

    if (action === 'submit-test') {
      const currentQuestion = getCurrentQuestion();

      if (!currentQuestion || !hasAnsweredQuestion(currentQuestion.id)) {
        return;
      }

      const allAnswered = state.questions.every((question) => hasAnsweredQuestion(question.id));

      if (!allAnswered) {
        return;
      }

      const result = buildAssessmentResult({
        answers: state.answers,
        questions: state.questions,
        dimensions: state.dimensions,
        types: state.types,
        config: state.config,
      });

      state.dimensionScores = result.dimensionScores;
      state.dimensionLevels = result.dimensionLevels;
      state.matchedType = result.matchedType;
      state.matchMeta = result.matchMeta;
      state.resultView = 'result-main';
      state.appStatus = 'result';
      rerender();
      return;
    }

    if (action === 'restart-test') {
      resetAssessmentState();
      state.appStatus = 'home';
      rerender();
    }
  });
}
