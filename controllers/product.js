const Product = require("../models/product");
exports.getAddProduct = (req, res, next) => {
  res.render("add-product", {
    pageTitle: "Add Product",
    path: "/admin/add-product",
    formsCSS: true,
    productCSS: true,
    activeAddProduct: true,
  });
};

exports.postAddProduct = (req, res, next) => {
  const product = new Product(req.body.title);
  product.save();
  res.redirect("/");
};

exports.getProdcuts = (req, res, next) => {
  const products = Product.fetchAll((products) => {
    res.render("shop", {
      prods: products,
      pageTitle: "Shop",
      path: "/",
      hasProducts: products.length > 0,
      activeShop: true,
      productCSS: true,
    });
  });
  //   const products = adminData.products;
};

exports.getContactUs = (req, res, next) => {
  res.render("contact-us", {
    pageTitle: "ContactUs",
    path: "/contact-us",
    formsCSS: true,
    productCSS: true,
    activeAddProduct: true,
  });
};

exports.postContactUs = (req, res, next) => {
  console.log(req.body);
  //   res.redirect('/');
};
