# The World Today — Friday, 4 December 2026

[![news-image-20261204 on make.fun](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/c/news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/finobug/news-image-20261204-entry/rank.svg)](https://make.fun/c/news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/finobug/news-image-20261204-entry/reward.svg)](https://make.fun/c/news-image-20261204)

An entry for make.fun's [news-image-20261204](https://make.fun/c/news-image-20261204) bounty: one illustrated front page that sums up the world news of **Friday, 4 December 2026** — eight stories, one planet, one day.

## The front page

- **Lead — India passes the women's reservation bills.** Parliament clears three historic bills (the Constitution (132nd Amendment) Bill, the Delimitation Bill and the Union Territories Laws (Amendment) Bill) reserving one third of seats for women.
- **UN seeks $2.8 billion** to fight hunger in the Horn of Africa.
- **Magnitude 5.5 earthquake** shakes Çorum in central Türkiye.
- **UAE withdraws** from the Sudan peace quartet.
- **Strongest El Niño on record** to peak this winter, the UN warns.
- **German electric cars outsell hybrids** for the first time.
- **Gukesh draws game 7** against Sindarov at the World Chess Championship final in Geneva.
- **Apple names 17 winners** of the 2026 App Store Awards.

## How it runs

`main.ts` (Node, standard library only) copies the bundled `entry.png` — the front page itself, 1024×1024, under the 1 MiB gate cap — to the output directory as `entry.png`, byte for byte, and reports its size. No network, no clock, no randomness: two runs produce identical bytes.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
