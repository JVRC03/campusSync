const mongoose = require('mongoose');

const EmployeeSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },   // ✅ prevents duplicates
  password: String,
  count: { type: Number, default: 0 },

  events: [
    {
      name: String,
      desc: String,
      awards: String,
      link: String
    }
  ]
}, {
  collection: "campussyncdbs"
});

module.exports = mongoose.model("Employee", EmployeeSchema);