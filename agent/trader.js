class Trader {
  constructor(config = {}) {
    this.config = config;
  }

  async run(signal = {}) {
    return {
      status: 'initialized',
      signal,
      config: this.config,
    };
  }
}

module.exports = Trader;
