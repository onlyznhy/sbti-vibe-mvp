function renderBilingualText(en, zh, classes) {
  return `
    <span class="${classes.wrapper}">
      <span class="${classes.en}">${en}</span>
      <span class="${classes.zh}">${zh}</span>
    </span>
  `;
}

export function renderHome(state) {
  const { display, ui } = state.config;
  const showDebugShortcut = import.meta.env.DEV;

  return `
    <main class="page-shell page-shell--home">
      <section class="hero-card hero-card--home">
        <p class="eyebrow">Learning-Oriented Web MVP</p>
        <h1 class="hero-title">
          ${renderBilingualText(display.title.en, display.title.zh, {
            wrapper: 'hero-title-copy',
            en: 'hero-title-en',
            zh: 'hero-title-zh',
          })}
        </h1>
        <p class="hero-subtitle">
          ${renderBilingualText(display.subtitle.en, display.subtitle.zh, {
            wrapper: 'hero-subtitle-copy',
            en: 'hero-subtitle-en',
            zh: 'hero-subtitle-zh',
          })}
        </p>
        <div class="hero-copy">
          <p>
            ${renderBilingualText(display.description.en, display.description.zh, {
              wrapper: 'body-copy',
              en: 'body-copy-en',
              zh: 'body-copy-zh',
            })}
          </p>
          <p class="meta-text">
            ${renderBilingualText(display.durationText.en, display.durationText.zh, {
              wrapper: 'meta-copy',
              en: 'meta-copy-en',
              zh: 'meta-copy-zh',
            })}
          </p>
        </div>
        <div class="hero-actions">
          <button class="button button--primary" type="button" data-action="start-test">
            ${renderBilingualText(ui.startButtonText.en, ui.startButtonText.zh, {
              wrapper: 'button-copy',
              en: 'button-copy-en',
              zh: 'button-copy-zh',
            })}
          </button>
          ${showDebugShortcut
            ? `
              <button class="button button--secondary" type="button" data-action="open-debug-result">
                <span class="button-copy">
                  <span class="button-copy-en">Debug Result</span>
                  <span class="button-copy-zh">调试直达结果页</span>
                </span>
              </button>
            `
            : ''}
        </div>
        <p class="disclaimer">
          ${renderBilingualText(display.disclaimer.en, display.disclaimer.zh, {
            wrapper: 'meta-copy',
            en: 'meta-copy-en',
            zh: 'meta-copy-zh',
          })}
        </p>
      </section>
    </main>
  `;
}
