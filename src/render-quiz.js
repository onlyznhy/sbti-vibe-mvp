export function renderQuiz(state) {
  const question = state.questions[state.currentQuestionIndex];
  const total = state.questions.length;
  const selectedValue = state.answers[question.id];
  const isFirstQuestion = state.currentQuestionIndex === 0;
  const isLastQuestion = state.currentQuestionIndex === total - 1;
  const hasSelectedAnswer = Object.hasOwn(state.answers, question.id);
  const nextButtonLabel = isLastQuestion ? 'View Result' : 'Next Question';
  const helperText = isLastQuestion
    ? 'Choose one option and submit to calculate your final result.'
    : 'Choose one option to continue to the next question.';
  const progressPercent = ((state.currentQuestionIndex + 1) / total) * 100;

  return `
    <main class="page-shell page-shell--quiz">
      <section class="quiz-card quiz-card--flow">
        <div class="quiz-head">
          <p class="eyebrow">Question Flow</p>
          <div class="progress-row">
            <span>Question ${state.currentQuestionIndex + 1} of ${total}</span>
            <span>${Math.round(progressPercent)}% complete</span>
          </div>
          <div class="progress-track" aria-hidden="true">
            <span class="progress-fill" style="width: ${progressPercent}%"></span>
          </div>
        </div>
        <div class="question-copy">
          <p class="question-title-en">${question.text.en}</p>
          <h2 class="question-title">${question.text.zh}</h2>
        </div>
        <p class="quiz-helper">${helperText}</p>
        <div class="option-list">
          ${question.options
            .map(
              (option) => `
                <button
                  class="option-card${selectedValue === option.value ? ' option-card--selected' : ''}"
                  type="button"
                  data-action="select-option"
                  data-question-id="${question.id}"
                  data-option-value="${option.value}"
                  aria-pressed="${selectedValue === option.value ? 'true' : 'false'}"
                >
                  <span class="option-key">${option.optionalKey ?? ''}</span>
                  <span class="option-copy">
                    <span class="option-label option-label--en">${option.label.en}</span>
                    <span class="option-label option-label--zh">${option.label.zh}</span>
                  </span>
                </button>
              `
            )
            .join('')}
        </div>
        <p class="selection-hint${hasSelectedAnswer ? ' selection-hint--active' : ''}">
          ${hasSelectedAnswer ? 'Answer recorded for this question.' : 'Please select one option before continuing.'}
        </p>
        <div class="quiz-footer">
          <button
            class="button button--secondary"
            type="button"
            data-action="go-prev-question"
            ${isFirstQuestion ? 'disabled' : ''}
          >
            Previous
          </button>
          <button
            class="button ${isLastQuestion ? 'button--primary' : 'button--secondary'}"
            type="button"
            data-action="${isLastQuestion ? 'submit-test' : 'go-next-question'}"
            ${hasSelectedAnswer ? '' : 'disabled'}
          >
            ${nextButtonLabel}
          </button>
        </div>
      </section>
    </main>
  `;
}
