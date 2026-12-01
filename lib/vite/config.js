"use strict";
/**
 * MIT License
 *
 * Copyright (c) 2025 Sander Veldhuis
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.

 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.glConfig = void 0;
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const vite_1 = require("vite");
/**
 * Loads the GlideLite configuration.
 * @returns the GlideLite configuration
 */
function loadConfig() {
    // Search for the glconfig.json file in an upwards lookup
    let glconfigJson;
    for (let dir = __dirname;; dir = (0, node_path_1.dirname)(dir)) {
        // Search for the glconfig.json in the directory
        if ((0, node_fs_1.readdirSync)(dir).includes('glconfig.json')) {
            glconfigJson = (0, node_path_1.join)(dir, 'glconfig.json');
            break;
        }
        // Stop if the root directory is reached
        if (dir === (0, node_path_1.dirname)(dir)) {
            throw new Error('No glconfig.json file available');
        }
    }
    // Read and parse the glconfig.json file
    return JSON.parse((0, node_fs_1.readFileSync)(glconfigJson).toString());
}
/**
 * Loads the API port from the GlideLite configuration or returns the default.
 * @returns the API port
 */
function loadApiPort() {
    const glconfig = loadConfig();
    if ('ports' in glconfig && typeof glconfig.ports === 'object' && glconfig.ports !== null && 'api' in glconfig.ports && typeof glconfig.ports.api === 'number') {
        return glconfig.ports.api;
    }
    else {
        return 9002;
    }
}
/**
 * Loads the WebSocket port from the GlideLite configuration or returns the default.
 * @returns the WebSocket port
 */
function loadWsPort() {
    const glconfig = loadConfig();
    if ('ports' in glconfig && typeof glconfig.ports === 'object' && glconfig.ports !== null && 'websocket' in glconfig.ports && typeof glconfig.ports.websocket === 'number') {
        return glconfig.ports.websocket;
    }
    else {
        return 9003;
    }
}
/*
 * Custom logger that suppresses proxy errors to prevent flooding the console.
 * This error is expected when:
 *   - the API server is (re)starting
 *   - the WebSocket server is (re)starting
 */
const logger = (0, vite_1.createLogger)();
const loggerError = logger.error; /* eslint-disable-line @typescript-eslint/unbound-method */
logger.error = (msg, options) => {
    if ((msg.includes('http proxy error') && msg.includes('ECONNREFUSED')) ||
        (msg.includes('ws proxy error') && (msg.includes('ECONNREFUSED') || msg.includes('ECONNRESET')))) {
        return;
    }
    loggerError(msg, options);
};
/**
 * GlideLite configuration for Vite.
 */
exports.glConfig = (0, vite_1.defineConfig)({
    customLogger: logger,
    server: {
        proxy: {
            '/api': {
                target: `http://localhost:${String(loadApiPort())}`,
                rewrite: path => path.replace(/^\/api/, '')
            },
            '/ws': {
                target: `http://localhost:${String(loadWsPort())}`,
                ws: true,
                rewrite: path => path.replace(/^\/ws/, '')
            }
        }
    }
});
