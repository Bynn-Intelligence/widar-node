/**
 * The widar API from TypeScript and JavaScript: one method per operation,
 * typed errors, retries with idempotency keys, files sent as they are, and
 * uploads.
 *
 *     import { Widar } from "@widar.com/sdk";
 *     const widar = new Widar(); // reads WIDAR_API_KEY
 *     const marked = await widar.markFile("photo.png", { system: "sys_..." });
 *     console.log(marked.headers["widar-mark-id"]);
 */

import { Core, type ClientOptions } from "./core.js";
import { RESOURCES, type Resources } from "./resources.js";

export * from "./core.js";
export * from "./errors.js";
export * from "./resources.js";
export { OPERATIONS, type OperationId } from "./operations.js";
export { VERSION } from "./version.js";

export interface Widar extends Resources {}

/** A client of the widar API. Every option is optional: the key falls back to `WIDAR_API_KEY`. */
export class Widar extends Core {
  constructor(options: ClientOptions = {}) {
    super(options);
    for (const [name, Kind] of Object.entries(RESOURCES)) {
      Object.defineProperty(this, name, { value: new Kind(this), enumerable: true });
    }
  }
}

export default Widar;
