# History of the combined address-and-search bar ("omnibox" / "omnibar") in web browsers

Scope: earliest precursors through the point where every major browser shipped one unified URL+search field. App command palettes and launchers are out of scope. Research date: 2026-12-14. Where a claim rests only on memory or secondary sources, it is marked as such or moved to Gaps.

## 1. Earliest precursors (late 1990s to 2008): typing search terms into the address bar

### Takeaway
Typing plain words into the address bar was common by 1998. Netscape's "Internet Keywords" (Smart Browsing, Communicator 4.06/4.5, 1998), RealNames "Internet Keywords" in IE5, and IE's AutoSearch all did it, and Mozilla/Firefox later did it through keyword.URL and Google "I'm Feeling Lucky". These were fallbacks that sent non-URL input to a keyword service or search engine. The real UI change came in 2008 with Firefox 3's AwesomeBar (history and title matching in the URL bar) and Chrome's omnibox (one field designed for both URLs and search).

### Cited Findings
**Netscape (1998)**
- Netscape "Smart Browsing" had three parts: Internet Keywords, What's Related and NetWatch. Search Engine Watch (July 1998) described Internet Keywords as letting people type search terms into the browser's Location field and land on relevant pages. — [Search Engine Watch](https://searchenginewatch.com/?p=31708); [InternetNews: Netscape Announces Communicator Upgrades](https://www.internetnews.com/it-management/netscape-announces-communicator-upgrades)
- Smart Browsing first appeared in Communicator 4.06 and was carried into Communicator 4.5. The keyword database launched with "more than 1.5 million unique keywords". — [InternetNews: Netscape Debuts Communicator 4.5 Beta](https://www.internetnews.com/developer/netscape-debuts-communicator-4-5-beta/) (secondary, contemporary trade press)
- TidBITS (Oct 1998) noted the feature was on by default and that "each typed address passes through Netscape's keyword server", and suggested turning it off for privacy. — [TidBITS, Oct 1998](https://tidbits.com/1998/10/26/expansive-communicator-4-5-limited-to-powerpc-only-2/)
- Communicator 4.5 final (English) shipped in October 1998. — [CBS News, Oct 1998](https://www.cbsnews.com/news/netscapes-new-communicator-45-22-10-1998); [Impress Forest Watch, Oct 1998 (Japanese)](https://forest.watch.impress.co.jp/article/1998/10/19/communicator45.html)
- Mozilla kept an "Internet Keywords" end-user doc in its archive, showing the Netscape-era feature continued into Mozilla. — [mozilla.org archive: Internet Keywords](https://www-archive.mozilla.org/docs/end-user/internet-keywords) (only the existence of the page was confirmed; the page itself was not read)

**RealNames / Internet Explorer (1996–2002)**
- RealNames (founded 1996) ran a paid, keyword-based naming system that translated words typed into IE's address bar into destination sites; its keywords were also called "Internet Keywords". — [Wikipedia: RealNames](https://en.wikipedia.org/wiki/RealNames) (lead only)
- Directions on Microsoft (April 2000): Microsoft bought 20% of RealNames and built its keyword technology into IE and MSN; typing "Ford Explorer" into the IE 5.0 address bar went to Ford's page. — [Directions on Microsoft, 2000](https://www.directionsonmicrosoft.com/reports/internet-keywords-promise-to-simplify-web-search/)
- RealNames keyword pricing: $49/year (Basic) and $299/year (Keywords Plus). — [Computerworld: RealNames makes web searches easier](https://www.computerworld.com/article/1422243/realnames-makes-web-searches-easier.html)
- Microsoft's documentation describes IE "AutoSearch": text in the address bar that does not resolve as a web address, or that starts with "?", "search", "find" or "go", goes to the default search provider. — [Microsoft TechNet: Working with Automatic Search](https://technet.microsoft.com/en-us/library/cc939853.aspx); [Microsoft TechNet: Customizing Internet Explorer Search](https://technet.microsoft.com/en-us/library/bb496405.aspx)
- A Microsoft IE team member's blog, written soon after Chrome's launch (comments dated Sept 9, 2008), claims "IE has *always* had a combination address-bar/search box (this goes back to at least IE6)": single words were tried as sites first and then searched, and multi-word input went straight to the search engine. It also says IE "has had [keyword search shortcuts] at least since IE6, but it requires delving into the registry." — [MSDN blog "justsean": Little things you may not have noticed in IE8: Part 4 – OmniBox™](https://learn.microsoft.com/en-us/archive/blogs/justsean/little-things-you-may-not-have-noticed-in-ie8-part-4-omnibox)

**Mozilla / Firefox**
- Early Firefox (Phoenix through about Firefox 1.5) sent location-bar keyword input to Google "I'm Feeling Lucky" (bug 172389). Later versions through 3.6 used Google "Browse by Name". Firefox 4 (2011) switched to a normal Google results page for input it did not recognize as a URL. — [Mozilla Support forum answers](https://support.mozilla.org/kn/questions/804662); [Mozilla Support: Reset location bar search provider](https://support.mozilla.org/en-US/kb/forum-response-reset-location-bar-search-provider) (community support answers, secondary)
- A 2004 Bugzilla request to drop "I'm Feeling Lucky" as the default location-bar search was closed WONTFIX. — [Bugzilla 233541](https://bugzilla.mozilla.org/show_bug.cgi?id=233541) (summarized from search snippet)

**Firefox 3 "AwesomeBar" (2008)**
- Mozilla's own blog post "A Little Something Awesome about Firefox 3" (April 21, 2008) introduced the revamped URL bar. It autocompletes on any part of the URL or page title, not just the start of the URL. — [Mozilla Blog, 2008-04-21](https://blog.mozilla.org/blog/2008/04/21/a-little-something-awesome-about-firefox-3/); [dubroy.com: Firefox 3 Awesomeness](https://dubroy.com/blog/firefox-3-awesomeness/)
- The name "AwesomeBar" began as an informal internal name. Softpedia (May 2008), citing Webware's Rafe Needleman after he spoke with Mike Beltzner and Mike Schroepfer, said engineers called it the "awesome bar" and that an official name was still expected. — [Softpedia](https://news.softpedia.com/news/Firefox-Really-Proud-of-Its-Awesome-Address-Bar-85687.shtml); [mozilla.dev.apps.firefox thread on naming](https://groups.google.com/g/mozilla.dev.apps.firefox/c/M5PqXy44d20/m/rzMre6SBkbQJ)
- It was divisive: InformationWeek published tips on turning it off, and a Bugzilla bug recorded users asking for the Firefox 2 behavior back. — [InformationWeek](https://www.informationweek.com/it-sectors/firefox-3-video-tour-the-awesome-awesomebar); [Bugzilla 434267](https://bugzilla.mozilla.org/show_bug.cgi?id=434267)
- Firefox 3 still shipped a separate search box. Firefox did not hide it by default until Firefox 57 in 2017 (see section 3).

### Inferences
- "Search from the address bar" was a fallback for keyword or failed lookups as early as 1998. What was new in 2008 was a single field designed for both jobs, with a ranked suggestion dropdown and no separate search box.
- The keyword era (Netscape, RealNames) was commercial: typed words became a paid navigation namespace. RealNames' collapse (it shut down in 2002 after Microsoft ended the deal, per Wikipedia) ended that model. The 2002 date is from Wikipedia only and is unverified.

### Gaps
- Exact IE version that first shipped AutoSearch. The sources say "at least IE6" (Microsoft blogger) and show RealNames in IE5 (2000 report). IE4 (1997) is commonly credited, but no primary source was found.
- Opera's early address-bar search shortcuts (e.g. "g query" in Opera 5–7 era) were not verified with a source.
- The Netscape primary page for Smart Browsing was not retrieved, only contemporary press.
- Firefox 3 final release date (June 17, 2008) is from memory and was not re-sourced here.

## 2. Google Chrome's omnibox (September 2008): who built it and the name "omnibox"

### Takeaway
Chrome launched on September 2, 2008 (Windows beta) with an "omnibox" that merged the location and search fields. Peter Kasting's own 2017 internal history credits the idea to early Chrome brainstorming, the name "Psychic omnibox" to Brian Rakowski ("brakowski"), tab-to-search to Rakowski, Glen Murphy and "acw", and the implementation to Peter Kasting, Scott ("sky") and Brett Wilson ("brettw"). "Omnibox" is not a Google-invented word: Microsoft's IE team was joking about an "OmniBox™" within days of launch, and the word existed before. But Chrome made it the common name for the unified bar.

### Cited Findings
- Chromium's design doc: "The purpose of Chromium's omnibox is to merge both location and search fields"; "Combining the two does not just serve novice users, it reduces cognitive load for more advanced users." Single words default to search (with a background DNS check for intranet hosts). Chromium chose "accelerate my typing" over showing results in the box. — [Chromium: Omnibox UX design doc](https://www.chromium.org/user-experience/omnibox/)
- **Primary source on origins:** "Omnibox Docs Part 1: Overview", by "pkasting@" (Peter Kasting), March 24, 2017. Its "Brief History" section (marked "TODO detail, correct time ordering") lists, in order:
  - "Usage of Firefox flags, customizations to combine boxes"
  - "mconnor 'inline autocomplete will never be on by default in any browser'" (mconnor = Mike Connor of Mozilla)
  - "Proposal in early Chrome brainstorming"
  - "'Psychic omnibox' name (brakowski)"
  - "Early UI mocks"
  - "Tab-to-search invention (brakowski/glen/acw)"
  - "Implementation (pkasting, sky, brettw)"
  - "Search and navsuggestions (kochi?)"
  - later: "UX redesign by alcor", HistoryQuickProvider (mrossetti), ShortcutsProvider (georgey), ZeroSuggest (hfung), and on Dec. 6, 2016, "Full-time omnibox team formally created"
  — [Google Doc: Omnibox Docs Part 1: Overview (pkasting, 2017)](https://docs.google.com/document/d/1Dk_U-zXiMFynKOYYKrS6VKUXrON_ta2mYnAyHa-Uvc0/)
- The same doc states the goal: "Combining search and address inputs into one control eliminates a blocking decision the user would otherwise have to make to begin each such interaction." — [same doc](https://docs.google.com/document/d/1Dk_U-zXiMFynKOYYKrS6VKUXrON_ta2mYnAyHa-Uvc0/)
- Chrome was started in 2006 by a small team of ex-Firefox engineers at Google led by Ben Goodger and Darin Fisher. — [Addy Osmani: Google Chrome at 17](https://addyosmani.com/blog/chrome-17th/) (secondary, by a Chrome team member)
- Glen Murphy was the early Chrome team's designer ("our designer"). — [neugierig.org: Chrome, 10 years later (Evan Martin's blog)](https://neugierig.org/software/blog/2022/12/chrome.html)
- **Scott McCloud comic:** a 38-page comic ("Words by the Google Chrome team, comics adaptation by Scott McCloud") under a CC BY-NC-ND 2.5 license. It leaked on Sept 1, 2008, before the official launch. — [Google Books: Google Chrome comic](https://www.google.com/googlebooks/chrome/); [scottmccloud.com/googlechrome](https://scottmccloud.com/googlechrome); [TechCrunch, 2008-09-01](https://techcrunch.com/2008/09/01/no-joke-google-introduces-its-own-browser-with-a-cartoon/); [Computer History Museum catalog 102727412](https://www.computerhistory.org/collections/catalog/102727412)
- Contemporary readers of the comic said pages 19 and 21 stressed that the browser remembers history and suggests search terms, and that the comic explained "omni" as meaning "all" and showed title matching ("digital camera" matching a page titled "Canon Digital Camera"). — [MetaFilter thread](https://metafilter.com/74556/Google-Chrome) (secondary; the comic panels are images and could not be machine-read)
- Matt Cutts' blog has a video segment titled "Ben Goodger talks about the Omnibox". — [Matt Cutts: My Five Months With Google Chrome](https://www.mattcutts.com/blog/five-reasons-to-use-google-chrome/) (title only seen in a search snippet)
- Chromium Blog, Sept 17, 2008 ("DNS Prefetching"): Chrome "pre-resolves the host names in URLs suggested by the omnibox while the user is typing". A Sept 9, 2008 post, "Taking Suggestions on Suggest", covers suggest behavior (body text not retrievable). — [Chromium Blog, Sept 2008 archive](https://blog.chromium.org/2008/09/)
- **"Omnibox" outside Google:** a Microsoft IE team blog post titled "Little things you may not have noticed in IE8: Part 4 – OmniBox™" says "reviewers starting going nuts over the Omnibox™" and jokes "OmniBox™ + AwesomeBar™ == Smart Address Bar". It concedes "Chrome's Omnibox gets one thing right – the autocomplete behavior". IE8's internal shared dropdown was called the "GUP, or Grand Unified Picker". — [MSDN justsean blog](https://learn.microsoft.com/en-us/archive/blogs/justsean/little-things-you-may-not-have-noticed-in-ie8-part-4-omnibox)
- **Contemporary 2008 reviews:**
  - BetaNews (Tim Conneally, Sept 3, 2008) said Google search was folded into the address bar, "the 'Omnibox'", and that one typed letter brings up recent sites and popular searches. — [BetaNews review](https://betanews.com/2008/09/03/review-the-first-google-chrome-beta)
  - TechCrunch (Sept 2, 2008) said the omnibox takes a URL or a search and detects site search engines (e.g. search Amazon from the bar). — [TechCrunch](https://techcrunch.com/2008/09/02/giving-google-chrome-a-spin-this-thing-moves-fast/)
  - Computerworld (Preston Gralla) called the address bar one of Chrome's nicer features. — [Computerworld](https://www.computerworld.com/article/1578059/review-google-s-chrome-the-first-true-web-2-0-browser.html)
  - MIT Technology Review covered the launch as "Google rewires the browser". — [Technology Review, 2008-09-03](https://www.technologyreview.com/2008/09/03/33580/google-rewires-the-browser/) (content not read)
- Google's launch announcements: "A fresh take on the browser" (Official Google Blog, Sept 1, 2008) and "Google Chrome: Our Fresh Take on the Browser" (Google Open Source Blog, Sept 2, 2008). — [Google Open Source Blog](https://opensource.googleblog.com/2008/09/google-chrome-our-fresh-take-on-browser.html); [Datamation](https://www.datamation.com/?p=4199)

### Inferences
- The omnibox was a team product, not one person's. Going by Kasting's own list: concept from early brainstorming (2006–07), named by PM Brian Rakowski, tab-to-search by Rakowski, Glen Murphy and acw, and coded by Peter Kasting with sky and brettw. Ben Goodger led the browser UI overall and presented the omnibox publicly. The handles "sky" and "acw" are not resolved to full names here.
- Kasting's note that Firefox users already used "flags, customizations to combine boxes", plus the mconnor quote, suggests the Chrome team saw itself as making default what Firefox power users already had, and doing it against Mozilla's stated view on inline autocomplete.
- "Omnibox" as Chrome's feature name was public by Sept 2–3, 2008 (reviews, comic). The IE team's ™ marks are a joke, not a real trademark.

### Gaps
- The comic panels' exact omnibox text, and which engineer is drawn on them, could not be read (they are images). Treat "pages 19 and 21" as secondary.
- No primary source found for who first said "omnibox", other than Kasting's "'Psychic omnibox' name (brakowski)".
- No pre-2008 use of "omnibox" in a browser context was found. General earlier uses of the word (e.g. in software UIs) were not researched.
- The text of the Ars Technica 2008 Chrome review was not retrieved.

## 3. The separate search box disappears: Safari, IE, Firefox, Opera, Edge, mobile

### Takeaway
After Chrome (2008), the other major browsers dropped their separate search boxes over about nine years: IE9 "One Box" (March 2011), Safari 6 on OS X Mountain Lion/Lion (July 2012), iOS 7 Safari (Sept 2013), and Firefox 57 Quantum (Nov 2017), which hid the search bar by default for new profiles. By late 2017 every major desktop browser defaulted to one unified field. Opera's Chromium-based versions kept an optional search box inside the address bar until about Opera 126.

### Cited Findings
**Internet Explorer 9 "One Box" (beta Sept 2010, final March 2011)**
- IE9's One Box merged the address bar and search box: text that does not look like a URL goes to the selected search provider. — [ITPro Today: IE9 Feature Focus: One Box](https://itprotoday.com/windows-server/internet-explorer-9-feature-focus-one-box); [Microsoft TechNet: IE9 "Clean, with a focus on your websites"](https://learn.microsoft.com/en-us/previous-versions/windows/internet-explorer/ie-it-pro/internet-explorer-9/gg619382(v=technet.10))
- One-word intranet names became searches in IE9 and later, which needed a Microsoft KB workaround. — [Microsoft KB 2411821](https://support.microsoft.com/en-us/kb/2411821)
- The One Box was private by default: no keystrokes went to the search provider for suggestions unless the user turned that on. — [IEBlog: user experiences listen learn refine](https://learn.microsoft.com/en-us/archive/blogs/ie/user-experiences-listen-learn-refine)
- IE9 Beta launch post on IEBlog. — [IEBlog: IE9 Beta Available for Download](https://learn.microsoft.com/vi-vn/archive/blogs/ie/putting-sites-at-the-center-of-the-browsing-experience-using-the-whole-pc-ie9-beta-available-for-download)
- Before that, IE8 (2009) kept a separate search box but gave the address bar search via "?" and a shared dropdown. — [MSDN justsean](https://learn.microsoft.com/en-us/archive/blogs/justsean/little-things-you-may-not-have-noticed-in-ie8-part-4-omnibox); [IEBlog: IE8 Smart Address Bar](https://learn.microsoft.com/en-us/archive/blogs/ie/the-ie8-smart-address-bar-part-1-navigate-easier-and-faster)

**Safari 6 (July 25, 2012, Mountain Lion; also for Lion)**
- Safari 6 replaced the separate URL and search fields with one "Smart Search Field". AppleInsider had reported it from developer previews (then "Safari 5.2") in March 2012. — [AppleInsider, 2012-03-01](https://appleinsider.com/articles/12/03/01/inside_os_x_108_mountain_lion_safari_52_gets_a_simplified_user_interface_with_new_sharing_features); [TidBITS: What's New in Mountain Lion's Safari 6 (2012-07-27)](https://tidbits.com/2012/07/27/whats-new-in-mountain-lions-safari-6/)
- TNW's review (July 2012) treated the unified field as the main change, "Spotlight, but for browser stuff only". Engadget said the behavior "will be familiar to users of Firefox's Awesome Bar or Chrome's unified search/address field, but it's new for Safari." TidBITS noted the search-engine menu was moved into Preferences. — [TNW review](https://thenextweb.com/news/tnw-review-safari-6-0-is-the-best-version-of-apples-browser-yet); [Engadget: Mountain Lion 101: Safari](https://www.engadget.com/2012/07/26/mountain-lion-101-safari/); [TidBITS](https://tidbits.com/2012/07/27/whats-new-in-mountain-lions-safari-6/)
- Some users pushed back. — [Apple Discussions: "What's the advantage of the unified address/search bar?"](https://discussions.apple.com/thread/4167767)

**iOS 7 Safari (announced June 2013, shipped Sept 2013)**
- iOS 7 Mobile Safari replaced its two-field layout with a unified smart search field, which hides as you scroll. — [AppleInsider, 2013-06-20](https://appleinsider.com/articles/13/06/20/inside-ios-7-safari-gains-portrait-fullscreen-unified-search-bar-visual-tabs); [iMore iOS 7 preview](https://imore.com/ios-7-preview-safari-amps-search-tabs-sharing-reading-and-more); [SlashGear](https://www.slashgear.com/ios-7-safari-gets-slick-new-tabs-smart-search-box-more-10285794)

**Firefox 57 "Quantum" (Nov 14, 2017)**
- The search bar was hidden by default on new installs/profiles starting in Firefox 57 (Photon UI); upgraders kept theirs. Users could restore it via Customize or the "Add search bar in toolbar" option. — [Bugzilla 1393437 / related](https://bugzilla.mozilla.org/show_bug.cgi?id=1393437); [Liliputing, Sept 2017](https://liliputing.com/2017/09/firefox-57-ditches-search-bar-can-re-enabled.html); [Slashdot/BleepingComputer: "Firefox 57 Will Hide Search Bar and Use a Uni-Bar Approach, Like Chrome"](https://news.slashdot.org/story/17/09/08/2330232/firefox-57-will-hide-search-bar-and-use-a-uni-bar-approach-like-chrome); [gHacks, June 2017](https://www.ghacks.net/2017/06/09/firefoxs-search-box-future-unclear/)
- Mozilla's later "Quantum Bar"/"Megabar" redesigns are not covered here.

**Opera**
- A 2015 Vivaldi forum post called Opera "the last major browser mixing search and address bar" (i.e. it still had a separate box). An Opera forum thread says the separate search box was removed in Opera 126, along with the opera://flags/#search-box-in-address-bar flag. — [Vivaldi forum](https://forum.vivaldi.net/post/22468); [Opera forums](https://forums.opera.com/post/264124) (user forums, secondary; version number not checked against Opera release notes)

### Inferences
- Rough order of adoption as the default: Chrome (Sept 2008) → IE9 (Mar 2011) → Safari desktop (Jul 2012) → Safari iOS (Sept 2013) → Firefox new profiles (Nov 2017). Edge launched in 2015 already unified (see Gaps), so Firefox 57 in November 2017 is the reasonable date for "every major browser defaults to an omnibox". Opera is a partial exception with an optional in-bar search box.
- Reviewers used Chrome and Firefox as the reference point when Apple adopted it, so by 2012 the unified bar was seen as the norm.

### Gaps
- **Edge (2015):** that Edge launched with Windows 10 on July 29, 2015 with a single address/search bar is from memory; no source was retrieved.
- **Opera 15 (July 2013, first Chromium-based Opera):** whether it shipped with a separate search box by default was not verified.
- **Mobile:** Chrome for Android (Feb 2012 beta) and Android's stock browser were not researched; neither was IE Mobile.
- IE9 final date (March 14, 2011) and IE9 Beta date (Sept 15, 2010) are from memory; the sources above confirm the feature, not the dates.

## 4. "Omnibar" vs "omnibox": earliest uses and contexts

### Takeaway
"Omnibox" is the Chrome team's term and was public by September 2, 2008. Microsoft's IE team used it ("OmniBox™") within days in a jokey post. Chromium's own design docs and code (OmniboxEditModel, OmniboxController) and the chrome.omnibox extension API made it official vocabulary. "Omnibar" shows up mostly as an informal or third-party variant (a Firefox add-on, generic UX writing, Vimium's "Vomnibar"). No authoritative earliest date for "omnibar" was found.

### Cited Findings
- Chrome's extension docs: the omnibox API "allows you to register a keyword with Google Chrome's address bar, which is also known as the omnibox." — [Chrome Developers: chrome.omnibox](https://developer.chrome.com/docs/extensions/reference/api/omnibox)
- A Chromium design page for the Omnibox extension API (status: "Dream phase") set two goals: keyword command hooks, and being "a full omnibox provider, with autocomplete matches". — [Chromium: Omnibox API (APIs under development)](https://www.chromium.org/developers/design-documents/extensions/proposed-changes/apis-under-development/omnibox-api/)
- Chromium code class names (OmniboxEditModel, OmniboxController, OmniboxViewWin) — [pkasting Omnibox Docs Part 1](https://docs.google.com/document/d/1Dk_U-zXiMFynKOYYKrS6VKUXrON_ta2mYnAyHa-Uvc0/)
- A Firefox add-on named "Omnibox" (by lkuechler) is on AMO, and a 2014 Mozilla support thread refers to the "Omnibar" add-on as another name for it, so Firefox users borrowed the term for add-ons that brought Chrome-style behavior to Firefox. — [AMO: Omnibox versions](https://addons.mozilla.org/en-US/firefox/addon/omnibox/versions); [Mozilla Support thread](https://support.mozilla.org/bs/questions/1009100)
- Vimium (a Chrome extension) calls its keyboard-driven URL/tab/bookmark launcher the "Vomnibar", a play on "omnibar". — [egghead: Vomnibar](https://beta.egghead.io/lessons/open-tabs-browser-history-and-bookmarks-with-the-vomnibar~29rv4) (this is where the browser omnibox overlaps with the command-palette lineage)
- Memex (WorldBrain) has a source file `omnibar.js`, showing developers use "omnibar" for omnibox-style features. — [GitHub: Memex omnibar.js](https://www.github.com/digi0ps/Memex/blob/master/src/omnibar.js)
- eWeek ran "Google Chrome 11 Will Have an Omnibox (Fear Not)", showing "omnibox" as a general noun in the trade press by about 2011. — [eWeek](https://www.eweek.com/ja/search-engines/google-chrome-11-will-have-an-omnibox-fear-not/) (title only; content and subject not checked)

### Inferences
- "Omnibar" looks like a later, informal variant (box → bar, by analogy with "address bar"/"AwesomeBar"), used for third-party add-ons and in general UX writing, not by browser vendors for their own product. Apple says "Smart Search Field", Microsoft said "One Box", Mozilla says "address bar" (formerly "AwesomeBar"), and Google says "omnibox"/"address bar".
- Vimium's Vomnibar is one documented cross-influence from the browser omnibox to keyboard launcher/command-palette UIs.

### Gaps
- The often-repeated claim that a Firefox add-on named "Omnibar" appeared around 2010 was not confirmed with a dated primary source. Its AMO page and first-release date were not retrieved.
- The first Chrome release with chrome.omnibox (believed experimental in Chrome 6–8 in 2010 and stable around Chrome 9 in early 2011) was not confirmed; Chrome extension release notes would settle it.
- No dictionary or corpus search (OED, Google Books Ngram) was done for the earliest general use of "omnibox" or "omnibar".
