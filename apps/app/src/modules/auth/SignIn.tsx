import { DEMO, type Account } from "@tl/data";
import { Button, Card, Field, More, Notice, Wordmark } from "@tl/ui";
import { useEffect, useState, type ReactNode } from "react";
import { PrivacyNotice } from "../privacy";
import { checkPassword, checkPictures, DEMO_CODE, deviceLearners, PASSWORD_RULE, PICTURES, useServices, type DeviceLearner } from "../../platform";
import { Entrance, FrontDoor } from "../welcome";

type Door = "guardian" | "specialist";
type Step = { at: "doors" } | { at: "adults" } | { at: "privacy"; from: "doors" | "adults" } | { at: "adult"; door: Door } | { at: "code"; door: Door; email: string } | { at: "register"; door: Door | null } | { at: "learners" } | { at: "pictures"; learner: DeviceLearner };

const DOOR_TEXT: Record<Door, [string, string]> = {
  guardian: ["Parents and guardians", "See how your child is doing, talk with their teachers and therapists, and keep track of medicines."],
  specialist: ["Specialists and teachers", "Follow your learners, set support goals, keep notes and talk with families."]
};

/** Signed out: the shared front door, the learner entrance (who is learning, picture password) and the adult route.
 *  textSize: the text-size control, shown on the front door and the learner entrance. onFrame tells the shell whether
 *  this screen is full-screen (front door, entrance), so it can step its own top bar aside. */
export function SignIn({ onAdult, onLearner, registering, textSize, onFrame }: {
  onAdult: (a: Account) => void; onLearner: (l: DeviceLearner) => void; registering?: boolean; textSize?: ReactNode; onFrame?: (full: boolean) => void;
}) {
  const { mode, store } = useServices();
  const [step, setStep] = useState<Step>(registering ? { at: "register", door: null } : { at: "doors" });
  const [learners, setLearners] = useState<DeviceLearner[]>([]);
  useEffect(() => { void deviceLearners(store.kv).then(setLearners); }, [store, step]);
  const full = step.at === "doors" || step.at === "learners" || step.at === "pictures";
  useEffect(() => { onFrame?.(full); }, [full, onFrame]);
  useEffect(() => { window.scrollTo?.(0, 0); }, [step.at]);

  if (step.at === "adult" || step.at === "code") return <AdultSignIn step={step} setStep={setStep} onAdult={onAdult} />;
  if (step.at === "register") return <Register door={step.door} onDone={onAdult} onBack={() => setStep({ at: "adults" })} />;
  if (step.at === "privacy") return (
    <Card>
      <h1>Privacy: how we look after your information</h1>
      <PrivacyNotice />
      <div className="tl-row"><Button variant="quiet" onClick={() => setStep({ at: step.from })}>Back</Button></div>
    </Card>);
  if (step.at === "learners") return (
    <Entrance textSize={textSize}>
      <Card>
        <h1>Who is learning?</h1>
        {learners.length ? <div className="tl-row">{learners.map(l => <Button key={l.learnerId} onClick={() => setStep({ at: "pictures", learner: l })}>{l.nickname}</Button>)}</div>
          : <p>No learners use this device yet. Grown-ups: sign in, then press <b>Hand over</b> next to the learner's name.</p>}
        <div className="tl-row"><Button variant="quiet" onClick={() => setStep({ at: "doors" })}>Back</Button></div>
      </Card>
    </Entrance>);
  if (step.at === "pictures") return <Entrance textSize={textSize}><PicturePassword learner={step.learner} onOk={() => onLearner(step.learner)} onBack={() => setStep({ at: "learners" })} /></Entrance>;
  if (step.at === "doors") return (
    <FrontDoor textSize={textSize} onLearner={() => setStep({ at: "learners" })} onAdults={() => setStep({ at: "adults" })} onPrivacy={() => setStep({ at: "privacy", from: "doors" })}
      extra={mode === "demo" ? <div className="wl-demo"><DemoAccounts onAdult={onAdult} /></div> : null} />);

  // Parents & Educators: the adult doors, as before.
  const door = (icon: string, tone: string, title: string, text: string, action: ReactNode) => (
    <Card as="div">
      <span className={`tl-tile-icon ${tone}`} aria-hidden="true">{icon}</span>
      <h2>{title}</h2><p className="tl-muted">{text}</p>
      <div className="tl-row" style={{ marginTop: "auto" }}>{action}</div>
    </Card>);
  return (
    <div className="tl-stack" style={{ gap: 24 }}>
      <section className="tl-welcome tl-hero" style={{ alignItems: "flex-start" }}>
        <div className="tl-stack" style={{ gap: 10, flex: 1, minWidth: 240 }}>
          <Wordmark />
          <h1>Parents &amp; Educators</h1>
          <p className="tl-muted">Calm, accessible thinking activities for learners aged 3 to 25, with their families, teachers and therapists.</p>
        </div>
      </section>
      <div className="tl-cards">
        {door("👪", "tl-tile-icon--sun", DOOR_TEXT.guardian[0], DOOR_TEXT.guardian[1], <Button variant="primary" onClick={() => setStep({ at: "adult", door: "guardian" })}>Sign in or register</Button>)}
        {door("🧑‍🏫", "", DOOR_TEXT.specialist[0], DOOR_TEXT.specialist[1], <Button variant="primary" onClick={() => setStep({ at: "adult", door: "specialist" })}>Sign in or register</Button>)}
      </div>
      {mode === "demo" ? <DemoAccounts onAdult={onAdult} /> : null}
      <div className="tl-muted"><More label="School and organisation admins">Your account is set up with us when your organisation joins.</More></div>
      <details className="privacy-box"><summary>Privacy: how we look after your information</summary><PrivacyNotice /></details>
      <div className="tl-row"><Button variant="quiet" onClick={() => setStep({ at: "doors" })}>Back</Button></div>
    </div>
  );
}

function DemoAccounts({ onAdult }: { onAdult: (a: Account) => void }) {
  const { auth } = useServices();
  const demo = (id: string) => void auth.signInDemo(id).then(onAdult);
  return (
    <Notice>
      <div className="tl-stack">
        <p><b>Demo mode.</b> The app isn't connected to its server yet, so everything is made up and stays on this device.</p>
        <div className="tl-row">
          <Button small onClick={() => demo(DEMO.parent)}>Demo parent</Button>
          <Button small onClick={() => demo(DEMO.specialist)}>Demo specialist</Button>
          <Button small onClick={() => demo(DEMO.therapist)}>Demo therapist</Button>
          <Button small onClick={() => demo(DEMO.admin)}>Demo school admin</Button>
        </div>
      </div>
    </Notice>);
}

function AdultSignIn({ step, setStep, onAdult }: { step: Extract<Step, { at: "adult" | "code" }>; setStep: (s: Step) => void; onAdult: (a: Account) => void }) {
  const { auth, mode } = useServices();
  const [email, setEmail] = useState(step.at === "code" ? step.email : ""), [password, setPassword] = useState(""), [code, setCode] = useState(""), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  const attempt = async (fn: () => Promise<void>) => { setBusy(true); setError(""); try { await fn(); } catch (e) { setError((e as Error).message); } finally { setBusy(false); } };
  return (
    <Card>
      <h1>{DOOR_TEXT[step.door][0]}</h1>
      {auth.methods.google && step.at === "adult" ? <>
        <Button variant="primary" disabled={busy} onClick={() => void attempt(() => auth.signInWithGoogle())}>Continue with Google</Button>
        <p className="tl-muted">Google shares only your name and email address with 2to.iQ.</p>
        <p><b>Or use your email</b></p></> : null}
      {step.at === "adult" ? <div className="tl-stack">
        <Field label="Email address" value={email} onChange={setEmail} autoComplete="email" required />
        {auth.methods.password ? <section className="tl-stack" aria-labelledby="siHave">
          <h2 id="siHave">I already have an account</h2>
          <form className="tl-stack" onSubmit={e => { e.preventDefault(); void attempt(async () => { if (!email.trim()) throw new Error("Type your email address first."); const r = await auth.signInWithPassword(email, password); if (r === "new") setStep({ at: "register", door: step.door }); else onAdult(r); }); }}>
            <Field label="Password" type="password" value={password} onChange={setPassword} autoComplete="current-password" />
            <div className="tl-row"><Button type="submit" variant="primary" disabled={busy || !password}>Sign in</Button></div>
          </form>
        </section> : null}
        <section className="tl-stack" aria-labelledby="siNew">
          <h2 id="siNew">I'm new, or I forgot my password</h2>
          <p>Type your email above, then press the button. We'll email you a link: open it <b>on this device</b>, and you can then choose a password.</p>
          <div className="tl-row"><Button variant={auth.methods.password ? undefined : "primary"} disabled={busy} onClick={() => void attempt(async () => { if (!email.trim()) throw new Error("Type your email address first, then press the button again."); await auth.sendEmailCode(email.trim()); setStep({ at: "code", door: step.door, email: email.trim() }); })}>Email me a sign-in link</Button></div>
        </section>
      </div> : <form className="tl-stack" onSubmit={e => { e.preventDefault(); void attempt(async () => { const r = await auth.verifyEmailCode(step.email, code); if (r === "new") setStep({ at: "register", door: step.door }); else onAdult(r); }); }}>
        {mode === "demo" ? <Notice>Demo mode: no email is sent. The code is <b>{DEMO_CODE}</b>.</Notice>
          : <><p>We sent an email to <b>{step.email}</b>. Open it <b>on this device, in this browser</b>, and tap the sign-in link. Use the newest email: each link works once, within an hour.</p>
            <p className="tl-muted">Can't find it? Check your spam folder. The email comes from Supabase, the service that keeps 2to.iQ accounts. You can close this page; the link opens 2to.iQ for you.</p></>}
        <Field label="Code from the email (if it shows one)" value={code} onChange={setCode} autoComplete="one-time-code" required />
        <div className="tl-row"><Button type="submit" variant="primary" disabled={busy || !code.trim()}>Sign in</Button></div>
      </form>}
      {error ? <p className="tl-error" role="alert">{error}</p> : null}
      <div className="tl-row"><Button variant="quiet" onClick={() => setStep({ at: "adults" })}>Back</Button></div>
    </Card>
  );
}

const PROFESSIONS = ["Teacher", "Special-needs educator", "Occupational therapist", "Speech-language therapist", "Educational psychologist", "Physiotherapist", "Care worker", "Other"];
function Register({ door: given, onDone, onBack }: { door: Door | null; onDone: (a: Account) => void; onBack: () => void }) {
  const [door, setDoor] = useState<Door | null>(given);
  if (!door) return (
    <Card>
      <h1>Welcome! Who are you?</h1>
      <div className="tl-row">{(Object.keys(DOOR_TEXT) as Door[]).map(d => <Button key={d} variant="primary" onClick={() => setDoor(d)}>{DOOR_TEXT[d][0]}</Button>)}</div>
    </Card>);
  return <RegisterAs door={door} onDone={onDone} onBack={onBack} />;
}
function RegisterAs({ door, onDone, onBack }: { door: Door; onDone: (a: Account) => void; onBack: () => void }) {
  const { auth } = useServices();
  const [name, setName] = useState(""), [profession, setProfession] = useState(PROFESSIONS[0]!), [password, setPassword] = useState(""), [error, setError] = useState("");
  const save = async () => {
    checkPassword(password); // before anything is saved, so a short password doesn't leave a half-made account
    const me = await auth.register(name, door === "guardian" ? "guardian" : profession === "Teacher" ? "teacher" : "specialist", door === "guardian" ? undefined : profession);
    await auth.setPassword(password);
    return me;
  };
  return (
    <Card>
      <h1>Welcome! Tell us who you are</h1>
      <form className="tl-stack" onSubmit={e => { e.preventDefault(); save().then(onDone, (err: Error) => setError(err.message)); }}>
        <Field label="Your name" value={name} onChange={setName} autoComplete="name" required />
        {door === "specialist" ? <div className="tl-field"><label htmlFor="prof">Your work</label>
          <select id="prof" value={profession} onChange={e => setProfession(e.target.value)}>{PROFESSIONS.map(p => <option key={p}>{p}</option>)}</select></div> : null}
        {auth.methods.password ? <Field label="Create a password" type="password" value={password} onChange={setPassword} autoComplete="new-password" hint={`${PASSWORD_RULE} Next time, sign in with your email and this password: no email needed.`} /> : null}
        <div className="tl-row"><Button type="submit" variant="primary" disabled={!name.trim() || (auth.methods.password && !password)}>Continue</Button><Button variant="quiet" onClick={onBack}>Back</Button></div>
      </form>
      {error ? <p className="tl-error" role="alert">{error}</p> : null}
    </Card>
  );
}

function PicturePassword({ learner, onOk, onBack }: { learner: DeviceLearner; onOk: () => void; onBack: () => void }) {
  const { store } = useServices();
  const [picked, setPicked] = useState<number[]>([]), [msg, setMsg] = useState("");
  const choose = async (i: number) => {
    const next = [...picked, i];
    if (next.length < 3) { setPicked(next); return; }
    const r = await checkPictures(store.kv, learner.learnerId, next);
    setPicked([]);
    if (r === "ok") onOk();
    else setMsg(r === "wait" ? "Let's take a little break. Try again in half a minute." : "Not quite. Try your three pictures again.");
  };
  return (
    <Card>
      <h1>Hello, {learner.nickname}</h1>
      <p>Choose your three pictures, in order.</p>
      <p role="status" aria-live="polite">{picked.length ? `${picked.length} of 3 chosen.` : msg}</p>
      <div className="tl-row" role="group" aria-label="Pictures">
        {PICTURES.map(([em, name], i) => <Button key={name} aria-label={name} onClick={() => void choose(i)}><span aria-hidden="true" style={{ fontSize: "2rem" }}>{em}</span></Button>)}
      </div>
      <div className="tl-row"><Button variant="quiet" onClick={onBack}>Back</Button></div>
    </Card>
  );
}

/** For adults who signed in by email and have no password yet, or want to change it. */
export function SetPassword({ onDone, change }: { onDone: () => void; change?: boolean }) {
  const { auth } = useServices();
  const [password, setPassword] = useState(""), [error, setError] = useState(""), [busy, setBusy] = useState(false);
  return (
    <Card as="section">
      <h2>{change ? "Change your password" : "Set a password"}</h2>
      {change ? null : <p>Next time, sign in with your email and password. No waiting for emails.</p>}
      <form className="tl-stack" onSubmit={e => { e.preventDefault(); setBusy(true); auth.setPassword(password).then(onDone, (err: Error) => setError(err.message)).finally(() => setBusy(false)); }}>
        <Field label={change ? "New password" : "Create a password"} type="password" value={password} onChange={setPassword} autoComplete="new-password" hint={PASSWORD_RULE} />
        <div className="tl-row"><Button type="submit" variant="primary" disabled={busy || !password}>Save password</Button><Button variant="quiet" onClick={onDone}>{change ? "Cancel" : "Not now"}</Button></div>
      </form>
      {error ? <p className="tl-error" role="alert">{error}</p> : null}
    </Card>);
}
