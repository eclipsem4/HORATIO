// Microsoft Store (MSIX/APPX) build. The three identity values come from Partner Center
// (Product management > Product identity) and are passed in as environment variables.
const base = require('./package.json').build;
module.exports = Object.assign({}, base, {
  win: { icon: 'build/icon.ico', target: [{ target: 'appx', arch: ['x64', 'arm64'] }] },
  appx: {
    applicationId: 'Horatio',
    displayName: process.env.STORE_DISPLAY_NAME || 'Horatio Photo Studio',
    identityName: process.env.STORE_IDENTITY_NAME || 'Placeholder.Horatio',
    publisher: process.env.STORE_PUBLISHER || 'CN=00000000-0000-0000-0000-000000000000',
    publisherDisplayName: process.env.STORE_PUBLISHER_NAME || 'Horatio',
    backgroundColor: '#09090a',
    languages: ['en-US']
  },
  artifactName: 'Horatio-Store-${version}-${arch}.${ext}'
});
