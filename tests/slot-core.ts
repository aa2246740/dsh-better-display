/**
 * Node-side SlotCore for unit tests.
 *
 * Harness 0.3 publishes the slot class only inside the browser client bundle.
 * The package root's Node entry is the empty host `apply`. Tests construct the
 * same class the host loader receives.
 */
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';

interface LoadedSlots {
  SlotCore: new () => {
    register: (options: object, component: unknown) => () => void;
    spec: (key: string) => unknown;
    entriesOfSlot: (key: string) => unknown[];
    subscribe: (key: string, fn: () => void) => () => void;
  };
}

const require = createRequire(import.meta.url);
const file = require.resolve('@deepseek-ai/dsh-client-ui-slots/client');
const previous = globalThis.window;
let captured: LoadedSlots | undefined;
Object.assign(globalThis, {
  window: {
    __ModuleLoader__: {
      load(payload: { factory: (req: (id: string) => never) => LoadedSlots }) {
        captured = payload.factory(() => {
          throw new Error('slot client bundle required an unexpected module');
        });
      },
    },
  },
});
try {
  await import(pathToFileURL(file).href);
} finally {
  if (previous === undefined) delete (globalThis as { window?: unknown }).window;
  else globalThis.window = previous;
}

if (captured === undefined) throw new Error('Harness client bundle did not publish SlotCore');
export const SlotCore = captured.SlotCore;
