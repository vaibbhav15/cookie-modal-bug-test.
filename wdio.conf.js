exports.config = {
    runner: 'local',
    specs: [
        './test/integration/**/*.spec.ts'
    ],
    exclude: [],
    maxInstances: 1,
    capabilities: [{
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: [
                '--headless',
                '--no-sandbox',
                '--disable-dev-shm-usage',
                '--disable-gpu',
                '--window-size=1920,1080'
            ]
        }
    }],
    logLevel: 'warn',
    bail: 0,
    baseUrl: 'http://localhost',
    waitforTimeout: 5000,
    connectionRetryTimeout: 60000,
    connectionRetryCount: 1,
    framework: 'mocha',
    specFileRetries: 1,
    specFileRetriesDelay: 0,
    specFileRetriesDeferred: false,
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 30000
    },
    
    // Setup for TypeScript
    autoCompileOpts: {
        autoCompile: true,
        tsNodeOpts: {
            transpileOnly: true,
            project: './tsconfig.json'
        }
    },

    onPrepare: function (config, capabilities) {
        console.log('🚀 Starting WebdriverIO tests...');
    },
    
    onComplete: function(exitCode, config, capabilities, results) {
        console.log('🏁 WebdriverIO tests completed!');
    }
};