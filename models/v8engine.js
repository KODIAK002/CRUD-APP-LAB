const mongoose = require('mongoose')

const v8engineSchema = new mongoose.Schema({
    name: String,
    v8: Boolean,
    needEngineSwap: Boolean,
    needInstllation: Boolean,
    hp: Number,
});

const v8Engine = mongoose.model("v8Engine", v8engineSchema);

module.exports = v8Engine;
