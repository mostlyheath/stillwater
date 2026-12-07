# Stillwater for apps

The design language shared by [Plait](https://github.com/mostlyheath/plait) and
[Sidelit](https://github.com/mostlyheath/sidelit). The palette in this
repository already gives terminals and editors one set of colors. This page
does the same for the two apps: what each color is for, how text steps down in
tone, what a button looks like, and how state is shown.

**Version 2, 2026-12-04.** Most of these rules were first written in Plait's
`DESIGN.md`. They are collected here so that both apps follow one copy.
Version 2 adds whole borders, one meaning for each effect, the spacing scale,
lining up by eye, empty and waiting views, and the list for checking a view.

**Version 3, 2026-12-05.** Adds the still frost dot for the parts of a task
that run at once, and the word for the agents an agent starts.

**Version 4, 2026-12-07.** Names the mark in the margin beside a changed
passage, keeps a field's outline at 3:1, and settles the grounds of Sidelit's
original Stillwater theme.

[`DESIGN.md`](DESIGN.md) in this repository describes the offline guide page,
which is a document and has its own rules (system fonts, no shadows). This
page is about apps.

## What the apps should be

Four words, in this order when they pull against each other. Each has a test.

- **Calm.** Nothing moves, flashes, or asks for attention unless the person
  must act. When something appears because its state now exists, nothing else
  shifts: no reflow, no change of scroll position, no control sliding
  sideways. Motion is short and never loops. Color and red are spent only on
  the main action and on danger about to happen. A long task shows one steady
  line, not a row of spinners. *Test: record a session and watch it at four
  times speed. Anything that catches the eye should be something the person
  needed to see.*
- **Simple.** Each view has one thing it is for, and shows what that needs.
  The rules are under [How much to show](#how-much-to-show). *Test: a new
  person can say what a view is for, and what to press, within a few
  seconds.*
- **Powerful.** Nothing is taken away to get there. Everything the app can do
  is one step from the keyboard: the palette, the menus, and the named
  switches. *Test: any action can be reached without the pointer, and anything
  hidden can be brought back and stays back.*
- **Durable.** Work is never lost and files are never surprised: drafts
  survive failure, saves never overwrite a change made elsewhere, and what
  the app writes can be read without it. An older copy keeps working when a
  newer one has been run. *Test: kill the app at any moment, or change a file
  underneath it, and nothing the person wrote is gone.*

## How this page is used

- Change the language here first, then in each app. An app's `DESIGN.md` names
  the version of this page it follows and lists where it still differs.
- This page holds what the apps share. Each app keeps its own layout, the
  short list of things that define it, and its own build order.
- Role values below are held in `palette.js`, as the terminal themes are.
  `themes/apps/` has them as CSS custom properties, one file for each theme,
  and a test holds the tables on this page to them. An app copies the files
  and maps each role to its own name.
- Where an app is not yet in step, [the table at the end](#where-each-app-is)
  says so. Nothing here describes an app as it will be.

## Rules for drawing

1. **Two grounds.** The window is the navigation fill. The work sits on it as
   one sheet in the background fill, with its own corners. Separate regions by
   the step between the two grounds first, then a hairline, and only then an
   outline.
2. **Four tones of text.** Emphasis, text, secondary, and hint, each clearly
   dimmer than the one before. A fifth, faint, is for decoration and disabled
   controls and never carries information by itself. Decide what the person
   reads first and dim the rest.
3. **One emphasized action.** A view has at most one primary button: the
   action the person most likely came for. A button looks like a button: it
   has a fill or an outline at rest, or gains one on hover.
4. **Controls answer.** Hover changes the fill at once. Pressing dims the
   control until release. Keyboard focus draws the focus outline. A disabled
   control says why in hover text.
5. **A shadow means floating.** A shadow marks something that sits above the
   work and will go away: a menu, a picker, a palette, a toast. Resting
   surfaces have none.
6. **Motion is feedback.** Nothing moves for decoration. One mark may repeat:
   the running mark. Other motion answers an action of the person, lasts 200
   ms at most, never delays the action, and is skipped under Reduce Motion.
7. **Color is state.** The five accents carry state and code. Chrome is
   neutral. A state always has a word or a mark beside its color.
8. **One set of marks.** A state is a mark and a word, and they are the same
   mark and word everywhere that state appears.
9. **Say it once.** A state appears once in each region. Do not add a second
   place that counts the same thing.
10. **Draw what is known.** A line with no data is not drawn. No count of
    zero, no placeholder for a part that is not built, and no words that claim
    more than the app can tell.
11. **A border is whole.** A box has a border on all four sides or none. One
    side of a box never carries color or meaning. A selected row is a deeper
    fill and stronger text. A status is a mark and a word, and may tint the
    fill. Nested or quoted text is indented and dimmer; only a Markdown
    blockquote keeps a hairline on its left, in the hairline color. A line
    between two panes is a divider, and a line that shows where a dragged item
    will land stands on its own; neither is a border. A bar in the margin
    beside a passage, such as the one beside text that changed, is a mark: it
    stands beside the text and is not the side of a box.
12. **Each effect means one thing.** A fill is a surface or a selection. An
    outline is a control or something floating. A shadow is floating. Color is
    state. Weight is importance. Nothing is added to make a view look
    finished: no gradient, no glow, no badge that only decorates, and no
    second effect where one already says it. If taking an effect away loses no
    meaning, take it away.

## Color roles

Surfaces and text. Background, text, and secondary are the terminal
background, foreground, and comment color (ANSI 8) from `palette.js`; the
other roles are set for apps.

| Role | Used for | Deep | Stillwater | Light |
| --- | --- | --- | --- | --- |
| Navigation | The window; sidebars; wells inside a raised surface | `#11131b` | `#191c26` | `#eaedf6` |
| Background | The sheet the work sits on; code and diffs | `#171a24` | `#1f222e` | `#f4f5fb` |
| Panel | A box that rests on the sheet; the head of a list | `#1f2330` | `#2b303f` | `#fbfbfe` |
| Raised | Menus, pickers, toasts, standard buttons | `#272c3b` | `#313647` | `#ffffff` |
| Hairline | Rules between regions | `#252a38` | `#313547` | `#dfe3ee` |
| Control outline | Outlines of boxes, buttons, and floating surfaces | `#363d52` | `#464d66` | `#cbd1e2` |
| Field outline | The outline of a field, which nothing else marks | `#646d8a` | `#707997` | `#7b839e` |
| Selection | The selected row, tab, or segment | `#3a3e4d` | `#43495b` | `#cacfdd` |
| Emphasis | Titles, the selected item, the primary button's fill | `#e9ecf4` | `#eef0f6` | `#1b2034` |
| Text | Reading text and values | `#c6ccda` | `#dfe3ed` | `#242a3e` |
| Secondary | Labels, controls at rest | `#9099b1` | `#9da5bf` | `#4d5973` |
| Hint | Ages, counts, paths, placeholders, key hints | `#7a8297` | `#82889f` | `#616c84` |
| Faint | Decoration, disabled controls | `#545c73` | `#5f667a` | `#a3aac0` |

Hover is white at 4% on a dark ground and the emphasis color at 4% on a light
one.

Accents. Each means the same thing in both apps.

| Accent | Means | Dark | Light |
| --- | --- | --- | --- |
| Mint | Added, new, passed, finished and not yet read | `#70d689` | `#124428` |
| Frost | Focus, links, running, modified | `#74cde2` | `#126171` |
| Orchid | The cursor, keywords, identity | `#ec8ac7` | `#852261` |
| Sand | Waiting for the person: unsaved, a conflict, an approval, a warning | `#eec96e` | `#76510b` |
| Coral | Failed, an error, removed | `#ec7368` | `#a4392c` |

Periwinkle (`#8994e5`, `#2a276e`) marks functions in code and has no meaning
in chrome.

## Contrast bands

Measured as WCAG contrast against the background unless a row says otherwise.
Every theme an app ships keeps the floors and the steps, including themes that
are not Stillwater.

| Tone | Band | Deep | Stillwater | Light |
| --- | --- | --- | --- | --- |
| Emphasis | Above text | 14.7 | 13.9 | 14.8 |
| Text | 9.5 or more in a Stillwater theme | 10.8 | 12.3 | 13.1 |
| Secondary | At least 1.3 times hint | 6.1 | 6.5 | 6.5 |
| Hint | 4.5 or more on background and navigation; 3.5 or more on panel and raised | 4.5 | 4.5 | 4.8 |
| Faint | Below hint; no floor, because it never carries information alone | 2.6 | 2.8 | 2.1 |

- Text is at least 1.3 times secondary in contrast ratio, and secondary at
  least 1.3 times hint.
- The hint floor follows this repository's Readable Quiet Rule: do not make
  text quiet by dimming it below 4.5:1.
- Navigation is the darker of the two grounds in a dark theme and in a light
  one, so the sheet reads as lying on it.
- An accent keeps 3:1 or more on background, panel, and raised, and 4.5:1 or
  more where it colors text.
- A field's outline keeps 3:1 or more against the ground it sits on. The
  outline is the only thing that shows where a field is.

## Buttons

Three kinds.

| Kind | At rest | Hover | Pressed |
| --- | --- | --- | --- |
| Primary | Emphasis fill, background-colored text | 88% opacity | 70% opacity |
| Standard | Raised fill, control outline, text | Selection fill | 70% opacity |
| Quiet | No fill, secondary text | Hover fill, text | 60% opacity |

A destructive action is a quiet button in coral. The primary button is neutral
so that color stays free for state.

## Marks

- A state is a dot and a word. Dots are 7 across, or 9 where a card or bar
  names the state. A hollow dot means nothing is happening.
- The running mark is a ring three quarters closed, in frost, turning once in
  0.9 seconds. Under Reduce Motion it is the same ring, still. It is the only
  thing that moves on its own.
- Mint, sand, and coral dots mean what the [accents](#color-roles) mean.
- A frost dot, still, is one part of a task that is running: an agent that
  the task's agent started, or one of several calls made at once. The task's
  own line carries the running mark and says how many parts are running. One
  task never shows a row of running marks.

## Shape and size

| Token | Value |
| --- | --- |
| Corners: controls and rows | 7 |
| Corners: chips, tabs in a panel, menu items | 6 |
| Corners: the sheet, cards, menus, boxes | 12 |
| Corners: a palette | 14 |
| Corners: pills and dots | full |
| Buttons | 28 high, or 24 in a row that is 28 to 30 high; 12-point medium |
| Icon buttons | 28 square, or 22 inside a row; glyphs 16 |
| Focus | A 1.5-point outline in frost, 1 outside the control |
| Floating shadow, dark | `0 18 44 -12` black at 70%, and `0 2 8` black at 40% |
| Floating shadow, light | `0 14 36 -12` `#242a3e` at 22%, and `0 2 6` at 8% |
| Spacing | The [scale](#space) below |

Sizes are points, which are CSS pixels in a web view.

## Space

Space is drawn on purpose, like a line or a fill. It is the first thing that
separates and groups, before any rule.

- **One scale.** Gaps, padding, and margins are 4, 8, 12, 16, 24, or 32.
  Inside a control, 2 and 6 are also allowed, between a glyph and its label
  or around a mark. A value that is not on the scale is a mistake, not a
  taste.
- **Nearness is belonging.** The space inside a group is smaller than the
  space around it, by at least one step of the scale. A label sits closer to
  its own control than to the next one.
- **Space before lines.** Inside a region, separate groups with space. Add a
  hairline only when space alone would have to be larger than 24.
- **Room is not a vacancy.** An empty part of a view is not a place waiting
  for a control. A view that looks half empty and says one thing clearly is
  finished.
- **Line up by eye.** Text shares a left edge with the text above it, not
  with the box that holds it. Controls at the end of rows end on one edge,
  whether or not every row has every control. Count the vertical edges in a
  view and remove the ones that are almost the same. A glyph is centered by
  its weight, so a triangle or an arrow sits a little toward its point.
  Numbers in a column align right and use tabular figures.

## Type

The interface font is IBM Plex Sans in Regular, Medium, and SemiBold, bundled
under the SIL Open Font License, with the system font as a setting. Code,
paths, commands, and branches use the code font. Numbers that change in place
use tabular figures.

| Size | Used for |
| --- | --- |
| 14 semibold | A view's title |
| 13.5 | Rows and menus |
| 12 | Buttons, tabs, labels |
| 11 | Ages, counts, state words; the minimum |

These four sizes are the whole scale for chrome. When something needs to
lead, change its weight or its tone before its size, and do not add a fifth
size for one view.

An app's reading text has its own size: a conversation and a document are read
differently.

## Words

The apps use the same word for the same thing.

| Thing | Word |
| --- | --- |
| Asking an agent about a selected passage | `Explain`, `Review`, `Change` |
| What is sent | A request |
| A request kept to send later | A note; `Save as note`; the list is `Notes` |
| Clearing the marks on what an agent changed | `Mark reviewed` |
| Opening a folder | `Open Folder…` |
| When an agent asks before it acts | Approvals: `Ask each time`, `Automatic` |
| Whether a project's commands are sandboxed | The command policy: `Sandboxed`, `Trusted` |
| Another agent's own modes | Permissions, labelled as that agent gives them |
| Starting work when the checkout is busy | `Own worktree`, `Wait` |
| An agent that a thread's agent starts | An agent; the list is `Agents` |

Delivery is not completion. Neither app says a request succeeded because an
agent received it or finished a turn.

## How much to show

Agreed on 2026-12-03, after a review that listed every element in every view
of both apps. The default is for a person in their first minute.

1. **One main action per view.** It is the only control at full weight.
2. **Say each fact once**, in the place the eye already goes for it.
3. **Diagnostics appear when something is wrong or uncertain.** A connected
   host, a saved file, and a fast read are the normal state and are not
   announced.
4. **A control appears when its state exists.**
5. **Decide by default.** Use the last answer, and show a picker only when
   there is a real choice.
6. **Weight follows importance.** A filled button, color, and red are for the
   main action and for danger about to happen.
7. **One name per thing**, on its button, in its menu, in Settings, and in
   the guide.
8. **A new feature gets no new permanent control.** It goes into the palette
   and the menus first, and earns a visible place by being used every session.

What leaves the surface stays one step away: the command palette on ⌘K, the
native menus, hover or keyboard focus on a row, and named switches. A switch
brings one group of hidden things back, is off by default, and is remembered.
There is no single switch for everything, and no control is shown on hover
that is not also shown on focus.

## Empty and waiting

A view is designed for three moments: with its content, before it has any, and
while the content is on its way.

- **An empty view says what belongs in it and offers the one action that
  starts it.** That action is the view's main action. One sentence, no
  picture, and no list of things the person could do. This is the first thing
  a new person sees, so it gets the same care as the full view.
- **An empty part of a full view is not drawn**, as rule 10 says. Empty is
  announced only when the whole view is empty.
- **Waiting keeps its place.** Draw at once everything already known: the
  title, the frame, the headings, and the last content if there was any.
  Where the rest will arrive, show the running mark and a word, in the space
  the content will take. When it arrives, nothing that was already drawn
  moves.
- **Never a blank view with a mark in the middle**, and no grey shapes
  standing in for content. A stand-in claims a shape the app does not know
  yet, and it would be a second thing that moves on its own.

## Checking a view

Look at the drawn view, not the code. Each line is something to do, and the
view passes or it does not.

1. **Blur it.** One thing still leads, and the main action can be found
   without reading.
2. **Count the text sizes.** No more than the four in [Type](#type), plus the
   app's reading text.
3. **Measure the gaps.** Each is on the [scale](#space), and gaps inside a
   group are smaller than the gaps around it.
4. **Follow the edges.** Text lines up with text, and row ends line up with
   row ends.
5. **Take each effect away in turn.** A line, fill, shadow, or color that
   loses no meaning when it goes should go.
6. **Find every color.** Each is a state with its word or mark beside it.
7. **Read the dimmest text on its own ground.** It passes its
   [band](#contrast-bands).
8. **Point to what can be pressed.** Everything shown at rest that can be
   pressed looks like it, and everything hidden is reached by keyboard focus
   as well as hover.
9. **Empty it.** With no content, the view says what belongs in it and offers
   one action.
10. **Slow it down.** With the content delayed, nothing already drawn moves
    when it arrives.
11. **Leave it alone for ten seconds.** Only the running mark moves.

## Open

Each needs a decision before it changes an app, unless it says it has one.

- **Deep's text in Plait.** Plait's Stillwater Deep uses `#cdd2df` for text
  and `#9aa2b8` for secondary. `palette.js` has `#c6ccda` and `#9099b1`. This
  page follows `palette.js`.
- **The hint floor in Plait.** Plait's bands allow hint text from 3.5:1 and
  ask for a step of 1.35. This page asks for 4.5:1 and a step of 1.3, because
  a 4.5:1 floor leaves too little room for 1.35.
- **Stillwater's hint on a raised surface.** The Stillwater column's hint,
  `#82889f`, measures 3.4:1 on its raised fill, `#313647`. The band asks for
  3.5. Sidelit keeps `#888fa7`, which measures 3.7 there and passes on the
  other three grounds.
- **Coral as text on a warning fill.** Coral, `#ec7368`, measures 3.9:1 on
  Sidelit's warning fill in Deep and 3.7 in Stillwater, where error text needs
  4.5. Sidelit keeps the brighter `#f38a7f` in those two themes. This page has
  no role for a warning fill, so it has no band for text on one.

Settled on 2026-12-07: Sidelit's original Stillwater theme raised its chrome
above the paper, so that the document matched a terminal beside it. It now
follows the two grounds, with the Stillwater column above. The paper is still
the terminal's background.

## Where each app is

Plait's column is as of 2026-12-03, for v0.1.0-preview.89; its light default
shipped before anyone inspected the packaged app on a Mac. Sidelit's column is
as of 2026-12-07, for 0.10.3, the day its packaged app was inspected on a Mac.

| | Plait | Sidelit |
| --- | --- | --- |
| Dark default | Stillwater Deep | Stillwater Deep |
| Light default | Stillwater Light | Stillwater Light |
| Four tones | Built, with its own bands | Built |
| Three button kinds | Built | Built |
| Marks | Built | Built |
| Frost dots for the parts of a task | Not built: every running call has its own running mark, and agents an agent starts are not shown | Nothing to apply it to: a request is one task, with one running mark |
| Floating shadow | Built | Built |
| Field outline at 3:1 | Not checked | Built |
| Original Stillwater theme on two grounds | Not checked | Built, in 0.10.2 |
| Whole borders | Built on `main` on 2026-12-04; not yet in a release | Built, in 0.10.2 |
| Spacing scale | In step, except the numbers its design document names: the thread card, message bubble, approval card, and message box | In step in the chrome, in 0.10.2; the rendered page keeps its own reading measures |
| Empty and waiting views | Not checked | Built, in 0.10.2 |
| Role values from `palette.js` | Not built: copied by hand | Built on `main` on 2026-12-07; not yet in a release: a test holds its three Stillwater themes to `themes/apps/` |
| Interface font | Plex Sans, system as a setting | Plex Sans, system as a setting |
| Words | `Edit` for a change request | `Explain`, `Review`, `Change` |
