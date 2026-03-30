const path = require("path");

const moduleName = "UsrQrReaderMobileModule";
const creatioWebAppPath = process.env.CREATIO_WEBAPP_PATH;
const creatioPackageName = process.env.CREATIO_PACKAGE_NAME;

const outputPath = creatioWebAppPath && creatioPackageName
  ? path.resolve(
      creatioWebAppPath,
      "Terrasoft.Configuration",
      "Pkg",
      creatioPackageName,
      "Files",
      "src",
      "mobile",
      moduleName
    )
  : path.resolve(__dirname, "out", "mobile", moduleName);

module.exports = {
  entry: path.resolve(__dirname, "src", "index.ts"),
  output: {
    path: outputPath,
    filename: "main.js"
  },
  resolve: {
    extensions: [".ts", ".js"]
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: "ts-loader",
        exclude: /node_modules/
      }
    ]
  }
};
