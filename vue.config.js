const { defineConfig } = require('@vue/cli-service')
module.exports = {
  devServer: {
    port: 8080
  },
  chainWebpack: (config) => {
    config
      .plugin('html')
      .tap((args) => {
        args[0].title = '超课堂官方网站';
        return args;
      });
  },
  transpileDependencies: true
}