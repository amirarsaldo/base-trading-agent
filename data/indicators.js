function computeIndicators(data = {}) {
  return {
    price: data.price || 0,
    trend: 'neutral',
  };
}

module.exports = { computeIndicators };
