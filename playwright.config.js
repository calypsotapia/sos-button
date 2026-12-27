module.exports = {
  testDir: 'tests',
  testMatch: '*.spec.js',
  timeout: 90000,
  use: {
    baseURL: 'http://localhost:8080',
    viewport: { width: 390, height: 844 },
    geolocation: { latitude: 36.0571, longitude: -112.1431, accuracy: 12 },
    permissions: ['geolocation', 'microphone'],
    launchOptions: {
      executablePath: process.env.CHROMIUM_PATH || undefined,
      args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream']
    }
  },
  webServer: { command: 'python3 -m http.server 8080 --directory docs', port: 8080, reuseExistingServer: true }
};
