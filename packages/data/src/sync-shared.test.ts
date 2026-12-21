import { expect, it } from "vitest";
import { DEMO, LocalStore, MemoryKv, seedDemo, sync, type Transport } from ".";

// A shared tablet: the parent set the learner up, and an adult who isn't on the learner's team signs in next.
async function tablet() {
  const store = new LocalStore(new MemoryKv());
  await seedDemo(store);
  const space = await store.learnerSpace((await store.account(DEMO.parent))!, DEMO.kid);
  for (const e of await store.kv.outbox()) await store.kv.dequeue([e.id]);
  await space.reportConcern("talk board");
  await space.reply("Hello");
  let user = "";
  const arrived: string[] = [];
  const server: Transport = {
    push: async batch => user === DEMO.parent ? (arrived.push(...batch.map(e => e.table)), { applied: batch.map(e => e.id), rejected: [] })
      : { applied: [], rejected: batch.map(e => ({ id: e.id, reason: "Not allowed" })) },
    pull: async () => ({ changes: {}, cursor: "1" })
  };
  return { store, arrived, as: (id: string) => { user = id; return sync(store, server, id); } };
}

it("keeps a learner's work, and 'I feel unsafe', until the adult who set them up signs in", async () => {
  const t = await tablet();
  expect(await t.as("someone-else")).toMatchObject({ sent: 0, rejected: [] });
  expect(await t.store.kv.outbox()).toHaveLength(2);
  await t.as(DEMO.parent);
  expect(t.arrived).toEqual(["concerns", "messages"]);
  expect(await t.store.kv.outbox()).toEqual([]);
});
it("still drops an adult's own refused change, and learner work refused to the adult who set them up", async () => {
  const t = await tablet();
  const adult = (await t.store.account(DEMO.parent))!;
  await t.store.write("accounts", adult);
  await t.as("someone-else");
  expect((await t.store.kv.outbox()).every(e => e.by === DEMO.parent)).toBe(true);
  const refuse: Transport = { push: async b => ({ applied: [], rejected: b.map(e => ({ id: e.id, reason: "Consent withdrawn" })) }), pull: async () => ({ changes: {}, cursor: "1" }) };
  expect((await sync(t.store, refuse, DEMO.parent)).rejected).toHaveLength(2);
  expect(await t.store.kv.outbox()).toEqual([]);
});
