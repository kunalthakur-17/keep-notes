const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const KeepSchema = new Schema(
  {
    title: {
      type: String,
     
    },
    content: {
      type: String,
     
    },
    pinned: {
      type: Boolean,
      default: false,
    },
    color: {
      type: String,
      default: "#ffffff",
    },
  },
  { timestamps: true }
);

const Keep = mongoose.model("Keep", KeepSchema);

module.exports = Keep;
