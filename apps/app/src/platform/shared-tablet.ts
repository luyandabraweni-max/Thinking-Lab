import type { Kv } from "@tl/data";
import { kioskStatus, lockToApp } from "@tl/kiosk";

// A tablet several learners use (PRD FR-1.4): the app opens on their names, and returns there when one of them is done.
// An adult turns it on (team module, SharedTablet), or the school's device management does.
const KEY = "shared-tablet";
export async function isSharedTablet(kv: Kv) { return (await kv.getMeta(KEY)) === "on" || (await kioskStatus()).shared; }
export async function setSharedTablet(kv: Kv, on: boolean) { await kv.setMeta(KEY, on ? "on" : "off"); }

/** When the app opens: whether this is a shared tablet. Locks to the app only where that asks nobody anything. */
export async function openSharedTablet(kv: Kv) {
  const shared = await isSharedTablet(kv), k = await kioskStatus();
  if (shared && k.allowed && k.mode === "off") await lockToApp().catch(() => {});
  return shared;
}
