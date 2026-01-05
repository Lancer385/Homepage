const common = require("./webpack.common.js");
const { merge } = require("webpack-merge");
module.exports = merge(common, {
  mode: "development",
  devtool: "eval-source-map",
  devServer: {
    watchFiles: ["./src/index.html"],
    port: 8080,
    open: {
      app: {
        name: "/usr/bin/google-chrome-stable"
      },
    },
  },
});