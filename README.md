# Treffikysely

Responsiivinen monivaiheinen treffikysely (React + TypeScript + Tailwind). Vastaukset lähetetään Formspreen kautta sähköpostiisi.

## Kehitys

```bash
cd Projects/date-quiz
npm install
cp .env.example .env
# Lisää Formspree-lomakkeen ID tiedostoon .env
npm run dev
```

## Formspree

1. Luo tili osoitteessa [formspree.io](https://formspree.io)
2. Luo uusi lomake ja kopioi lomakkeen ID (esim. `xyzabcde`)
3. Aseta paikallisesti: `VITE_FORMSPREE_FORM_ID=xyzabcde` tiedostossa `.env`
4. Formspreen asetuksissa varmista, että lomake hyväksyy JSON-lähetykset

## Vercel-julkaisu

1. Pushaa projekti GitHubiin (tai käytä `vercel` CLI)
2. Importtaa repo Verceliin
3. Lisää ympäristömuuttuja: `VITE_FORMSPREE_FORM_ID` = Formspree-lomakkeen ID
4. Deploy — build-komento: `npm run build`, output: `dist`

Jaa julkaistu linkki vastaajalle.

## Ominaisuudet

- Monivaiheinen wizard (ei erillisiä HTML-sivuja)
- Valinnat ja vaihe tallentuvat `localStorage`-avaimeen `date-quiz-v1`
- Satunnainen gradienttitausta session alussa
- Saavutettavuus: näppäimistö, focus-tilat, radioryhmät
