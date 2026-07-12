const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema({
  name: String,
  desc: String,
  awards: String,
  link: String,
  createdBy: String   // email of creator
}, {
  timestamps: true
});

module.exports = mongoose.model("Event", EventSchema);