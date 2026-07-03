class RiskManager {
  constructor(config = {}) {
    this.config = config;
  }

  assess(position = {}, signal = {}) {
    return {
      allowed: true,
      reason: 'Risk policy placeholder',
      position,
      signal,
    };
  }
}

module.exports = RiskManager;
