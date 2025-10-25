const mongoose = require('mongoose')

const v6engineSchema = new mongoose.Schema({
    name: String,
    v6: Boolean,
    needEngineSwap: Boolean,
    needInstllation: Boolean,
    hp: Number,
});

const v6Engine = mongoose.model("v6Engine", v6engineSchema);

module.exports = v6Engine;

