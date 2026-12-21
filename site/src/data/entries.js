// Entry data for the site. Every field except slug, name, category and oneLiner is optional,
// and the layouts skip a section when its field is missing.
//
// visual.kind picks the demo: "omnibar", "scrim", or "placeholder".
// related items with a slug link to another entry; items without one are plain text.
// Placeholder entries live in fixtures.js and are added only with ?fixtures=<n>.
import { makeFixtures } from "./fixtures.js";
import { fixtures as fixtureCount } from "../lib/flags.js";

const real = [
  {
    slug: "omnibar",
    name: "Omnibar",
    category: "Input & search",
    platforms: ["Web", "Desktop", "Mobile"],
    aliases: ["omnibox", "address bar", "Smart Search Field", "universal search", "command bar", "Cmd+K bar", "power bar"],
    oneLiner: "One text box that takes a web address, a search, or a command, and works out which one you meant.",
    explanation: [
      "An omnibar is a single input that accepts several kinds of entry. In browsers it's the combined address and search bar. In apps it's a search field that can also jump to pages and settings and run commands.",
      "As you type, it guesses what you mean and shows a mixed list of suggestions, often grouped by kind. Enter takes the highlighted one.",
    ],
    whenToUse: "people know what they want but not where it lives: many pages, many settings, many commands.",
    usedIn: "Browser toolbars, app headers, Cmd+K overlays",
    builtOn: "WAI-ARIA combobox pattern",
    visual: { kind: "omnibar", caption: "Typing “set” offers a page, a search and a command in one list." },
    confused: [
      { name: "Search box", diff: "One kind of entry, one kind of result." },
      { name: "Command palette", diff: "Opened with a keyboard shortcut and focused on actions, not content." },
      { name: "Address bar (old)", diff: "Web addresses only, with a separate search box beside it." },
    ],
    brief: "Make the top search field an omnibar: it searches content, jumps to settings pages, and runs commands typed after >, with suggestions grouped by kind.",
    keyboard: [
      ["↑ ↓", "Move through suggestions"],
      ["Enter", "Accept the highlighted suggestion"],
      ["Esc", "Close the list, then clear the input"],
      ["Tab", "Some browsers: search inside the suggested site"],
    ],
    a11y: "Follows the WAI-ARIA combobox pattern: the input has role=\"combobox\", the list is a listbox, and aria-activedescendant tracks the highlighted row, so focus stays in the input.",
    timeline: [
      ["1998", "Netscape “Internet Keywords”: search words typed into the address field"],
      ["2008", "Chrome launches with the “omnibox”"],
      ["2011", "Sublime Text's Command Palette brings it to code editors"],
      ["2014", "Slack's Quick Switcher puts it on Cmd+K"],
      ["2017", "Firefox hides its separate search box; every major browser has one box"],
      ["2022", "Maggie Appleton's essay names the “Command K bar”"],
    ],
    anecdoteShort: "Chrome's 2008 launch comic introduced the “omnibox”, a name that started inside the team as the “Psychic omnibox”. Microsoft's IE team answered with a joke post claiming they'd had one all along.",
    anecdoteLong: "When Google launched Chrome in September 2008, it explained the browser with a 38-page comic by Scott McCloud, and one of its stars was the “omnibox”: a single box for both web addresses and searches. Inside the team it had started out as the “Psychic omnibox”. It went against conventional wisdom: a Mozilla engineer had said inline autocomplete would “never be on by default in any browser.” Within days, a Microsoft Internet Explorer developer answered with a tongue-in-cheek blog post called “OmniBox™”, claiming IE had quietly searched from its address bar since at least IE6. Everyone said they'd had the idea first, but Chrome's name is the one that stuck.",
    references: [
      { calls: "omnibox", title: "Chromium, omnibox design doc", url: "https://www.chromium.org/user-experience/omnibox/" },
      { calls: "omnibox (extension API)", title: "Chrome extensions, chrome.omnibox", url: "https://developer.chrome.com/docs/extensions/reference/api/omnibox" },
      { calls: "search bar / search view", title: "Material Design 3, search", url: "https://m3.material.io/components/search/overview" },
      { calls: "search field", title: "Apple HIG, search fields", url: "https://developer.apple.com/design/human-interface-guidelines/search-fields" },
      { calls: "Command Palette, Quick Open", title: "VS Code, user interface", url: "https://code.visualstudio.com/docs/getstarted/userinterface" },
      { calls: "combobox", title: "WAI-ARIA APG, combobox pattern", url: "https://www.w3.org/WAI/ARIA/apg/patterns/combobox/" },
    ],
    related: [{ name: "Command palette" }, { name: "Combobox" }, { name: "Autocomplete" }, { name: "Scrim", slug: "scrim" }],
  },
  {
    slug: "scrim",
    name: "Scrim",
    category: "Overlays",
    platforms: ["Web", "iOS", "Android"],
    aliases: ["overlay", "dimmed background", "modal overlay", "backdrop", "shade"],
    oneLiner: "The see-through dark layer behind a popup that dims everything underneath it.",
    explanation: [
      "A scrim is the translucent layer behind a modal dialog, bottom sheet, or navigation drawer. It dims the content underneath to show that it's unavailable for now, and draws the eye to the surface on top.",
      "Tapping or clicking the scrim usually closes the surface, unless closing would lose work, such as a form with unsaved input.",
    ],
    whenToUse: "a surface needs the user's full attention and the page behind should wait.",
    usedIn: "Modal dialogs, bottom sheets, navigation drawers",
    builtOn: "<dialog> and its ::backdrop on the web",
    visual: { kind: "scrim", caption: "A dialog over a 40% black scrim. Tap the scrim to close it." },
    confused: [
      { name: "Backdrop blur", diff: "Blurs the content behind instead of (or as well as) dimming it, using backdrop-filter." },
      { name: "::backdrop", diff: "Not a different thing but a place: the CSS pseudo-element where a web scrim is often drawn." },
      { name: "Overlay", diff: "A looser word for anything drawn on top, which covers both the scrim and the surface." },
    ],
    brief: "Show the sheet over a 40% black scrim; tapping the scrim closes the sheet unless the form has unsaved changes.",
    keyboard: [
      ["Esc", "Close the surface (same as tapping the scrim)"],
      ["Tab", "Moves focus only within the surface, never behind the scrim"],
    ],
    a11y: "Content behind the scrim should be inert, so neither Tab nor a screen reader can reach it. Focus moves into the surface when it opens and returns to the control that opened it when it closes.",
    anecdoteShort: "Before it dimmed screens, a scrim was a stage curtain that looks solid when lit from the front and see-through when the scene behind it is lit. Android's engineers borrowed the word for the dark layer behind their panels around 2011, and Material Design made it public.",
    anecdoteLong: "In the theatre a scrim is a gauze curtain: lit from the front it looks like a solid wall, and when the lights come up behind it the audience sees straight through. Film crews use scrims too, to soften harsh light. Android's engineers borrowed the word for the dark layer that fades in behind the Honeycomb tablet's recent apps panel in January 2011, and in 2013 Adam Powell's DrawerLayout put it in public view with a setScrimColor() method and a default of 60% black. When Material Design launched in 2014 it used “scrim” only for the gradients that keep text readable over photos; by Material Design 2 in 2018 the guidelines called any dimmed layer behind a dialog, sheet or drawer a scrim. Everyone else kept their own words: the web says backdrop, most libraries say overlay, Apple says dimming, and Microsoft calls it smoke.",
    references: [
      { calls: "scrim", title: "Material Design 2, surfaces and scrims", url: "https://m2.material.io/design/environment/surfaces.html" },
      { calls: "scrim", title: "Material Design 3, bottom sheets", url: "https://m3.material.io/components/bottom-sheets/overview" },
      { calls: "::backdrop", title: "MDN, ::backdrop", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop" },
      { calls: "backdrop-filter", title: "MDN, backdrop-filter", url: "https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter" },
      { calls: "sheet (dimmed background)", title: "Apple HIG, sheets", url: "https://developer.apple.com/design/human-interface-guidelines/sheets" },
      { calls: "modal dialog (inert content)", title: "WAI-ARIA APG, modal dialog", url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/" },
    ],
    related: [{ name: "Bottom sheet" }, { name: "Modal dialog" }, { name: "Backdrop blur" }, { name: "Omnibar", slug: "omnibar" }],
  },
];

export const entries = [...real, ...makeFixtures(fixtureCount)];

export const bySlug = Object.fromEntries(entries.map((e) => [e.slug, e]));
export const categories = [...new Set(entries.map((e) => e.category))];
