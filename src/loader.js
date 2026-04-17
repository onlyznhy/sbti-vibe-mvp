const BASE_URL = import.meta.env.BASE_URL ?? '/';

const DATA_FILES = {
  questions: new URL('data/questions.json', window.location.origin + BASE_URL).pathname,
  dimensions: new URL('data/dimensions.json', window.location.origin + BASE_URL).pathname,
  types: new URL('data/types.json', window.location.origin + BASE_URL).pathname,
  config: new URL('data/config.json', window.location.origin + BASE_URL).pathname,
};

async function fetchJson(path) {
  const response = await fetch(path);

  if (!response.ok) {
    throw new Error(`加载失败: ${path}`);
  }

  return response.json();
}

function validateThresholds(levelThresholds) {
  const requiredLevels = ['L', 'M', 'H'];

  for (const level of requiredLevels) {
    const threshold = levelThresholds?.[level];

    if (
      !threshold ||
      typeof threshold.min !== 'number' ||
      typeof threshold.max !== 'number'
    ) {
      throw new Error(`评分阈值缺失: ${level}`);
    }
  }
}

function validateDataShape(data) {
  const { questions, dimensions, types, config } = data;
  const dimensionIds = new Set(dimensions.map((item) => item.id));

  if (!Array.isArray(questions) || questions.length === 0) {
    throw new Error('questions.json 不能为空');
  }

  if (!Array.isArray(dimensions) || dimensions.length !== 15) {
    throw new Error('dimensions.json 必须包含 15 个维度');
  }

  if (!Array.isArray(types?.standard) || types.standard.length === 0) {
    throw new Error('types.json 必须包含标准人格列表');
  }

  for (const question of questions) {
    if (!question.id || !question.dim || !question.text || !Array.isArray(question.options)) {
      throw new Error(`题目结构不合法: ${question.id ?? 'unknown'}`);
    }

    if (!dimensionIds.has(question.dim)) {
      throw new Error(`题目引用了不存在的维度: ${question.id}`);
    }
  }

  for (const type of types.standard) {
    const patternParts = String(type.pattern).split(',');

    if (patternParts.length !== 15) {
      throw new Error(`人格类型 pattern 长度不合法: ${type.code}`);
    }
  }

  if (!config?.display || !config?.ui || !config?.scoring?.levelThresholds) {
    throw new Error('config.json 缺少必要配置');
  }

  validateThresholds(config.scoring.levelThresholds);
}

export async function loadAppData() {
  const [questions, dimensions, types, config] = await Promise.all([
    fetchJson(DATA_FILES.questions),
    fetchJson(DATA_FILES.dimensions),
    fetchJson(DATA_FILES.types),
    fetchJson(DATA_FILES.config),
  ]);

  const data = { questions, dimensions, types, config };
  validateDataShape(data);

  return data;
}
