const express = require("express");
const router = express.Router();

const popularRoute = require("./popular");
const searchRoute = require("./search");

router.use("/", popularRoute);
router.use("/", searchRoute);

module.exports = router;
