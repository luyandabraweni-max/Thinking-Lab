import { DEMO, LocalStore, MemoryKv, seedDemo } from "@tl/data";
import type { KioskStatus } from "@tl/kiosk";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { App } from "./App";
import { createServices } from "./platform";

const kiosk = vi.hoisted(() => ({ on: "web", status: { mode: "off", allowed: false, shared: false } as KioskStatus, lock: vi.fn(async () => {}), unlock: vi.fn(async () => {}) }));
vi.mock("@tl/kiosk", () => ({ kioskPlatform: () => kiosk.on, kioskStatus: async () => kiosk.status, lockToApp: kiosk.lock, unlock: kiosk.unlock }));

let store: LocalStore;
const open = async () => { const services = await createServices({} as ImportMetaEnv, store); render(<App services={services} />); return userEvent.setup(); };
beforeEach(async () => {
  Object.assign(kiosk, { on: "web", status: { mode: "off", allowed: false, shared: false } }); kiosk.lock.mockClear(); kiosk.unlock.mockClear();
  store = new LocalStore(new MemoryKv()); await seedDemo(store);
});
afterEach(cleanup);
const toTablet = async (user: Awaited<ReturnType<typeof open>>) => {
  await user.click(await screen.findByRole("button", { name: "Demo parent" }));
  await user.click(await screen.findByRole("button", { name: "Shared tablet" }));
  await screen.findByRole("heading", { name: "Shared tablet" });
};
const pictures = async (user: Awaited<ReturnType<typeof open>>, names: string[]) => { for (const n of names) await user.click(screen.getByRole("button", { name: n })); };

it("sets up several learners without signing out, then opens on their names and comes back to them", async () => {
  const user = await open();
  await toTablet(user);
  await user.click(screen.getByRole("checkbox", { name: "Open on the learners' names" }));
  await user.click(screen.getByRole("button", { name: "Choose Brave Meerkat's pictures" }));
  await pictures(user, ["lion", "star", "moon"]);
  expect(await screen.findByText(/pictures are lion, then star, then moon/)).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Choose Quiet River's pictures" }));
  await pictures(user, ["tree", "zebra", "moon"]);
  await user.click(await screen.findByRole("button", { name: "Sign out" }));
  expect(await screen.findByRole("heading", { name: "Who is learning?" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Quiet River" })).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Brave Meerkat" }));
  await pictures(user, ["lion", "star", "moon"]);
  await user.click(await screen.findByRole("button", { name: "Skip" }));
  await user.click(await screen.findByRole("button", { name: "I'm done" }));
  expect(await screen.findByRole("heading", { name: "Who is learning?" })).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Grown-ups" })); // an adult can always get in
  expect(await screen.findByRole("heading", { name: "Grown-ups" })).toBeInTheDocument();
});
it("takes a learner off the tablet, and warns when another adult's learners can't open", async () => {
  await store.kv.setMeta("device-learners", JSON.stringify([{ learnerId: DEMO.kid, nickname: "Brave Meerkat", adultId: DEMO.parent, hash: "x" }, { learnerId: "other", nickname: "Kind Fox", adultId: "teacher-2", hash: "x" }]));
  const user = await open();
  await toTablet(user);
  expect(screen.getByText(/Another adult set up Kind Fox/)).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Take Brave Meerkat off this tablet" }));
  expect(await screen.findByRole("button", { name: "Choose Brave Meerkat's pictures" })).toBeInTheDocument();
});
it("follows the school's device management: opens on the names and locks itself", async () => {
  Object.assign(kiosk, { on: "android", status: { mode: "off", allowed: true, shared: true } });
  const user = await open();
  expect(await screen.findByRole("heading", { name: "Who is learning?" })).toBeInTheDocument();
  expect(kiosk.lock).toHaveBeenCalledOnce();
  await user.click(screen.getByRole("button", { name: "Back" })); // nobody is set up yet
  await toTablet(user);
  expect(screen.getByRole("checkbox", { name: "Open on the learners' names" })).toBeDisabled();
});
it("never pops up Android's pinning question by itself, but an adult can start and stop it", async () => {
  Object.assign(kiosk, { on: "android" }); await store.kv.setMeta("shared-tablet", "on");
  const user = await open();
  await user.click(await screen.findByRole("button", { name: "Back" }));
  await toTablet(user);
  expect(kiosk.lock).not.toHaveBeenCalled();
  kiosk.status = { mode: "pinned", allowed: false, shared: false };
  await user.click(screen.getByRole("button", { name: "Keep on 2to.iQ" }));
  await user.click(await screen.findByRole("button", { name: "Let people leave 2to.iQ" }));
  expect(kiosk.unlock).toHaveBeenCalledOnce();
});
it("tells an adult how to start Guided Access on an iPad", async () => {
  kiosk.on = "ios";
  const user = await open();
  await toTablet(user);
  expect(screen.getByText("Guided Access")).toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "Keep on 2to.iQ" })).toBeNull();
});
