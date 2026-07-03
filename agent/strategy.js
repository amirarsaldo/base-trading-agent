class Strategy {
  constructor(config = {}) {
    this.config = config;
  }

  evaluate(marketData = {}) {
    return {
      action: 'hold',
      reason: 'Strategy placeholder',
      marketData,
    };
  }
}

module.exports = Strategy;
