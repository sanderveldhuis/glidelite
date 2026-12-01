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
exports.websocket = websocket;
/**
 * The tag used by the WebSocket server to detect WebSocket endpoints, a registered symbol is used so detection also works
 * when multiple copies of this module are loaded.
 */
const SOCKET_TAG = Symbol.for('glidelite.websocket');
/**
 * Creates a WebSocket endpoint which is served by the WebSocket server.
 * @details the returned WebSocket endpoint has to be exported from a file in the `backend/sockets` directory
 * @param endpoint the WebSocket endpoint
 * @returns the WebSocket endpoint usable for the WebSocket server
 * @details
 * ```js
 * // Import the GlideLite WebSocket layer
 * import { websocket } from 'glidelite/backend';
 *
 * // Construct the WebSocket endpoint
 * const socket = websocket({
 *   path: '/echo',
 *   onConnection: (ws, req) => {
 *     console.log('Client connected');
 *     ws.on('error', console.error);
 *     ws.on('message', (data, isBinary) => {
 *       ws.send(data, { binary: isBinary });
 *     });
 *   }
 * });
 *
 * // Export the WebSocket endpoint
 * export default socket;
 * ```
 */
function websocket(endpoint) {
    return Object.defineProperty({ ...endpoint }, SOCKET_TAG, { value: true });
}
