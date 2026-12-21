import type { Account, Learner } from "@tl/data";
import { kioskPlatform, kioskStatus, lockToApp, unlock, type KioskStatus } from "@tl/kiosk";
import { Button, Card, More, Notice } from "@tl/ui";
import { speak, voiceStatus } from "@tl/voice";
import { useCallback, useEffect, useState } from "react";
import { Picture, PictureGrid } from "../../components/PictureGrid";
import { addDeviceLearner, deviceLearners, isSharedTablet, PICTURES, removeDeviceLearner, setSharedTablet, useServices, type DeviceLearner } from "../../platform";
import { useLoad } from "./use-load";

/** One tablet for several learners: their names and pictures, keeping the tablet on this app, and its reading voice. */
export function SharedTablet({ me, onBack }: { me: Account; onBack: () => void }) {
  const { store } = useServices();
  const [data, reload] = useLoad(async () => ({ learners: await store.as(me).learners(), here: await deviceLearners(store.kv), shared: await isSharedTablet(store.kv) }), [store, me]);
  const [kiosk, setKiosk] = useState<KioskStatus | null>(null), [shared, setShared] = useState<boolean>(); // shown at once, while it saves
  const look = useCallback(() => { void kioskStatus().then(setKiosk); }, []);
  // Android asks the adult before pinning, and iPads lock outside the app, so what's shown is checked again and again.
  useEffect(() => { look(); if (kioskPlatform() === "web") return; const t = setInterval(look, 2000); return () => clearInterval(t); }, [look]);
  if (!data || !kiosk) return <Card><p role="status">Getting ready…</p></Card>;
  const mine = new Set(data.learners.map(L => L.id)), others = data.here.filter(l => !mine.has(l.learnerId));
  return (<>
    <div className="tl-row"><Button variant="quiet" onClick={onBack}>Back</Button></div>
    <h1>Shared tablet</h1>
    <Card>
      <h2>Several learners use this tablet</h2>
      <label className="consent"><input type="checkbox" checked={shared ?? data.shared} disabled={kiosk.shared} onChange={e => { setShared(e.target.checked); void setSharedTablet(store.kv, e.target.checked); }} /><span>Open on the learners' names</span></label>
      <p className="tl-muted">{kiosk.shared ? "Your school's device management set this." : "When a learner presses I'm done, the names come back for the next learner."}</p>
    </Card>
    <Card>
      <h2>Learners on this tablet</h2>
      <p>Each learner needs three pictures, in order, to open their own space.</p>
      {others.length ? <Notice tone="warn"><p>Another adult set up {others.map(l => l.nickname).join(", ")}. This tablet keeps records only for the adult who signed in last, so {others.length === 1 ? "this learner" : "these learners"} can't open their space until that adult signs in again. It works best when one adult sets up everyone.</p></Notice> : null}
      <ul className="tl-stack" style={{ listStyle: "none", padding: 0 }}>{data.learners.map(L => <LearnerRow key={L.id} me={me} learner={L} here={data.here.find(l => l.learnerId === L.id)} changed={reload} />)}</ul>
    </Card>
    <KeepOnApp kiosk={kiosk} look={look} />
    <Voice />
  </>);
}

function LearnerRow({ me, learner: L, here, changed }: { me: Account; learner: Learner; here: DeviceLearner | undefined; changed: () => void }) {
  const { store } = useServices();
  const [pics, setPics] = useState<number[] | null>(null), [chosen, setChosen] = useState<number[]>([]);
  const pick = async (i: number) => {
    const next = [...(pics ?? []), i];
    if (next.length < 3) return setPics(next);
    await addDeviceLearner(store.kv, { learnerId: L.id, nickname: L.nickname, adultId: me.id }, next);
    setPics(null); setChosen(next); changed();
  };
  const remove = async () => { await removeDeviceLearner(store.kv, L.id); setChosen([]); changed(); };
  // Set up by another adult who can also see this learner: choosing again makes this adult the one who sends their work.
  return (
    <li>
      <div className="tl-row">
        <b>{L.nickname}</b><span className="tl-muted">{here ? "Ready" : "No pictures yet"}</span>
        {pics ? null : <Button onClick={() => { setChosen([]); setPics([]); }} aria-label={`${here ? "Change" : "Choose"} ${L.nickname}'s pictures`}>{here ? "Change pictures" : "Choose pictures"}</Button>}
        {here && !pics ? <Button variant="quiet" onClick={() => void remove()} aria-label={`Take ${L.nickname} off this tablet`}>Take off this tablet</Button> : null}
      </div>
      <p role="status" aria-live="polite">{pics?.length ? `${pics.length} of 3 chosen.` : chosen.length ? `${L.nickname}'s pictures are ${chosen.map(n => PICTURES[n]!).join(", then ")}. Help them remember.` : ""}</p>
      {chosen.length ? <p aria-hidden="true" style={{ fontSize: "2rem", margin: 0 }}>{chosen.map((n, i) => <Picture key={i} index={n} />)}</p> : null}
      {pics ? <><PictureGrid pick={pick} /><div className="tl-row">{pics.length ? <Button small variant="quiet" onClick={() => setPics([])}>Start again</Button> : null}<Button small variant="quiet" onClick={() => setPics(null)}>Cancel</Button></div></> : null}
    </li>);
}

function KeepOnApp({ kiosk, look }: { kiosk: KioskStatus; look: () => void }) {
  const [problem, setProblem] = useState("");
  const on = kioskPlatform(), change = (run: () => Promise<void>) => { setProblem(""); void run().then(look, (e: Error) => { setProblem(e.message); look(); }); };
  return (
    <Card>
      <h2>Keep this tablet on 2to.iQ</h2>
      <p role="status">{on === "web" ? "This works in the Android and iPad apps. In a browser, use the tablet's own settings."
        : kiosk.mode === "locked" ? "Locked: only 2to.iQ opens on this tablet." : kiosk.mode === "pinned" ? "Pinned: 2to.iQ stays on screen until someone unpins it." : "Not locked: a learner can leave 2to.iQ."}</p>
      {on === "android" || kiosk.allowed ? <div className="tl-row">{kiosk.mode === "off"
        ? <Button variant="primary" onClick={() => change(lockToApp)}>Keep on 2to.iQ</Button>
        : <Button onClick={() => change(unlock)}>Let people leave 2to.iQ</Button>}</div> : null}
      {on === "android" && !kiosk.allowed ? <More label="How pinning works">Android asks you to agree. To leave, hold <b>Back</b> and <b>Overview</b> together, or swipe up and hold. To stop learners leaving, turn on "Ask for PIN before unpinning" in the tablet's security settings.</More> : null}
      {on === "ios" && !kiosk.allowed ? <ol>
        <li>In the iPad's Settings, open <b>Accessibility</b>, then <b>Guided Access</b>, and turn it on. Choose a passcode.</li>
        <li>Come back to 2to.iQ and press the top button (or the Home button) three times.</li>
        <li>Press <b>Start</b>. To leave, press three times again and type the passcode.</li>
      </ol> : null}
      {problem ? <p className="tl-error" role="alert">{problem}</p> : null}
    </Card>);
}

function Voice() {
  const [v] = useLoad(async () => ({ now: await voiceStatus() }), []);
  const now = v?.now;
  return (
    <Card>
      <h2>Reading voice</h2>
      <p role="status">{!v ? "Checking…" : !now ? "Press the button to hear it." : now.ready === "no" ? "This tablet has no English voice, so only recorded lines are read aloud. In the tablet's settings, search for text-to-speech and install English."
        : now.ready === "online" ? "The English voice needs the internet. To use it offline, search for text-to-speech in the tablet's settings and download English." : now.southAfrican ? "Ready, with a South African English voice." : "Ready. This tablet has no South African English voice, so another English voice reads."}</p>
      <div className="tl-row"><Button onClick={() => void speak("This is how I sound.")}>Try the voice</Button></div>
    </Card>);
}
