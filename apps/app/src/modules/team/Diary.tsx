import { Button, Card, Field } from "@tl/ui";
import { useState } from "react";
import { diary as words } from "../../locales/en";

const empty = { sleep: "", eating: "", mood: "", feelings: "", before: "", happened: "", helped: "", hard: "" };

export function Diary({ hasMedicine, save }: { hasMedicine: boolean; save: (entry: typeof empty) => Promise<void> }) {
  const [entry, setEntry] = useState(empty);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const update = (key: keyof typeof empty, value: string) => setEntry(old => ({ ...old, [key]: value }));
  const submit = async () => {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await save(entry);
      setEntry(empty);
    } catch (e) {
      setError(e instanceof Error ? e.message : words.failed);
    } finally {
      setBusy(false);
    }
  };

  return <Card>
    <h2>{words.title}</h2>
    <p>{words.prompt} {words.sharing}</p>
    <form onSubmit={e => { e.preventDefault(); void submit(); }} autoComplete="off">
      <fieldset className="tl-stack" disabled={busy} style={{ padding: 0, border: 0, minWidth: 0 }}>
        {(["sleep", "eating"] as const).map(key => <label className="tl-field" key={key}>
          {words[key]}
          <select value={entry[key]} onChange={e => update(key, e.target.value)}>
            <option value="">{words.skip}</option>
            {words.change.map(option => <option key={option}>{option}</option>)}
          </select>
        </label>)}
        {(["mood", "feelings", "before", "happened", "helped", "hard"] as const).map(key =>
          <Field key={key} label={words[key]} value={entry[key]} onChange={v => update(key, v)} />)}
        {hasMedicine && <p className="tl-muted">{words.medicines}</p>}
        {error && <p role="alert" className="tl-error">{error}</p>}
        <div className="tl-row"><Button type="submit" variant="primary" disabled={busy || !Object.values(entry).some(v => v.trim())}>
          {busy ? words.busy : words.save}
        </Button></div>
      </fieldset>
    </form>
  </Card>;
}
