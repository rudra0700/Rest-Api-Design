const Product = require("../model/index");
const getAllProducts = async (req, res) => {
  // const query = req.query
  const { company, name, sort, select } = req.query;

  const queryObject = {};
  if (company) {
    queryObject.company = company;
  }

  if (name) {
    queryObject.name = { $regex: name, $options: "i" };
  }

  let apiData = Product.find(queryObject);

  if (sort) {
    let sortFix = sort.replace(",", " ");
    apiData = apiData.sort(sortFix)
  }
  
  if (select){
    let selectFix = select.split(",").join(" ");
    apiData = apiData.select(selectFix)
  }

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 3;

  const skip = (page - 1) * limit;
  apiData = apiData.skip(skip).limit(limit)


  console.log(queryObject);
  const data = await apiData
  //   const data = await Product.find({company: "apple", name: "ipad pro 11"}); // should exactly match
  res.status(200).json({ data, total: data.length });
};

const getAllProductsTesting = async (req, res) => {
  res.status(200).json({ msg: "I am getAllProductsTesting" });
};

module.exports = { getAllProducts, getAllProductsTesting };
