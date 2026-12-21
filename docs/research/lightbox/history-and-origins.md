# A photographer's word, made famous by one blogger's script

"Lightbox" as a web pattern starts with **Lightbox JS by Lokesh Dhakar, which he emailed to a few design bloggers on 29 December 2005** (not earlier in 2005, and not 2006 as some retellings say). He wrote it because a blog redesign changed his column width and broke his inline images, so he made thumbnails that open the full image "above, being overlayed on the page." It spread within days through del.icio.us, and by **April 2006** other developers were already calling it "the Lightbox technique" and shipping clones: GreyBox, ThickBox, then Slimbox, Fancybox, Colorbox and hundreds more. The word itself is older: in photography a light box is the glowing table used to view slides, and **stock photo sites already used "lightbox" for a saved selection of pictures** (Shutterstock had "My Lightboxes" by April 2004). Dhakar never said in any source found why he picked the name, so the photographic link is a reasonable inference, not a documented fact. Over time the word widened from "an enlarged photo over a dimmed page" to "any box over a dimmed page", which is why NN/g and marketing tools now use it for dialogs and signup popups too.

## Before the web: the light box on a photographer's desk

A light box is "a container with several lightbulbs and a pane of frosted glass on the top that is used by photography professionals viewing transparent films, such as slides"; laid flat, it's also called a light table ([Wikipedia, Lightbox](https://en.wikipedia.org/wiki/Lightbox)). For most of the 20th century photographers, editors and art directors reviewed transparencies on light tables rather than projecting them (a 1955 US Forest Service photo shows a portable light table for viewing transparencies in the field: [Flickr, USDA Forest Service](https://www.flickr.com/photos/151887236@N05/33423144896)).

Digital stock photography took the word with it, for the act of picking pictures out of a pile:

- PhotoDisc's CD catalogues in the 1990s came with an image browser called **LightBox**, according to a 2002 trade article by type designer Nick Shinn ([Nick Shinn, "Art from Turmoil", Graphic Exchange, 2002](https://shinntype.com/wp-content/uploads/2022/06/Turmoil.pdf)). This is a secondary account written years later.
- Shutterstock's site in April 2004 had a "My Lightboxes" page: "you don't have any lightboxes right now. To create your first lightbox, please pick a photo and click on the 'Add to Lightbox' link below it" ([Shutterstock, archived 3 April 2004](https://web.archive.org/web/20040403213946/http://shutterstock.com:80/lightboxes.mhtml)). Corbis later had the same feature ([Corbis, My Lightboxes, archived 2011](https://web.archive.org/web/20111116043111/http://corbis.com:80/Lightboxes/MyLightboxes.aspx)).

So in 2005 a web designer would already have known "lightbox" as a photo word, but it meant a collection or a viewing table, not an overlay.

## December 2005: Lightbox JS

Dhakar tells the story in the README of the archived original repository ([lokesh/lightbox README](https://github.com/lokesh/lightbox)):

- "In December 2005, I began tinkering around with the idea. I was redesigning my blog and my new design introduced a different column width for the content. This caused the images in the posts to overflow." Instead of resizing every image, he "replaced the full-size images in the post with thumbnails and had a click reveal the full-size images. But this time, the images would display above, being overlayed on the page."
- On **29 December 2005** he emailed "a few of my favorite design bloggers": "I've written a little script to help people, mainly bloggers, handle large images. Its a little faux-popup effect with Javascript." The same day Todd Dominey reported the first bug (an endless progress bar in Safari) and Jonathan Snook asked for the first feature (a way to close the overlay before the image loads).
- On 30 December a reader worried that people would "click the back button and completely leave your site" when a big picture covered everything, the usability problem lightboxes still have.
- The script "started picking up traction incredibly fast thanks to del.icio.us"; by 2 January 2006 someone asked whether it could "load another html instead of an image," the request that later turned lightboxes into general-purpose dialogs. Dhakar says he has "about 10,000 emails related to Lightbox."

The earliest archived copy of the project page (1 January 2006) shows what the first version was: "Lightbox JS is a simple, unobtrusive script used to overlay images on the current page." You added `rel="lightbox"` to a link, and the "shadow" over the page was a tiled PNG called `overlay.png`, "80% opacity, black tile" ([huddletogether.com/projects/lightbox, archived 1 January 2006](https://web.archive.org/web/20060101024836/http://www.huddletogether.com:80/projects/lightbox/)). The changelog's first entries are dated 31 December 2005. His blog post announcing it is dated 2 January 2006 ([Lokesh Dhakar, "Lightbox JS"](https://lokeshdhakar.com/lightbox-js/); [blog index](https://lokeshdhakar.com/blog/)).

**Lightbox JS v2.0** followed on **28 March 2006** ([blog index](https://lokeshdhakar.com/blog/)), built on Prototype and script.aculo.us, adding image sets with previous/next navigation (`rel="lightbox[roadtrip]"`), captions from the link's `title`, "fancy pants transitions", and, in v2.02, keyboard navigation ([huddletogether.com/projects/lightbox2, archived 5 April 2006](https://web.archive.org/web/20060405001630/http://www.huddletogether.com:80/projects/lightbox2/)). That version defined the look everyone copied: dark overlay, white-framed photo, caption, arrows, close button. The script was rewritten for jQuery in April 2012 ([Wikipedia, Lightbox (JavaScript)](https://en.wikipedia.org/wiki/Lightbox_(JavaScript))) and is still maintained as Lightbox2 under the MIT licence ([Lightbox2](https://lokeshdhakar.com/projects/lightbox2/)).

**The name.** Dhakar's README says the script "went on to spawn 100s of imitators and become a standard pattern on the web, with the term *lightbox* added to the lexicon" ([README](https://github.com/lokesh/lightbox)), but none of his pages found explain why he chose the word. A 2013 profile only says he "had the good fortune to name it 'lightbox'," which was "easy to find on search engines" ([Michael Dain, "Interface hero: Lokesh Dhakar and lightbox.js", 2013](https://michaeldain.com/2013/04/interface-hero-lokesh-dhakar-and-lightbox-js/)); that profile also misdates the script to December 2006, so treat it with care.

## 2006–2013: the clones turned a script into a pattern

| Script | Author | First seen | What it added | Source |
|---|---|---|---|---|
| Lightbox JS | Lokesh Dhakar | 29 Dec 2005 | images over an 80% black overlay | [README](https://github.com/lokesh/lightbox) |
| Lightbox JS v2 | Lokesh Dhakar | 28 Mar 2006 | image sets, transitions, keys | [archived page](https://web.archive.org/web/20060405001630/http://www.huddletogether.com:80/projects/lightbox2/) |
| ThickBox | Cody Lindley | 24 Apr 2006 | jQuery, about 20 KB, HTML pages via AJAX as well as images | [codylindley.com, archived](https://web.archive.org/web/20060427064338/http://codylindley.com/Javascript/257/thickbox-one-box-to-rule-them-all) |
| GreyBox | Amir Salihefendic (Orangoo Labs) | by Jul 2006 | "A pop-up window that doesn't suck": external pages in an overlay, "inspired by Lightbox" and Mac OS X sheets | [orangoo.com, archived](https://web.archive.org/web/20060702203229/http://orangoo.com/labs/GreyBox/) |
| Slimbox | Christophe Beyls | by Nov 2006 | "the ultimate lightweight Lightbox clone", 7 KB on MooTools; arrow keys and Esc | [digitalia.be, archived](https://web.archive.org/web/20061105105205/http://www.digitalia.be/software/slimbox) |
| FancyBox | Janis Skarnelis | Mar 2008 | jQuery "image zooming", "inspired by many other lightbox-like tools" | [fancy.klade.lv, archived](https://web.archive.org/web/20080321164814/http://fancy.klade.lv/) |
| ColorBox | Jack Moore | by Mar 2009 | "customizable lightbox plugin for jQuery": photos, AJAX, inline and iframe content | [colorpowered.com, archived](https://web.archive.org/web/20090307150143/http://colorpowered.com/colorbox/) |
| Magnific Popup | Dmitry Semenov | by Feb 2013 | responsive, touch-friendly | [dimsemenov.com, archived](https://web.archive.org/web/20130212035659/http://dimsemenov.com/plugins/magnific-popup/) |

ThickBox's launch post is the best evidence of how fast the word turned generic. Four months after Lightbox JS, Lindley wrote: "If you're like me, then your excitement is on a downward spiral as it pertains to the Lightbox technique. I'm not totally sick of the ongoing variations, but almost," and called ThickBox "my own little twist on the Lightbox technique," "bridging the gap between Greybox and Lightbox functionality" ([codylindley.com, 24 April 2006](https://web.archive.org/web/20060427064338/http://codylindley.com/Javascript/257/thickbox-one-box-to-rule-them-all)). ThickBox and GreyBox are also where the lightbox stopped being only for photos: both showed HTML pages, which is the root of today's "lightbox = any dimmed popup" usage.

Big sites followed. Facebook tested a pop-up "Photo Theater" in late 2010 and rolled out a photo viewer the press called a lightbox in early 2011 ([Facebook Engineering, "Developing Facebook's New Photo Viewer", 10 February 2011](https://engineering.fb.com/2011/02/10/web/developing-facebook-s-new-photo-viewer); [VentureBeat](https://venturebeat.com/social/facebook-lightbox)); in August 2011 it swapped the black background for white ([TechCrunch, 26 August 2011](https://techcrunch.com/2011/08/26/facebook-photos-get-another-size-boost/)).

## The meaning widened, and sources disagree on it

- **NN/g, 2015:** "An overlay refers to a content box that is displayed on top of another page ... Often the rest of the background page is obscured, leading to the use of the term 'lightbox'" for "this visual effect of heightened focus" ([Kathryn Whitenton, "Overuse of Overlays: How to Avoid Misusing Lightboxes", NN/g, 25 May 2015](https://www.nngroup.com/articles/overuse-of-overlays/)). Here "lightbox" means any overlay with a dimmed background, not a media viewer.
- **NN/g, 2025:** the UI elements glossary defines a lightbox as "An overlay that does not occupy the full screen", noting (per a search summary) that it's sometimes associated with multimedia and used interchangeably with overlay and popup ([NN/g, User-Interface Elements: Glossary, 28 February 2025](https://www.nngroup.com/articles/ui-elements-glossary/)). NN/g's popups article treats the dimmed background as the defining feature and says lightboxes are often, but not always, modal ([NN/g, Popups: 10 Problematic Trends](https://www.nngroup.com/articles/popups/)).
- **Marketing tools:** the Popup Plugin article in the issue calls a lightbox "a type of modal" and "a type of popup" where "the background of the site dims or blurs" ([Popup Plugin, March 2026](https://popup-plugin.com/blog/website-overlays-explained/)); it contradicts itself on closing behaviour, as the issue notes.
- **Component libraries and galleries** keep the narrow meaning: Lightbox2, Fancybox and Magnific Popup are media viewers first, and The Component Gallery lists "modal" with the aliases dialog, popup and modal window, not lightbox ([Component Gallery, Modal](https://component.gallery/components/modal/)).

For the dictionary, the narrow meaning (an enlarged image or video over a dimmed page, opened by the user) is the historically original one and the one that matches the issue. The wide meaning should be listed under "how naming differs".

## Behaviour and accessibility facts for the entry

- **Closing.** NN/g recommends a visible close command, a clearly separated box with "translucent shading," and making the overlay usable by keyboard, "including closing it with the Escape key" ([NN/g, 2015](https://www.nngroup.com/articles/overuse-of-overlays/)). Slimbox already added "left and right arrow keys ... to navigate through images, and the ESC key ... to close" in 2006 ([digitalia.be](https://web.archive.org/web/20061105105205/http://www.digitalia.be/software/slimbox)).
- **Focus and inertness.** A lightbox is a modal dialog for accessibility purposes: "Windows under a modal dialog are inert," focus moves into it, Tab stays inside, and Escape closes it ([WAI-ARIA APG, Dialog (Modal)](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)). On the web, `<dialog>` with `showModal()` gives this behaviour and a `::backdrop` for the scrim ([MDN, ::backdrop](https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop)).
- **Graceful fallback.** Lightbox JS's thumbnails were ordinary links to the image file, so with JavaScript off the image just opened as a page; Dhakar names this as one reason it caught on ([README](https://github.com/lokesh/lightbox); [Wikipedia](https://en.wikipedia.org/wiki/Lightbox_(JavaScript))).
- **The scrim.** The original "shadow" was an 80% black tile; Thickbox, Slimbox and the rest kept a dark overlay, and NN/g's name for the effect ("lightbox") literally comes from it. The [Scrim report](../scrim/history-and-origins.md) covers the layer itself.

## Suggested anecdote text

**Short:** Lightbox is named after a photographer's light box, the glowing table for viewing slides. Lokesh Dhakar wrote the first one in December 2005 because a blog redesign made his photos too wide for the column.

**Long:** In December 2005 Lokesh Dhakar redesigned his blog and found that the new, narrower column made his photos overflow. Rather than resize every image, he turned them into thumbnails that opened the full picture over a darkened page, emailed the script to a few design bloggers on 29 December, and named it Lightbox JS. Photographers had long used "light boxes" to view slides, and stock photo sites already called a saved selection of pictures a "lightbox". Thanks to the bookmarking site del.icio.us, the script spread within days, and by April 2006 another developer was already complaining that his "excitement is on a downward spiral as it pertains to the Lightbox technique" while launching a clone of his own. Hundreds of clones later, "lightbox" is the generic name for the pattern, and some people now use it for any popup over a dimmed page.

(Whether the name came from the photographic light box is not confirmed by Dhakar in any source found. The long version above says both facts without claiming one caused the other; keep it that way unless a source turns up.)

## Suggested timeline

- 20th century: photographers review slides on light boxes and light tables
- 1990s: PhotoDisc's CD image browser is called LightBox (secondary source)
- 2004: Shutterstock's "My Lightboxes" saves selections of stock photos
- 29 December 2005: Lokesh Dhakar emails Lightbox JS to design bloggers
- 28 March 2006: Lightbox JS v2.0 adds image sets and transitions
- 24 April 2006: ThickBox calls it "the Lightbox technique" and shows HTML pages too
- 2006–2009: GreyBox, Slimbox, FancyBox and ColorBox
- 2011: Facebook's photo viewer puts a lightbox photo viewer in front of hundreds of millions of users
- 2015: NN/g uses "lightbox" for any overlay with a dimmed background

## Reliability of the sources

- **Primary and strong:** Dhakar's own README with dated emails, his blog index, Wayback captures of the 2006 Lightbox, Lightbox 2, ThickBox, GreyBox, Slimbox, FancyBox and ColorBox pages, the 2004 Shutterstock page, Facebook's engineering post, NN/g, WAI-ARIA APG, MDN.
- **Secondary:** Wikipedia (Lightbox (JavaScript), Lightbox), the Nick Shinn trade article on PhotoDisc (written in 2002 about the 1990s), VentureBeat and TechCrunch on Facebook.
- **Weak:** Michael Dain's 2013 profile (gets the year wrong); the Popup Plugin article (marketing, self-contradictory); the NN/g glossary's extra notes on multimedia and interchangeable use came through a search summary, not a direct read.
- **Contradiction to note:** Dhakar's X account says he "wrote the original Lightbox script in 2006" (seen through a search summary, [x.com/lokesh](https://x.com/lokesh)); his README's dated emails show December 2005, with public attention from the first days of January 2006. Both are fair, depending on whether you count the private emails.

## Open questions

- Why did Dhakar choose "lightbox"? A direct question to him (he's active on X as @lokesh) would settle the photography link.
- Was there an earlier web overlay script called "lightbox" before December 2005? None was found, and Dhakar's README calls his "the original Lightbox script that introduced the concept of overlaying content on top of an existing page", which is his own claim.
- When did stock photo sites first use "lightbox" online? The Getty, Corbis and iStock Wayback searches timed out; only Shutterstock (2004) was confirmed.
