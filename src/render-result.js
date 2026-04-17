function renderBilingualText(en, zh, classes) {
  return `
    <span class="${classes.wrapper}">
      <span class="${classes.en}">${en}</span>
      <span class="${classes.zh}">${zh}</span>
    </span>
  `;
}

function renderResultNavigation(state) {
  const sections = state.config?.ui?.resultSections ?? {};

  return `
    <div class="result-nav">
      <button class="button button--secondary result-nav__button" type="button" data-action="open-result-dimensions">
        ${renderBilingualText(
          sections.dimensionOverview?.en ?? 'Dimension Overview',
          sections.dimensionOverview?.zh ?? '维度概览',
          {
            wrapper: 'button-copy',
            en: 'button-copy-en',
            zh: 'button-copy-zh',
          },
        )}
      </button>
      <button class="button button--secondary result-nav__button" type="button" data-action="open-result-interpretation">
        ${renderBilingualText(
          sections.personalityReading?.en ?? 'Interpretation',
          sections.personalityReading?.zh ?? '人格说明',
          {
            wrapper: 'button-copy',
            en: 'button-copy-en',
            zh: 'button-copy-zh',
          },
        )}
      </button>
    </div>
  `;
}

function renderResultActions(state, { showBack = false } = {}) {
  const sections = state.config?.ui?.resultSections ?? {};
  const restartHint = state.config?.ui?.restartHint ?? {};
  const restartButtonText = state.config?.ui?.restartButtonText ?? {};

  return `
    <section class="result-card result-card--actions">
      <p class="eyebrow">
        ${renderBilingualText(
          sections.nextStep?.en ?? 'Next Step',
          sections.nextStep?.zh ?? '下一步',
          {
            wrapper: 'section-title-copy',
            en: 'section-title-en',
            zh: 'section-title-zh',
          },
        )}
      </p>
      <p class="result-actions-copy">
        ${renderBilingualText(
          restartHint.en ?? 'Restart the test to clear all answers and return to the home page.',
          restartHint.zh ?? '重新测试将清空当前全部答案，并返回首页重新开始。',
          {
            wrapper: 'body-copy',
            en: 'body-copy-en',
            zh: 'body-copy-zh',
          },
        )}
      </p>
      <div class="result-actions-row">
        ${showBack
          ? `
            <button class="button button--secondary" type="button" data-action="back-to-result-main">
              <span class="button-copy">
                <span class="button-copy-en">Back</span>
                <span class="button-copy-zh">返回主结果</span>
              </span>
            </button>
          `
          : ''}
        <button class="button button--primary" type="button" data-action="restart-test">
          ${renderBilingualText(
            restartButtonText.en ?? 'Restart Test',
            restartButtonText.zh ?? '重新测试',
            {
              wrapper: 'button-copy',
              en: 'button-copy-en',
              zh: 'button-copy-zh',
            },
          )}
        </button>
      </div>
    </section>
  `;
}

function renderResultMainActions(state) {
  const sections = state.config?.ui?.resultSections ?? {};
  const restartHint = state.config?.ui?.restartHint ?? {};
  const restartButtonText = state.config?.ui?.restartButtonText ?? {};

  return `
    <div class="result-main-actions">
      <p class="eyebrow">
        ${renderBilingualText(
          sections.nextStep?.en ?? 'Next Step',
          sections.nextStep?.zh ?? '下一步',
          {
            wrapper: 'section-title-copy',
            en: 'section-title-en',
            zh: 'section-title-zh',
          },
        )}
      </p>
      ${renderResultNavigation(state)}
      <p class="result-actions-copy">
        ${renderBilingualText(
          restartHint.en ?? 'Restart the test to clear all answers and return to the home page.',
          restartHint.zh ?? '重新测试将清空当前全部答案，并返回首页重新开始。',
          {
            wrapper: 'body-copy',
            en: 'body-copy-en',
            zh: 'body-copy-zh',
          },
        )}
      </p>
      <div class="result-actions-row">
        <button class="button button--primary" type="button" data-action="restart-test">
          ${renderBilingualText(
            restartButtonText.en ?? 'Restart Test',
            restartButtonText.zh ?? '重新测试',
            {
              wrapper: 'button-copy',
              en: 'button-copy-en',
              zh: 'button-copy-zh',
            },
          )}
        </button>
      </div>
    </div>
  `;
}

function renderDimensionOverview(state) {
  const sectionTitles = state.config?.ui?.resultDimensionMeta;
  const groupedDimensions = state.dimensions.reduce((groups, dimension) => {
    if (!groups.has(dimension.model)) {
      groups.set(dimension.model, []);
    }

    groups.get(dimension.model).push(dimension);
    return groups;
  }, new Map());

  return [...groupedDimensions.entries()]
    .map(([modelName, dimensions]) => `
      <section class="dimension-group">
        <h3 class="dimension-group__title">
          ${renderBilingualText(modelName, dimensions[0]?.modelZh ?? modelName, {
            wrapper: 'section-title-copy section-title-copy--group',
            en: 'section-title-en section-title-en--group',
            zh: 'section-title-zh section-title-zh--group',
          })}
        </h3>
        <div class="dimension-grid">
          ${dimensions
            .map((dimension) => {
              const level = state.dimensionLevels[dimension.id];
              const score = state.dimensionScores[dimension.id];
              const summaryEn = dimension.levels?.[level] ?? '';
              const summaryZh = dimension.levelsZh?.[level] ?? summaryEn;

              return `
                <article class="dimension-card">
                  <h4 class="dimension-card__title">
                    ${renderBilingualText(dimension.name, dimension.nameZh ?? dimension.name, {
                      wrapper: 'dimension-card__title-copy',
                      en: 'dimension-card__title-en',
                      zh: 'dimension-card__title-zh',
                    })}
                  </h4>
                  <div class="dimension-card__meta-grid">
                    <p class="dimension-card__meta-item">
                      ${renderBilingualText(
                        `${sectionTitles?.score?.en ?? 'Score'} ${score}`,
                        `${sectionTitles?.score?.zh ?? '分数'} ${score}`,
                        {
                          wrapper: 'dimension-card__meta-copy',
                          en: 'dimension-card__meta-en',
                          zh: 'dimension-card__meta-zh',
                        },
                      )}
                    </p>
                    <p class="dimension-card__meta-item">
                      ${renderBilingualText(
                        `${sectionTitles?.level?.en ?? 'Level'} ${level}`,
                        `${sectionTitles?.level?.zh ?? '等级'} ${level}`,
                        {
                          wrapper: 'dimension-card__meta-copy',
                          en: 'dimension-card__meta-en',
                          zh: 'dimension-card__meta-zh',
                        },
                      )}
                    </p>
                  </div>
                  <p class="dimension-card__text">
                    ${renderBilingualText(summaryEn, summaryZh, {
                      wrapper: 'dimension-card__text-copy',
                      en: 'dimension-card__text-en',
                      zh: 'dimension-card__text-zh',
                    })}
                  </p>
                </article>
              `;
            })
            .join('')}
        </div>
      </section>
    `)
    .join('');
}

export function renderResult(state) {
  const matchedType = state.matchedType;
  const ui = state.config?.ui ?? {};
  const hero = ui.resultHero ?? {};
  const sections = ui.resultSections ?? {};
  const matchMetaLabels = ui.resultMatchMeta ?? {};
  const resultLead = ui.resultLead ?? {};

  const resultTitleZh = matchedType?.cn ?? '结果不可用';
  const resultTitleEn = matchedType?.en ?? 'Result unavailable';
  const resultIntro = matchedType?.intro ?? 'We could not calculate a valid result.';
  const resultIntroZh = matchedType?.introZh ?? '当前无法计算出有效结果。';
  const resultDesc = matchedType?.desc ?? 'Please retry the test.';
  const resultDescZh = matchedType?.descZh ?? '请重新完成测试后再查看结果。';
  const userPattern = state.matchMeta?.userPattern ?? '-';
  const matchedPattern = state.matchMeta?.matchedPattern ?? '-';
  const distance = state.matchMeta?.distance ?? '-';

  if (state.resultView === 'result-dimensions') {
    return `
      <main class="page-shell page-shell--result">
        <section class="result-layout result-layout--final">
          <section class="result-card">
            <p class="eyebrow">
              ${renderBilingualText(
                sections.dimensionOverview?.en ?? 'Dimension Overview',
                sections.dimensionOverview?.zh ?? '维度概览',
                {
                  wrapper: 'section-title-copy',
                  en: 'section-title-en',
                  zh: 'section-title-zh',
                },
              )}
            </p>
            ${renderDimensionOverview(state)}
          </section>
          ${renderResultActions(state, { showBack: true })}
        </section>
      </main>
    `;
  }

  if (state.resultView === 'result-interpretation') {
    return `
      <main class="page-shell page-shell--result">
        <section class="result-layout result-layout--final">
          <section class="result-card">
            <p class="eyebrow">
              ${renderBilingualText(
                sections.personalityReading?.en ?? 'Interpretation',
                sections.personalityReading?.zh ?? '人格说明',
                {
                  wrapper: 'section-title-copy',
                  en: 'section-title-en',
                  zh: 'section-title-zh',
                },
              )}
            </p>
            <div class="result-copy">
              <p class="result-lead">
                ${renderBilingualText(
                  resultLead.en ?? 'This result suggests the style you most naturally lean toward when thinking, working, and relating to people.',
                  resultLead.zh ?? '这个结果描述了你在思考、做事与连接他人时，更自然流露出的风格倾向。',
                  {
                    wrapper: 'body-copy',
                    en: 'body-copy-en',
                    zh: 'body-copy-zh',
                  },
                )}
              </p>
              <div class="result-description">
                ${renderBilingualText(resultDesc, resultDescZh, {
                  wrapper: 'result-description-copy',
                  en: 'result-description-en',
                  zh: 'result-description-zh',
                })}
              </div>
            </div>
            <div class="result-meta">
              <p class="result-meta__title">
                ${renderBilingualText(
                  sections.matchDetails?.en ?? 'Match Details',
                  sections.matchDetails?.zh ?? '匹配细节',
                  {
                    wrapper: 'result-meta__title-copy',
                    en: 'result-meta__title-en',
                    zh: 'result-meta__title-zh',
                  },
                )}
              </p>
              <p class="result-note">
                ${renderBilingualText(
                  `${matchMetaLabels.userPattern?.en ?? 'User pattern'}: ${userPattern}`,
                  `${matchMetaLabels.userPattern?.zh ?? '用户模式'}：${userPattern}`,
                  {
                    wrapper: 'result-note-copy',
                    en: 'result-note-en',
                    zh: 'result-note-zh',
                  },
                )}
              </p>
              <p class="result-note">
                ${renderBilingualText(
                  `${matchMetaLabels.matchedPattern?.en ?? 'Matched pattern'}: ${matchedPattern}`,
                  `${matchMetaLabels.matchedPattern?.zh ?? '匹配模式'}：${matchedPattern}`,
                  {
                    wrapper: 'result-note-copy',
                    en: 'result-note-en',
                    zh: 'result-note-zh',
                  },
                )}
              </p>
              <p class="result-note">
                ${renderBilingualText(
                  `${matchMetaLabels.distance?.en ?? 'Manhattan distance'}: ${distance}`,
                  `${matchMetaLabels.distance?.zh ?? '曼哈顿距离'}：${distance}`,
                  {
                    wrapper: 'result-note-copy',
                    en: 'result-note-en',
                    zh: 'result-note-zh',
                  },
                )}
              </p>
            </div>
          </section>
          ${renderResultActions(state, { showBack: true })}
        </section>
      </main>
    `;
  }

  return `
    <main class="page-shell page-shell--result">
      <section class="result-layout result-layout--final">
        <section class="result-card result-card--hero">
          <p class="eyebrow">
            ${renderBilingualText(
              hero.eyebrow?.en ?? 'Your Main Type',
              hero.eyebrow?.zh ?? '你的主类型',
              {
                wrapper: 'section-title-copy',
                en: 'section-title-en',
                zh: 'section-title-zh',
              },
            )}
          </p>
          <p class="result-kicker">
            ${renderBilingualText(
              hero.revealLead?.en ?? 'You are most aligned with',
              hero.revealLead?.zh ?? '你最接近的人格类型是',
              {
                wrapper: 'result-kicker-copy',
                en: 'result-kicker-en',
                zh: 'result-kicker-zh',
              },
            )}
          </p>
          <h1 class="result-title">
            <span class="result-title-frame">
              <span class="result-title-main">${resultTitleZh}</span>
              <span class="result-title-sub">${resultTitleEn}</span>
            </span>
          </h1>
          <p class="result-intro">
            ${renderBilingualText(resultIntro, resultIntroZh, {
              wrapper: 'result-intro-copy',
              en: 'result-intro-en',
              zh: 'result-intro-zh',
            })}
          </p>
          ${renderResultMainActions(state)}
        </section>
      </section>
    </main>
  `;
}
