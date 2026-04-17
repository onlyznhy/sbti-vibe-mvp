import './style.css';
import { bindAppEvents } from './events.js';
import { loadAppData } from './loader.js';
import { renderHome } from './render-home.js';
import { renderQuiz } from './render-quiz.js';
import { renderResult } from './render-result.js';
import { state, setAppData } from './state.js';

const rootElement = document.querySelector('#app');

function renderLoading() {
  rootElement.innerHTML = `
    <main class="page-shell page-shell--loading">
      <section class="state-card">
        <p class="eyebrow">Booting</p>
        <h1 class="state-title">Preparing The Test</h1>
        <p class="state-text">${state.config?.ui?.loadingText ?? 'Loading local test configuration...'}</p>
      </section>
    </main>
  `;
}

function renderError() {
  const errorTitle = state.config?.ui?.errorTitle ?? 'Initialization Failed';
  const errorHint = state.config?.ui?.errorHint ?? 'Please refresh the page and try again.';

  rootElement.innerHTML = `
    <main class="page-shell page-shell--error">
      <section class="state-card">
        <p class="eyebrow">Error</p>
        <h1 class="state-title">${errorTitle}</h1>
        <p class="state-text">${state.error ?? errorHint}</p>
      </section>
    </main>
  `;
}

function renderApp() {
  if (state.loading) {
    renderLoading();
    return;
  }

  if (state.error) {
    renderError();
    return;
  }

  if (state.appStatus === 'quiz') {
    rootElement.innerHTML = renderQuiz(state);
    return;
  }

  if (state.appStatus === 'result') {
    rootElement.innerHTML = renderResult(state);
    return;
  }

  rootElement.innerHTML = renderHome(state);
}

async function bootstrap() {
  renderLoading();

  try {
    const appData = await loadAppData();

    setAppData(appData);
    state.loading = false;
    state.error = null;
    renderApp();
  } catch (error) {
    state.loading = false;
    state.error = error instanceof Error ? error.message : 'Unknown initialization error';
    renderError();
  }
}

bindAppEvents(rootElement, renderApp);
bootstrap();
