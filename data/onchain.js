class OnchainData {
  constructor(config = {}) {
    this.config = config;
  }

  async fetch() {
    return {
      timestamp: new Date().toISOString(),
      onchain: 'placeholder',
    };
  }
}

module.exports = OnchainData;
