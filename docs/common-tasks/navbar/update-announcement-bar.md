# Change the announcement bar at the top of the website

The dark blue strip at the very top of **every page** is called the **news banner**. It has two halves:

- **Left: news.** One short, important message that you write (for example a new release).
- **Right: the next event.** It is filled in **automatically** from the [calendar](../calendar-page/calendar-add-or-change-event.md): normally the next event. You can **pin** another upcoming event instead (see [Pin an event](#pin-an-event)).

When a visitor moves the mouse over the strip (or taps it once on a phone), it opens and shows the **latest news articles** and the **next events**. These two lists are also automatic: they come from the [news posts](../news-page/news-add-news-post.md) and the calendar.

**You will change:** a few lines in `config.yaml`  ·  **Time:** about 5 minutes  ·  **Skills needed:** none

## What you will change

![The news banner at the top of the website, opened, with the parts you can change marked](../../common-tasks-screenshot-images/update-announcement-bar/1-banner-on-site.png)

1. **The small label** on the left (for example `News`).
2. **The message** next to it. A click on it opens the link (number 3 in the next picture).
4. **The small label** of the events half (for example `Events`).
5. **The event** in the right half: the next one, or the one you pinned.
6. **How many lines** each list shows when the strip is open.

Not editable here: the name and date of an event, and the lines inside the two lists. To change them, change the calendar event or the news post itself.

## Step by step

### Step 1 – Open `config.yaml`

Open **https://github.com/OpenMS/OpenMS-website/blob/main/config.yaml** and click the **pencil icon** at the top right. (Not sure which one? See [How to make a change](../../getting-started/edit-via-github.md#step-1--open-the-file).)

### Step 2 – Find the banner lines

Click once inside the text box, press **Ctrl + F** (Windows) or **Cmd + F** (Mac), and search for:

```
newsBanner
```

You will find a small group of lines that looks like this:

![The newsBanner lines inside config.yaml, with the parts you can change marked](../../common-tasks-screenshot-images/update-announcement-bar/2-config-lines.png)

| Number | Line | What it does |
|:--:|------|--------------|
| 1 | `label:` | The small label (leave it as `News` unless you have a good reason). |
| 2 | `text:` | **The message people read.** This is the line you will change most often. |
| 3 | `link:` | The page that opens when someone clicks the message. If you leave it empty (`""`), the click opens the News page. |
| 4 | `eventsLabel:` | The small label of the right half (leave it as `Events` unless you have a good reason). |
| 5 | `pinnedEvent:` | Which event the right half shows. Empty (`""`) means the next event in the calendar. See [Pin an event](#pin-an-event). |
| 6 | `limit:` | How many news articles and how many events the opened strip lists. `3` is a good number. |

### Step 3 – Type your new message

Change **only the text between the quotes** on the `text:` line.

**Before**

```yaml
text: 'MS Analysis with OpenMS: Free Workshop at The National University of Singapore.'
```

**After**

```yaml
text: "OpenMS 3.5 is out. Read what is new!"
link: /news/release3.5/
```

Tips:

- Keep it **short**. The message has only half of the strip: about 40 characters on a laptop, about 20 on a phone. Longer text is cut off with "…".
- If you leave `text:` empty (`""`), the strip shows the title of the **newest news article** and links to it.
- Keep the **quotes** around your message. They are needed if your message contains a colon (`:`).
- For `link:`, use the part of the address after `openms.de`. For example, the news article at `https://openms.de/news/release3.5/` becomes `/news/release3.5/`.

### Step 4 – Save and send for review

Follow steps 3 to 6 in **[How to make a change](../../getting-started/edit-via-github.md#step-3--save-commit-changes)**:
**Commit changes… → Create a new branch… → Propose changes → Create pull request.**

### Step 5 – Check the preview

Open the **Deploy Preview** link on your pull request and look at the very top of the home page. Your new message should be on the left. Move the mouse over the strip to open it. On a phone, tap it once.

## Pin an event

Normally the right half shows the **next** event in the calendar. Sometimes a later event is more important (for example the developer conference). You can pin it:

```yaml
pinnedEvent: "Annual Developer Conference"
```

- Write the event's **title as it is in the calendar**. Part of the title is enough, and capital letters do not matter (`"developer conference"` also works).
- The event must be **upcoming** and in the calendar. Its date and link are taken from the calendar.
- When the pinned event is over, the strip goes back to the next event **by itself**. You do not have to clean up.
- To go back to the next event now, make the line empty: `pinnedEvent: ""`.
- The list in the opened strip does not change: it always shows the next events in date order.

## Hide the banner completely

Find the `enabled:` line (just under `newsBanner:`) and change `true` to `false`:

```yaml
newsBanner:
  enabled: false
```

Change it back to `true` when you want the banner again.

## Common mistakes

| What went wrong | How to fix it |
|-----------------|---------------|
| The website didn't build after my change | Check that you kept the **quotes** and did not change the **spaces** at the start of the lines. See [Spaces matter](../../getting-started/edit-via-github.md#spaces-matter-in-configyaml). |
| The banner is gone | `enabled` is set to `false`. Set it to `true`. |
| I pinned an event but the strip shows another one | The text in `pinnedEvent:` does not match the title of an upcoming event. Copy the title from the [Calendar page](https://openms.de/calendar/). |
| The event on the right is wrong or missing | It comes from the calendar (or from `pinnedEvent:`). See [Add or change an event](../calendar-page/calendar-add-or-change-event.md). With no upcoming event, the right half shows "Community calendar". |
| My message is cut off with "…" | It is too long for half of the strip. Make it shorter. |
| Clicking the message opens a wrong page | Check the `link:` line. It should start with `/` (for example `/news/my-post/`). |

## Related guides

- Write the full article that the banner links to: [Add a news post](../news-page/news-add-news-post.md)
- Back to the [list of all guides](../../README.md)
