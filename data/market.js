class MarketData {
  constructor(config = {}) {
    this.config = config;
  }

  async fetch() {
    return {
      timestamp: new Date().toISOString(),
      market: 'placeholder',
    };
  }
}

module.exports = MarketData;
