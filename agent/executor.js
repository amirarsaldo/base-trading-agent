class Executor {
  constructor(config = {}) {
    this.config = config;
  }

  async execute(order = {}) {
    return {
      executed: false,
      order,
      note: 'Execution placeholder',
    };
  }
}

module.exports = Executor;
