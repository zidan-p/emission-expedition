
/**
 * 
 * some issue wiht NVM, using this workaround
 * @link https://github.com/Unitech/pm2/issues/2808#issuecomment-915588003
 */
module.exports = {
  apps: [{
    name: "admin-v4.fixransomware.com",
    script: "./packages/server/dist/index.js",
    env: {
      NODE_ENV: "production" // let the app load another env
    }
  }]
}