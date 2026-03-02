module.exports = {
  evaluate: async (student) => ({ score: student?.riskScore || 0 }),
};
