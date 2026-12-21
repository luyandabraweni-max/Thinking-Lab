import { Capacitor, registerPlugin } from "@capacitor/core";

// Keeping a shared tablet on this app (Platform PRD v1.2, FR-1.4). The native side is in ../android and ../ios;
// a school's set-up steps are in docs/shared-tablets.md. In a browser there is nothing to lock, and it says so.

export interface KioskStatus {
  /**
   * off: people can leave the app. pinned: Android asked first, and holding Back and Overview leaves the app.
   * locked: only this app opens (a managed tablet, or iOS Guided Access).
   */
  mode: "off" | "pinned" | "locked";
  /** The school's device management lets the app lock itself, without asking anyone. */
  allowed: boolean;
  /** The school's device management says this is a shared tablet. */
  shared: boolean;
}
interface KioskPlugin { status(): Promise<KioskStatus>; start(): Promise<void>; stop(): Promise<void> }
const plugin = registerPlugin<KioskPlugin>("Kiosk");
const OFF: KioskStatus = { mode: "off", allowed: false, shared: false };

export const kioskPlatform = () => Capacitor.getPlatform() as "web" | "android" | "ios";
export async function kioskStatus(): Promise<KioskStatus> {
  if (!Capacitor.isNativePlatform()) return OFF;
  try { return await plugin.status(); } catch { return OFF; }
}
/** Android: locks, or asks to pin the app. iOS: works only where device management allows it; otherwise an adult starts Guided Access. */
export async function lockToApp() { await plugin.start(); }
export async function unlock() { await plugin.stop(); }
