const mongoose = require('mongoose')

const engineSchema = new mongoose.Schema({
    name: String,
    v6: Boolean,
    needEngineSwap: Boolean,
    needInstallation: Boolean,
    hp: Number,
});

const Engine = mongoose.model("Engine", engineSchema);

module.exports = Engine;
