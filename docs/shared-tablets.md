# Setting up shared tablets

For schools and organisations where several learners use one tablet (Platform PRD v1.2, FR-1.4). It has two parts: what a teacher does in the app, and what the person who manages the school's tablets does.

## In the app (teacher or parent)

1. Sign in, then open **Shared tablet** under Tools.
2. Turn on **Open on the learners' names**.
3. Choose three pictures for each learner. You stay signed in while you set up the whole group.
4. Press **Keep on 2to.iQ** (Android), or follow the Guided Access steps shown (iPad).
5. Under **Reading voice**, press **Try the voice**. If the tablet has no English voice, the screen says how to add one.
6. Sign out and hand over the tablet.

Learners tap their name, then their three pictures. When they press **I'm done**, the names come back for the next learner.

**One adult should set up everyone on a tablet.** For privacy, a tablet keeps records only for the learners the last adult to sign in may see. If a second teacher signs in, the first teacher's learners can't open their space until the first teacher signs in again. Their unsent work is kept until then.

**Sign in again after each session, with internet.** Learners' work is saved on the tablet and is sent when the adult who set them up signs in. This includes "I feel unsafe". Learners are told to tell an adult they trust, and staff should not rely on the tablet alone.

## Managed tablets (school IT)

| | Android | iPad |
|---|---|---|
| App ID | `africa.pholoso.thinkinglab` | `africa.pholoso.thinkinglab` |
| Enrol with | Android Enterprise, as a dedicated or fully managed device | Apple School Manager, supervised |
| Keep on the app | Allow the app for **lock task mode**. It then locks itself when it opens as a shared tablet | Either **single app mode**, or allow the app for **autonomous single app mode** and set `self_lock` below |
| Leave the app | An adult signs in, then Shared tablet, then **Let people leave 2to.iQ** | The same, or from device management for single app mode |

Settings your device management can send (managed app configuration):

| Key | Type | What it does |
|---|---|---|
| `shared_tablet` | true or false | The app opens on the learners' names. The switch in the app can't turn it off |
| `self_lock` (iPad only) | true or false | Tells the app it may lock itself. Set it only with autonomous single app mode, because iPads don't tell the app |

Also install an offline English voice, South African if there is one.

## Without device management

- **Android:** Android asks before it pins the app. Anyone can unpin it unless **Ask for PIN before unpinning** is on in the security settings. Pinning also ends when the tablet restarts.
- **iPad:** an adult starts Guided Access with three presses of the top or Home button, and needs the passcode to end it.
- **Web:** a browser can't keep learners on the app. Use the laptop's or Chromebook's own kiosk settings.

## To check on real tablets before the pilot

- [ ] Read-aloud works on a low-cost Android tablet, offline, at both speeds, and stops when the learner moves on.
- [ ] On an iPad, read-aloud still works after answering by voice, and with VoiceOver on.
- [ ] Pinning, unpinning and locking on a managed and an unmanaged Android tablet.
- [ ] Guided Access, and autonomous single app mode on a supervised iPad.
- [ ] "I feel unsafe" and the talk board work while the tablet is locked.
