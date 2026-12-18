# Android engineers named it, Material made it public

"Scrim" came into UI design from Android's own code, not from a design essay. The word is an old theatre and film term: a gauze curtain that looks solid when lit from the front and turns see-through when the scene behind it is lit, and a fabric or mesh that softens light on a film set. Android's system UI engineers were already using it as a code name for a darkening layer by **January 2011** (the Honeycomb tablet "recent apps" panel), and it became public API with **`DrawerLayout.setScrimColor()`**, which Adam Powell first committed on **1 March 2013** with a default of 60% black. When Google published Material Design in **June 2014**, the guidelines used "scrim" in public for the first time, though only for gradients that keep text readable over photos ("text protection scrims"). Material Design 2 (**2018**) widened it to the dimming layer behind dialogs, sheets and drawers, and that is the meaning that spread. No source was found where a Google designer or engineer explains why they chose the word, so the theatre link is very likely but is still an inference. The rest of the industry mostly kept its own words: **overlay** (jQuery UI, 2008), **backdrop** (Bootstrap, 2011, and the web platform's `::backdrop`), **dim** (Android's original `FLAG_DIM_BEHIND`, and Apple's "undimmed" sheet detents), and **smoke** (Microsoft's Fluent design).

## The word comes from theatre and film

"Scrim" is first recorded at the end of the 18th century as the name of a thin, coarse linen; Wiktionary gives a 1793 quotation from *The Statistical Account of Scotland* ("a thin kind of coarse linen called Silesias, vulgarly Scrims") and says the origin is unknown ([Wiktionary](https://en.wiktionary.org/wiki/scrim)). Etymonline dates the cloth sense to 1792 and, according to a search-result summary (the page itself blocked direct fetching), says it was used for gauze that screens or softens light in theatre and cinema by 1928 ([Etymonline](https://www.etymonline.com/word/scrim)).

The two specialist senses are the ones that matter for UI:

- **Theatre.** A scrim is a theatre drop that "appears opaque when a scene in front is lighted and transparent or translucent" when the scene behind it is lit ([Wiktionary](https://en.wiktionary.org/wiki/scrim)). Wikipedia puts the same effect this way: a scrim "will appear entirely opaque if everything behind it is unlit," and nearly transparent when the scene behind it is lit and no light falls on the scrim itself ([Wikipedia, Scrim (material)](https://en.wikipedia.org/wiki/Scrim_(material))).
- **Film and photography.** A scrim is used "to reduce intensity and/or harshness of light": a wire mesh in front of a studio lamp, or a translucent fabric on a frame that softens sunlight, with a photo of an overhead scrim on a film set from 1915 ([Wikipedia, Scrim (lighting)](https://en.wikipedia.org/wiki/Scrim_(lighting))).

Both senses fit the UI layer: it sits between the viewer and a scene, lets the scene show through, and turns the brightness down.

## Android's engineers used the word in code from 2011

The earliest UI use found is inside Android's own system UI source code, well before any public guideline:

- **January 2011, Android 3.0 Honeycomb.** Jim Miller's commit "Tweaks to recent apps" (11 January 2011) adds a `mRecentsScrim` view and a `Choreographer` that fades a `mScrimView` behind the tablet's recent apps panel. The view's resource is called `recents_bg_protect`, and the commit message calls it "the background protector" ([AOSP commit 85babff](https://github.com/aosp-mirror/platform_frameworks_base/commit/85babff4a30d1baf8841749b706bd31dcaa1a73a)). The earlier commits to the same file (from October 2010) don't use the word, and Android 2.3's source doesn't contain it in these files ([RecentAppsPanel.java history](https://github.com/aosp-mirror/platform_frameworks_base/commits/master/packages/SystemUI/src/com/android/systemui/statusbar/tablet/RecentAppsPanel.java)).
- **October 2011, Android 4.0.** The phone recents panel keeps `mRecentsScrim` ([RecentsPanelView.java at android-4.0.1_r1](https://github.com/aosp-mirror/platform_frameworks_base/blob/android-4.0.1_r1/packages/SystemUI/src/com/android/systemui/recent/RecentsPanelView.java)).
- **Late 2012, Android 4.2.** The notification shade gets a `notification_panel_scrim_color` of `#B0000000` (about 69% black), and the lock screen layout gets a child type called `scrim`, documented as one that "will block access to child views" ([SystemUI colors.xml at android-4.2.2_r1](https://github.com/aosp-mirror/platform_frameworks_base/blob/android-4.2.2_r1/packages/SystemUI/res/values/colors.xml); [attrs.xml at android-4.2.2_r1](https://github.com/aosp-mirror/platform_frameworks_base/blob/android-4.2.2_r1/core/res/res/values/attrs.xml)).

So the Android team's word had both the meanings Material would later separate: a "protection" layer that keeps things readable, and a dark layer that blocks what's behind.

## `DrawerLayout` made it public API in 2013

The first time app developers saw the word was the navigation drawer. Adam Powell's "Initial DrawerLayout implementation" in the Android support library (1 March 2013) already has `DEFAULT_SCRIM_COLOR = 0x99000000` (60% black) and fades a scrim over the content as the drawer slides out ([AOSP support library commit 1d26501](https://github.com/aosp-mirror/platform_frameworks_support/commit/1d26501f0c8e9f3577f651938a03f6b3a1a672c7)). The class shipped with the navigation drawer pattern at Google I/O in May 2013, and its public `setScrimColor()` method is still documented today as setting "a color to use for the scrim that obscures primary content while a drawer is open" ([Android Developers, DrawerLayout](https://developer.android.com/reference/androidx/drawerlayout/widget/DrawerLayout)). The 2013 Android Design guide for the navigation drawer, in contrast, only says the drawer "overlays the content" and never names the dim layer ([Android Design, Navigation Drawer, archived May 2013](https://web.archive.org/web/20130516132508/http://developer.android.com/design/patterns/navigation-drawer.html)).

Before that, Android's own word was "dim". `WindowManager.LayoutParams.FLAG_DIM_BEHIND` and `dimAmount`, available since API level 1 (2008), dim everything behind a window such as a dialog ([Android Developers, WindowManager.LayoutParams](https://developer.android.com/reference/android/view/WindowManager.LayoutParams#FLAG_DIM_BEHIND)). It's still the mechanism behind a plain Android dialog's dimmed background; a React Native bug report, for example, calls the result of clearing that flag "no scrim" ([React Native issue #39018](https://github.com/facebook/react-native/issues/39018)).

## Material Design used it in public from 2014, first for text over photos

The first Material Design guidelines (published 25 June 2014; the earliest Wayback capture is from 28 June) use the word in the Imagery chapter, under "Text Protection": "To make typography legible on imagery, add text protection scrims." They give ranges ("Dark scrims should ideally be between 20%-40% opacity depending on the content. Light scrims should ideally range from 40%-60%"), warn against "over-scrim[ming]" large images, and say that "Color overlays are different than text-protection scrims" ([Material Design, Imagery, archived 28 June 2014](https://web.archive.org/web/20140628054353/http://www.google.com/design/spec/style/imagery.html)). The 2014 Dialogs page doesn't use the word for the layer behind a dialog ([Material Design, Dialogs, archived 28 June 2014](https://web.archive.org/web/20140628054352/http://www.google.com/design/spec/components/dialogs.html)). The 2015–2017 versions of the Dialogs page couldn't be checked because the Wayback Machine returned empty pages during this research, so the first guideline to call a dialog's dim layer a scrim may be earlier than 2018.

Material Design 2, launched in May 2018, gave scrims their general meaning. The Surfaces page added a "Scrim" section: "Scrims are temporary treatments that can be applied to Material surfaces for the purpose of making content on a surface less prominent. They help direct user attention to other parts of the screen, away from the surface receiving a scrim." It lists "darkening or lightening the surface and its content" and "reducing the opacity of the surface" as ways to apply one, and says scrims "can appear at any elevation" ([Material Design 2, Surfaces, archived 28 May 2018](https://web.archive.org/web/20180528164435/https://material.io/design/environment/surfaces.html); [current page](https://m2.material.io/design/environment/surfaces.html)). Note the framing: in Material 2 a scrim is something applied *to* the surface behind, not a separate object.

Material 3 turned it into a colour role and a component property. Compose exposes `ColorScheme.scrim` and default scrim colours for bottom sheets and drawers ([Compose ColorScheme](https://developer.android.com/reference/kotlin/androidx/compose/material3/ColorScheme); [Compose BottomSheetDefaults.ScrimColor](https://kotlinlang.org/api/compose-multiplatform/material3/androidx.compose.material3/-bottom-sheet-defaults/-scrim-color.html)), Flutter has `DrawerThemeData.scrimColor` ([Flutter API](https://api.flutter.dev/flutter/material/DrawerThemeData/scrimColor.html)), and Google's Material Web dialog draws its scrim with the `scrim` colour role at **32% opacity**, deliberately not using `::backdrop` because "Firefox does not allow animations on it" ([material-web, dialog/internal/_dialog.scss](https://github.com/material-components/material-web/blob/main/dialog/internal/_dialog.scss)).

Who picked the word? The AOSP history shows the people who first wrote it (Jim Miller in SystemUI, Adam Powell in `DrawerLayout`), but not who coined it, and no interview or talk was found where anyone explains the choice. "Introduced by Android's framework engineers and made public by Material Design" is as far as the sources go.

## Everyone else calls it something else

| Name | Who uses it | Since | Source |
|---|---|---|---|
| dim behind, dim amount | Android window flags | 2008 (API 1) | [Android Developers](https://developer.android.com/reference/android/view/WindowManager.LayoutParams#FLAG_DIM_BEHIND) |
| overlay | jQuery UI dialog (`$.ui.dialog.overlay`, later `.ui-widget-overlay`), Lightbox JS's `#overlay` (2005), most libraries | 2005–2008 | [jQuery UI 1.5.1 ui.dialog.js](https://github.com/jquery/jquery-ui/blob/1.5.1/ui/ui.dialog.js); see the [Lightbox report](../lightbox/history-and-origins.md) |
| background protector, scrim | Android SystemUI code | January 2011 | [AOSP commit 85babff](https://github.com/aosp-mirror/platform_frameworks_base/commit/85babff4a30d1baf8841749b706bd31dcaa1a73a) |
| backdrop (`.modal-backdrop`) | Bootstrap 1.3 modal, which closes the modal on click; Bootstrap 2.0 added `backdrop: 'static'` for a backdrop that doesn't | September 2011 | [Bootstrap v1.3.0 bootstrap-modal.js](https://github.com/twbs/bootstrap/blob/v1.3.0/js/bootstrap-modal.js); [Bootstrap v2.0.0 bootstrap-modal.js](https://github.com/twbs/bootstrap/blob/v2.0.0/js/bootstrap-modal.js) |
| scrim (public) | Android `DrawerLayout`, then Material | 2013 / 2014 | above |
| `::backdrop` | Fullscreen API, then `<dialog>`, popovers; now in CSS Positioned Layout 4 | about 2012–2015 | [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop); [Chrome blog](https://developer.chrome.com/blog/css-backdrop-inheritance); [Mozilla dev-platform, 2015](https://groups.google.com/a/mozilla.org/g/dev-platform/c/_MTabf8-omg) |
| dimming view, "undimmed" detent | Apple UIKit (`UISheetPresentationController.largestUndimmedDetentIdentifier`) | iOS 15, 2021 | [Apple Developer](https://developer.apple.com/documentation/uikit/uisheetpresentationcontroller) |
| smoke | Microsoft Fluent / Windows 11 materials: "Smoke emphasizes an important UI surface by dimming the surfaces beneath ... always translucent black" | Windows 11 | [Microsoft Learn, Materials](https://learn.microsoft.com/en-us/windows/apps/design/signature-experiences/materials) |
| `Dialog.Overlay` | Radix UI (via the DevDocs UI Dictionary's implementation table) | 2020s | [DevDocs UI Dictionary, Scrim](https://devdocs.dev/ui-dictionary/web/scrim) |

Two other dictionaries of UI names already have a Scrim entry. UI Terms says "The word comes from theatre, where a scrim is a gauze cloth that turns opaque or transparent depending on how it is lit. Material Design uses 'scrim'; the CSS and HTML specs use 'backdrop'" ([UI Terms, Scrim](https://uiterms.com/scrim/)), but gives no sources. DevDocs lists aliases "backdrop / dimming layer" and the informal "the fog that covers the page when a modal opens" ([DevDocs UI Dictionary, Scrim](https://devdocs.dev/ui-dictionary/web/scrim)). Neither mentions Android's code history, so that is the angle this dictionary can add.

## Behaviour and accessibility facts for the entry

- **Typical opacities differ by system.** Android `DrawerLayout` defaults to 60% black, Android 4.2's notification shade used about 69%, Material Web dialogs use 32% of the scrim colour, and the 2014 Material guidelines suggested 20–40% for dark text-protection scrims (sources above).
- **Tap to dismiss.** Bootstrap 1.3's backdrop closed the modal on click, and Bootstrap 2.0 added `backdrop: 'static'` for the cases where it shouldn't ([v1.3.0](https://github.com/twbs/bootstrap/blob/v1.3.0/js/bootstrap-modal.js), [v2.0.0](https://github.com/twbs/bootstrap/blob/v2.0.0/js/bootstrap-modal.js)); DevDocs calls the scrim's click area the "light-dismiss area" ([DevDocs](https://devdocs.dev/ui-dictionary/web/scrim)).
- **Inert content.** The WAI-ARIA modal dialog pattern says "Windows under a modal dialog are inert ... Inert content outside an active dialog is typically visually obscured or dimmed so it is difficult to discern" ([WAI-ARIA APG, Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)). The scrim is the visual half of that rule; `inert`, `aria-modal` or `showModal()` are the functional half.
- **A scrim is not a blur.** `backdrop-filter` blurs or tints what's behind an element ([MDN, backdrop-filter](https://developer.mozilla.org/en-US/docs/Web/CSS/backdrop-filter)); a scrim dims. Many designs combine the two.

## Suggested anecdote text

**Short:** Before it dimmed screens, a scrim was a stage curtain that looks solid when lit from the front and see-through when the scene behind it is lit. Android's engineers borrowed the word for the dark layer behind their panels around 2011, and Material Design made it public.

**Long:** In the theatre a scrim is a gauze curtain: lit from the front it looks like a solid wall, and when the lights come up behind it the audience sees straight through. Film crews use scrims too, to soften harsh light. Android's engineers borrowed the word for the dark layer that fades in behind the Honeycomb tablet's recent apps panel in January 2011, and in 2013 Adam Powell's `DrawerLayout` put it in public view with a `setScrimColor()` method and a default of 60% black. When Material Design launched in 2014 it used "scrim" only for the gradients that keep text readable over photos; by Material Design 2 in 2018 the guidelines called any dimmed layer behind a dialog, sheet or drawer a scrim. Everyone else kept their own words: the web says backdrop, most libraries say overlay, Apple says dimming, and Microsoft calls it smoke.

## Suggested timeline

- 1792–1793: "scrim" recorded as a thin linen cloth
- by 1915: overhead scrims in use on film sets
- 2008: Android 1.0 dims behind dialogs with `FLAG_DIM_BEHIND`
- 2008: jQuery UI's modal dialog draws an "overlay"
- January 2011: Android Honeycomb's recent apps panel adds a "scrim" in code
- September 2011: Bootstrap 1.3's modal adds `.modal-backdrop`
- March 2013: `DrawerLayout.setScrimColor()`, default 60% black
- June 2014: Material Design's "text protection scrims"
- May 2018 (or earlier): Material Design 2 defines scrims for any surface
- 2022: `::backdrop` and `<dialog>` are Baseline across browsers

## Reliability of the sources

- **Primary and strong:** AOSP commits and tagged source files (exact dates and authors from git), Bootstrap and jQuery UI tagged source, Wayback captures of the 2013 Android Design and 2014/2018 Material pages, the Material Web source, Microsoft Learn, MDN, WAI-ARIA APG.
- **Reference works:** Wiktionary (cites a 1793 primary quote), Wikipedia (theatre and lighting senses, not contested).
- **Secondary, weaker:** the Etymonline dates (1792, theatre and cinema by 1928) came through a search summary because the page blocked fetching; UI Terms and DevDocs (no sources of their own).
- **Not verified:** the exact first browser versions for `::backdrop`; the Compose default scrim opacity; whether any Android code before Honeycomb (for example Launcher2) used "scrim", since only frameworks/base and the support library were searched.

## Open questions

- Who on the Android team first used the word, and why? Jim Miller, Adam Powell, or a designer such as Roman Nurik or Matias Duarte could answer; no interview or talk was found.
- When did the Material guidelines first call a dialog's dim layer a scrim? The 2014 page doesn't and the 2018 Material 2 page does; 2015–2017 captures couldn't be read.
- Did Material 2 or Material 3 ever publish a dedicated "scrim" page with opacity guidance? The M3 bottom sheet and navigation drawer pages are JavaScript-rendered and weren't text-searchable with the tools used.
