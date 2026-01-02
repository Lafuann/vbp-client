/** @type {import('next').NextConfig} */

const { parsed } = require('dotenv').config()
const webpack = require('webpack')

module.exports = {
  webpack: config => {
    config.plugins.push(new webpack.EnvironmentPlugin(parsed))
    return config
  },
  images: {
    domains: [
      'dev-api.villabaliparadise.com',
      'dash.villabaliparadise.com',
      'villabaliparadise.com',
    ],
  },
  env: {
    base_url: process.env.BASE_API_URL,
    midtrans_client_key: process.env.MIDTRANS_CLIENT_KEY,
    midtrans_is_prod: process.env.MIDTRANS_IS_PROD,
    recaptcha_site_key: process.env.RECAPTCHA_SITE_KEY,
  },
}
