const Student = require("../models/Student");
exports.list = async (req, res) => {
  const students = await Student.find();
  res.json(students);
};
