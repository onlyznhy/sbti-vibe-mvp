const REQUIRED_LEVELS = ['L', 'M', 'H'];

function ensureLevelNumberMap(config) {
  const levelToNumber = config?.scoring?.levelToNumber ?? {};

  for (const level of REQUIRED_LEVELS) {
    if (typeof levelToNumber[level] !== 'number') {
      throw new Error(`Missing numeric mapping for level ${level}`);
    }
  }

  return levelToNumber;
}

function findThresholdLevel(score, levelThresholds) {
  for (const level of REQUIRED_LEVELS) {
    const threshold = levelThresholds[level];

    if (score >= threshold.min && score <= threshold.max) {
      return level;
    }
  }

  throw new Error(`Score ${score} is outside configured level thresholds`);
}

function findRepresentativeScore(level, config) {
  const threshold = config?.scoring?.levelThresholds?.[level];

  if (!threshold) {
    throw new Error(`Missing threshold config for level ${level}`);
  }

  return Math.floor((threshold.min + threshold.max) / 2);
}

export function calculateDimensionScores(answers, questions, dimensions) {
  const scores = Object.fromEntries(dimensions.map((dimension) => [dimension.id, 0]));

  for (const question of questions) {
    const answerValue = answers[question.id];

    if (typeof answerValue !== 'number') {
      continue;
    }

    scores[question.dim] += answerValue;
  }

  return scores;
}

export function mapDimensionLevels(dimensionScores, config, dimensions) {
  const levelThresholds = config?.scoring?.levelThresholds;

  if (!levelThresholds) {
    throw new Error('Missing scoring.levelThresholds in config');
  }

  const levels = {};

  for (const dimension of dimensions) {
    levels[dimension.id] = findThresholdLevel(dimensionScores[dimension.id], levelThresholds);
  }

  return levels;
}

export function buildUserPattern(dimensionLevels, dimensions, config) {
  const levelToNumber = ensureLevelNumberMap(config);
  const sortedDimensions = [...dimensions].sort((left, right) => left.order - right.order);

  const userPattern = [];
  const userVector = [];

  for (const dimension of sortedDimensions) {
    const level = dimensionLevels[dimension.id];

    if (!REQUIRED_LEVELS.includes(level)) {
      throw new Error(`Invalid level for dimension ${dimension.id}`);
    }

    userPattern.push(level);
    userVector.push(levelToNumber[level]);
  }

  return {
    userPattern: userPattern.join(','),
    userVector,
  };
}

export function parseTypePattern(pattern, config) {
  const levelToNumber = ensureLevelNumberMap(config);
  const parts = String(pattern)
    .split(',')
    .map((part) => part.trim());

  if (parts.length !== 15) {
    throw new Error(`Pattern length must be 15, received ${parts.length}`);
  }

  const vector = parts.map((level) => {
    if (!REQUIRED_LEVELS.includes(level)) {
      throw new Error(`Unsupported pattern level: ${level}`);
    }

    return levelToNumber[level];
  });

  return {
    pattern: parts.join(','),
    vector,
  };
}

export function calculateManhattanDistance(leftVector, rightVector) {
  if (leftVector.length !== rightVector.length) {
    throw new Error('Vector lengths must match for Manhattan distance');
  }

  return leftVector.reduce(
    (total, value, index) => total + Math.abs(value - rightVector[index]),
    0,
  );
}

export function matchPersonalityType(userVector, types, config) {
  let bestMatch = null;
  const candidates = [];

  for (const type of types) {
    const parsedPattern = parseTypePattern(type.pattern, config);
    const distance = calculateManhattanDistance(userVector, parsedPattern.vector);
    const candidate = {
      code: type.code,
      distance,
      pattern: parsedPattern.pattern,
    };

    candidates.push(candidate);

    if (!bestMatch || distance < bestMatch.distance) {
      bestMatch = {
        type,
        distance,
        pattern: parsedPattern.pattern,
      };
    }
  }

  if (!bestMatch) {
    throw new Error('No personality types available for matching');
  }

  return {
    matchedType: bestMatch.type,
    matchMeta: {
      distance: bestMatch.distance,
      matchedPattern: bestMatch.pattern,
      candidates,
    },
  };
}

export function buildAssessmentResult({ answers, questions, dimensions, types, config }) {
  const dimensionScores = calculateDimensionScores(answers, questions, dimensions);
  const dimensionLevels = mapDimensionLevels(dimensionScores, config, dimensions);
  const { userPattern, userVector } = buildUserPattern(dimensionLevels, dimensions, config);
  const { matchedType, matchMeta } = matchPersonalityType(userVector, types, config);

  return {
    dimensionScores,
    dimensionLevels,
    matchedType,
    matchMeta: {
      ...matchMeta,
      userPattern,
      userVector,
    },
  };
}

export function buildDebugAssessmentResult({ types, dimensions, config, preferredCode = 'WEAVER' }) {
  const matchedType =
    types.find((type) => type.code === preferredCode) ??
    types[0];

  if (!matchedType) {
    throw new Error('No personality types available for debug result');
  }

  const { pattern, vector } = parseTypePattern(matchedType.pattern, config);
  const sortedDimensions = [...dimensions].sort((left, right) => left.order - right.order);
  const dimensionLevels = {};
  const dimensionScores = {};

  sortedDimensions.forEach((dimension, index) => {
    const level = pattern.split(',')[index];
    dimensionLevels[dimension.id] = level;
    dimensionScores[dimension.id] = findRepresentativeScore(level, config);
  });

  return {
    dimensionScores,
    dimensionLevels,
    matchedType,
    matchMeta: {
      distance: 0,
      matchedPattern: pattern,
      userPattern: pattern,
      userVector: vector,
      candidates: types.map((type) => ({
        code: type.code,
        distance: type.code === matchedType.code ? 0 : null,
        pattern: type.pattern,
      })),
    },
  };
}
