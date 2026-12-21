# Mainland Chinese podcasts and the term "power bar"

Method note: I re-downloaded every reachable feed from the earlier omnibar search and added several new ones, then searched each episode's title and show notes (HTML stripped) for: power bar / powerbar, 命令面板, 指令面板, 万能搜索, 万能框, 超级搜索, 全能搜索, 神力 (as in 神力搜索框), 快捷启动栏, Cmd+K / ⌘K, command palette, command bar, 命令栏, omnibar, omnibox, 多功能框, uTools and Raycast. Feeds searched in full (episode counts in brackets): IT 公论 (194), 太医来了 (124), 内核恐慌 (72), Anyway.FM (197), 枫言枫语 (180), 津津乐道 (309), 科技乱炖 (223), 编码人声 (65), 少数派播客 (154), 捕蛇者说 (67), What's Next｜科技早知道 (441), and newly 迟早更新 (232), 后互联网时代的乱弹 (257), 疯投圈 (153) and AI炼金术 (152, via its Ximalaya feed). I also searched Apple Podcasts episodes in the China store through the iTunes Search API (entity=podcastEpisode, country=cn) for "power bar", "powerbar", Raycast, 命令面板, 指令面板, uTools, Cmd+K, "command palette", 万能搜索, 启动器 and "Spotlight 搜索". Feeds hosted on feed.xyzfm.space (硬地骇客, 不合时宜, 无人知晓, 史蒂夫说, 代码之外, MacTalk·夜航西飞, Web Worker, 独立开发前线 and others) still refuse with HTTP 403 "denied by IP ACL = not in whitelist" whatever the user agent, so they could not be checked. Web searches restricted to xiaoyuzhoufm.com for "power bar", 命令面板 and Raycast returned no 小宇宙 pages at all, so search engines do not index 小宇宙 well enough for this.

## Which mainland episodes say "power bar" (or a Chinese rendering) in the title or show notes?

### Takeaway
None that I could verify. No checked feed, no Apple Podcasts China episode and no web-indexed 小宇宙 page uses "power bar", "Power Bar" or "powerbar" for the one-box UI, and none uses 神力搜索框, 万能搜索框, 万能框, 超级搜索框, 全能搜索栏, 命令面板, 指令面板, 快捷启动栏, Cmd+K or "command palette" either. The only new, related mainland episode is an AI炼金术 episode on Raycast AI and launcher products (June 2023), which uses "Launcher" and not "power bar".

### Cited Findings
- iTunes Search API, China store, episode search: "power bar", "powerbar", 命令面板, 指令面板, uTools, "Cmd+K", "command palette" and "Spotlight 搜索" return no Chinese-language episodes. "Raycast" returns one (below). "万能搜索" returns only an unrelated episode about Xiaohongshu as a search tool (巨头博弈 002, 9 Jan 2026), and "启动器" returns only unrelated uses (robots, stock markets, "cold start"). — [iTunes Search API](https://itunes.apple.com/search?term=power%20bar&entity=podcastEpisode&country=cn&limit=50)
- The only keyword hit across 15 full feeds was a false positive: Anyway.FM №182 (18 Jul 2024) mentions 神力科莎 (the Chinese name of the racing game Assetto Corsa). — [Anyway.FM RSS feed](https://anyway.fm/rss.xml)
- New related episode: AI炼金术 (AI Alchemy), 「去十年前的独立应用中找机会，Raycast AI "复活"效率工具的启发」 ("Looking for opportunities in standalone apps from ten years ago: what Raycast AI's 'revival' of productivity tools teaches us"), 3 June 2023, 58:03. The show notes say: 「典型的就是Raycast AI，作为一个Launcher类产品的老用户，我也掏钱买了Pro账号。所以我们第一篇，就聊聊为什么这样的产品，似乎总有机会更新换代，给新的公司和团队出头的机会。」 ("The typical case is Raycast AI. As a long-time user of Launcher-type products I paid for a Pro account myself. So in the first part we talk about why products like this always seem to get a chance at a generational refresh, giving new companies and teams a chance to break through."). The second half is about AI personas (Call Annie, Caryn AI). The notes point to an accompanying WeChat article (mp.weixin.qq.com/s/aSws-6rkTzFyndQFpfkjlw) and to the courses of 任鑫 and 徐文浩; the host is not named in this episode's notes. — [Apple Podcasts episode](https://podcasts.apple.com/cn/podcast/%E5%8E%BB%E5%8D%81%E5%B9%B4%E5%89%8D%E7%9A%84%E7%8B%AC%E7%AB%8B%E5%BA%94%E7%94%A8%E4%B8%AD%E6%89%BE%E6%9C%BA%E4%BC%9A-raycast-ai-%E5%A4%8D%E6%B4%BB-%E6%95%88%E7%8E%87%E5%B7%A5%E5%85%B7%E7%9A%84%E5%90%AF%E5%8F%91/id1671502201); [Ximalaya track 639052119](https://www.ximalaya.com/sound/639052119); [AI炼金术 Ximalaya feed](https://www.ximalaya.com/album/74194808.xml)
- Previously reported episodes (not re-reported here; see the earlier notes): IT 公论 Ep 60/78/131, Anyway.FM №22/№85, 科技早知道 × 枫言枫语 WWDC25, Teahour, 捕蛇者说 Ep 23, AsyncTalk EP18, 网上邻居 EP3, 地心引力. None of their show notes use "power bar" either; IT 公论 Ep 60 uses the related English phrase "power user", not "power bar". — [earlier notes](../Omnibar%20Chinese%20podcast%20coverage/mainland_podcasts.md)

### Inferences
- "Power bar" did not enter mainland Chinese podcast vocabulary in any form visible in show notes. Mainland shows talk about these tools as "Launcher" / 启动器 or by product name (Alfred, Raycast, Spotlight).
- The AI炼金术 episode frames Raycast as a reinvention of an old product category (launchers) by AI, not as the "every app should have one" in-app command palette that Owen Williams described. Its reach looks small (a Ximalaya/Apple show tied to a WeChat account), but I found no play or comment counts.

### Gaps
- Feeds on feed.xyzfm.space (most 小宇宙-hosted shows, including 硬地骇客, 不合时宜, 无人知晓, 史蒂夫说, 代码之外, MacTalk·夜航西飞, Web Worker, 独立开发前线) block non-whitelisted IPs, so these could not be searched. A mirror (Pocket Casts, Podcast Addict, Listen Notes) or the 小宇宙 app's own search would be needed. ByteTalk, 二分之一强 and 半导体 were not found in the China-store directory under those names and were not checked.
- 喜马拉雅, 网易云音乐 and Bilibili search could not be queried directly from here (no public search API used); only AI炼金术's Ximalaya RSS was checked.
- Show notes do not capture spoken words. A host could have said "power bar" aloud without it appearing in notes; this cannot be ruled out without transcripts.
- I found no play counts, comments or later citations for the AI炼金术 episode.

## When was Owen Williams' "Every App Should Have a Power Bar" published, and did any Chinese written source translate or cite it?

### Takeaway
The essay ran on Medium's Debugger publication on 10 May 2021 (not in Charged and not in 2020). I found no Chinese translation or citation of it on sspai, Juejin, Zhihu or elsewhere, so there is no written path by which the term could have reached mainland podcasts.

### Cited Findings
- "Every App Should Have a Power Bar" by Owen Williams, Debugger (Medium), dated 10 May 2021 per search-index metadata. It describes "a supercharged search box that I've dubbed the 'power bar' and is sometimes referred to as the 'command palette'", opened with shortcuts such as CMD+K or CMD+SHIFT+P, and contrasts it with macOS Spotlight because a power bar lets you complete tasks rather than just find files; Superhuman is the main example. — [Debugger / Medium](https://debugger.medium.com/every-app-should-have-a-power-bar-dc2d2507a0e5) (direct fetch returned HTTP 403; date and quotes come from search-engine snippets of that page, so treat the exact day as likely but not directly confirmed)
- A separate product used the same name weeks later: Shortcut (the project-management tool formerly Clubhouse) launched a feature called "Power Bar" on 30 June 2021 (blog post by Tiffany Go), described as optimising "the keyboard experience with more extensive shortcuts, actions, navigation, and search", opened with Cmd+K / Ctrl+K. — [Shortcut blog, "The all-new Power Bar"](https://shortcut.com/blog/the-all-new-power-bar)
- Superhuman's own term is "Superhuman Command" (Cmd+K), and its blog calls the pattern a "command palette". — [Superhuman help](https://help.superhuman.com/article/478-superhuman-command); [Superhuman blog](https://blog.superhuman.com/how-to-build-a-remarkable-command-palette/)
- sspai's article search API, queried by title for "power bar", 命令面板, "Cmd+K" and "command palette", returned no article about Williams' essay or using "power bar" for this UI. The closest Chinese usage is 命令面板 glossed as Command Palette for Obsidian (「Obsidian 内建了一个命令面板（Command Palette），用于快速搜索并执行命令」, 1 Oct 2022), and a 2017 piece 「⌘ Space：LaunchBar 的力量」 ("⌘ Space: the power of LaunchBar"). — [sspai 75847](https://sspai.com/post/75847); [sspai 38526](https://sspai.com/post/38526); [sspai search API](https://sspai.com/api/v1/search/article/page/get?title=power%20bar&limit=30&offset=0)
- Web searches for "每个应用都应该有" with 命令面板/"power bar", and "Power Bar" with 少数派/掘金/知乎/Superhuman/Cmd+K, returned only the English original and English product pages, no Chinese translation. — searches run 14 Dec 2026, no Chinese hits to cite

### Inferences
- Where mainland Chinese writers name this UI at all, they use 命令面板 (command palette, from VS Code/Obsidian) or 启动器 (launcher). "Power bar" seems to have stayed an English-language coinage of Williams (and Shortcut's feature name) and was not translated into Chinese.
- Because no Chinese written source cites the essay, the absence of "power bar" from mainland podcasts is consistent: there was no channel for the term to arrive through.

### Gaps
- WeChat 公众号 articles and X/Twitter posts are not indexed by the search tools available here, so a WeChat translation of the essay cannot be ruled out.
- Juejin and Zhihu were only covered through general web search, not their own site search.

## Did close Chinese equivalents (命令面板, 万能搜索框, Cmd+K, etc.) appear in mainland podcasts?

### Takeaway
Not in any verified show notes. The closest concepts in mainland podcasts remain "Launcher" / 启动器 (AI炼金术 2023, plus the earlier IT 公论 and Anyway.FM finds) and 「超级入口」 ("super entry point") for Spotlight in the WWDC25 episode.

### Cited Findings
- No hit for 命令面板, 指令面板, 万能搜索框, 万能框, 超级搜索框, 全能搜索栏, 快捷启动栏, Cmd+K/⌘K, "command palette", 命令栏, omnibox or 多功能框 in the 15 feeds listed in the method note. — feeds such as [IT 公论](https://itgonglun.com/feed/audio.xml), [科技早知道](https://feeds.fireside.fm/guiguzaozhidao/rss), [迟早更新](https://podcast.weareones.com/feed/audio.xml), [后互联网时代的乱弹](https://proxy.wavpub.com/pie.xml), [疯投圈](https://crazy.capital/feed)
- 「Launcher类产品」 ("Launcher-type products"), AI炼金术, 3 June 2023. — [Apple Podcasts episode](https://podcasts.apple.com/cn/podcast/%E5%8E%BB%E5%8D%81%E5%B9%B4%E5%89%8D%E7%9A%84%E7%8B%AC%E7%AB%8B%E5%BA%94%E7%94%A8%E4%B8%AD%E6%89%BE%E6%9C%BA%E4%BC%9A-raycast-ai-%E5%A4%8D%E6%B4%BB-%E6%95%88%E7%8E%87%E5%B7%A5%E5%85%B7%E7%9A%84%E5%90%AF%E5%8F%91/id1671502201)

### Inferences
- 命令面板 is a written, documentation-style term in Chinese (VS Code, Obsidian, sspai how-tos), not one that podcast show notes have picked up.

### Gaps
- The same xyzfm/小宇宙 coverage gap applies: most mainland developer and indie-hacker shows live there and could not be searched.
