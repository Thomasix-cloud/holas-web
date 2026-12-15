# holas-web

Web patentové a známkové kanceláře na [www.holas.cz](https://www.holas.cz). Statický web v [Astro](https://astro.build) nasazovaný na Cloudflare Workers.

Stav: hotový je základ projektu, designový systém a grafika. Stránky s obsahem, formulář a nasazení teprve přijdou.

## Požadavky

- Node.js 22.23 nebo novější
- Pro testy a generování ikon prohlížeč Chromium: `npx playwright install chromium`

## Příkazy

| Příkaz | Co dělá |
| --- | --- |
| `npm install` | Nainstaluje závislosti |
| `npm run dev` | Vývojový server na `http://localhost:4321` |
| `npm run build` | Sestaví web do `dist/` |
| `npm run preview` | Sestaví web a spustí ho místně stejně jako na Cloudflare (včetně Workeru) |
| `npm run check` | Kontrola typů stránek, komponent i Workeru |
| `npm test` | Sestaví web a spustí testy v prohlížeči |
| `npm run brand` | Přegeneruje znaky, faviconu, ikony a grafiku pro sdílení |
| `npm run deploy` | Sestaví web a nasadí ho na Cloudflare |

Po změně `astro.config.ts` vývojový server zastavte a spusťte znovu. Sám se sice restartuje, ale interní stránky pak vracejí 404.

## Náhled a ostrý web

Sestavení má dva režimy. Výchozí je náhled.

| | Náhled | Ostrý web |
| --- | --- | --- |
| Zapnutí | výchozí | `SITE_RELEASE=production npm run build` |
| Indexace vyhledávači | zakázaná | povolená |
| Vzorník `/vzornik/` a předlohy `/og-cs/`, `/og-en/` | ano | ne |

Proměnná `SITE_RELEASE=production` se nastaví až při spuštění webu na ostré doméně.

## Struktura

```
astro.config.ts        jazyky, písma, interní stránky
wrangler.jsonc         nastavení Cloudflare Workers
public/                favicona, ikony, grafika pro sdílení
scripts/               generování značky, podmnožiny písem, snímky
src/
  assets/fonts/        písma a jejich licence
  assets/logo/         samostatné znaky SVG pro použití mimo web
  components/          komponenty; figures/ kresby, logo/ znak a logo
  config/              značka a nastavení webu
  layouts/             kostra stránky
  pages/               stránky webu
  styleguide/          vzorník a předlohy grafiky pro sdílení
  styles/              tokeny a základní styly
tests/                 testy v prohlížeči
worker/                kód Workeru (API)
```

## Designový systém

Všechny barvy, rozměry a písma jsou v [src/styles/tokens.css](./src/styles/tokens.css). Přehled komponent ukazuje vzorník na `/vzornik/`.

Pravidla:

- Komponenty používají významové proměnné (`--bg`, `--text`, `--accent`, `--line`…), nikdy přímo paletu ani pevné hodnoty.
- Pozadí sekce se volí atributem `data-theme` s hodnotou `white`, `ivory`, `navy` nebo `steel`. Komponenta `Section` ho nastaví sama.
- Zlatá `--gold` má na světlém pozadí nízký kontrast. Smí tam být jen jako ozdobná linka; pro text a ikony je `--gold-ink`.
- Žádné atributy `style` v komponentách. Web poběží s přísnou zásadou CSP, která je blokuje.
- Každá komponenta předává zbylé atributy (`{...rest}`) svému kořenovému prvku. Bez toho na ni nedosáhnou ohraničené styly stránky, která ji používá.
- Kresby vycházejí z jedné geometrie židle v [src/components/figures/chair.ts](./src/components/figures/chair.ts).

## Značka

Variantu znaku (`hh` nebo `h`) a název kanceláře určuje [src/config/brand.ts](./src/config/brand.ts). Po změně spusťte `npm run brand`. Grafika pro sdílení se snímá z vývojového serveru, takže při tom musí běžet `npm run dev`.

## Písma

Web používá vlastní podmnožiny písem Inter a Libre Baskerville se znaky pro češtinu a angličtinu. Podrobnosti a licence jsou v [src/assets/fonts/README.md](./src/assets/fonts/README.md). Soubory znovu vytvoří `scripts/subset-fonts.sh`.

## Nasazení

Web běží jako Cloudflare Worker se statickými soubory. Statické stránky se obsluhují bez spuštění Workeru; ten běží jen pro cesty pod `/api/`.

Místní nasazení:

1. `npx wrangler login`
2. `npm run deploy`

Tajné údaje se do repozitáře neukládají. Pro místní běh zkopírujte `.dev.vars.example` do `.dev.vars` a doplňte hodnoty. V produkci se nastavují příkazem `npx wrangler secret put NAZEV`.

Propojení s GitHubem, vlastní doména a převod DNS zatím nejsou nastavené.
