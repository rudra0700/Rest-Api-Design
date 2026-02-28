const express = require("express");
const { getAllProductsTesting, getAllProducts } = require("../controllers");
const router = express.Router();

router.route("/").get(getAllProducts);
router.route("/testing").get(getAllProductsTesting);

module.exports = router;