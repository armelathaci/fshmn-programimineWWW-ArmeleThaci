# Java IV — Festivali që përshtatet në çdo ekran

## Çfarë u realizua

U ndërtua një faqe responsive për një festival shkencor me:

- menu fleksibile me lidhje për navigim dhe fokus të dukshëm për tastierën;
- gjashtë karta aktivitetesh me titull, kategori, orar dhe lidhje detajesh;
- CSS Grid me 1, 2 dhe 3 kolona sipas gjerësisë së ekranit;
- imazh lokal SVG që përshtatet me gjerësinë e kartës;
- `overflow-wrap`, `min-width: 0` dhe lartësi automatike për tituj të gjatë.

## Hapat e hapjes

1. Hapni dosjen `JavaIV`.
2. Hapni `index.html` në një shfletues modern.
3. Aktivizoni DevTools dhe përdorni pamjet responsive për të provuar gjerësitë më poshtë.

## Testet responsive

| Hyrja | Rezultati i pritur | Rezultati i marrë |
|---|---|---|
| Gjerësia 360 px | 1 kolonë, pa scroll horizontal | U verifikua: 1 kolonë dhe përmbajtja qëndron brenda viewport-it |
| Gjerësia 768 px | 2 kolona, pa scroll horizontal | U verifikua: 2 kolona dhe përmbajtja qëndron brenda viewport-it |
| Gjerësia 1280 px | 3 kolona, pa scroll horizontal | U verifikua: 3 kolona dhe përmbajtja qëndron brenda viewport-it |
| Tastiera: `Tab` dhe `Enter` | Menuja, skip-linku dhe lidhjet janë të përdorshme | U verifikua: fokus i dukshëm dhe renditje logjike e fokusit |

## Reflektim individual

Do të zgjidhja **Flexbox** për menunë, sepse elementet rreshtohen në një drejtim dhe duhet të
mbështillen natyrshëm kur hapësira zvogëlohet. Do të zgjidhja **Grid** për kartat, sepse aty
nevojitet një strukturë dy-dimensionale me kolona të barabarta dhe breakpoint-e të qarta.

## Sfida e transferimit

Titujt përdorin `overflow-wrap: anywhere`, ndërsa kartat kanë `min-width: 0`; për këtë arsye
edhe një titull shumë i gjatë mbështillet pa dalë jashtë kartës.

## AI dhe burimet

U përdor një asistent AI për strukturën fillestare të HTML/CSS, për kontrollin e kërkesave dhe
për formulimin e dokumentimit. Fotografitë e Robotikës, Sistemit Diellor, pyllit, atmosferës, ekranit dhe motit u shtuan si
asete lokale nga përdoruesi; ilustrimet e aktiviteteve të tjera janë asete lokale të krijuara
posaçërisht për këtë ushtrim. Nuk u përdorën biblioteka ose burime të jashtme.

 
