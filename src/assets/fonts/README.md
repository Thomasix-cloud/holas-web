# Písma

Oba soubory jsou podmnožiny variabilních písem pod licencí SIL Open Font License 1.1. Obsahují jen znaky potřebné pro češtinu a angličtinu a osu tloušťky 400–700.

| Soubor | Původ | Úpravy |
| --- | --- | --- |
| `inter-var.woff2` | Inter, `Inter[opsz,wght].ttf` z [google/fonts](https://github.com/google/fonts/tree/main/ofl/inter) | Podmnožina znaků, optická velikost pevně 14, tloušťka 400–700 |
| `holas-serif-var.woff2` | Libre Baskerville, `LibreBaskerville[wght].ttf` z [google/fonts](https://github.com/google/fonts/tree/main/ofl/librebaskerville) | Podmnožina znaků; vnitřní název změněn na „Holas Serif“ |

Libre Baskerville má vyhrazený název písma. Licence proto vyžaduje, aby upravená verze nesla jiný název. Na vzhled to nemá vliv.

Licence: [OFL-Inter.txt](./OFL-Inter.txt), [OFL-LibreBaskerville.txt](./OFL-LibreBaskerville.txt).

Soubory znovu vytvoří `scripts/subset-fonts.sh`. Je to potřeba jen tehdy, když na webu přibude znak mimo pokrytý rozsah.
