# Updating Regulatory Content

| Step | Action |
|---|---|
| 1 | Check the AEAT customs news page (`sede.agenciatributaria.gob.es/Sede/aduanas/novedades.html`) and the Commission customs news for changes since `CONTENT_REVIEWED` |
| 2 | Add dated entries to `lib/content/updates.ts` in date order, each with an official `source` |
| 3 | If rates, thresholds or dates changed, update `lib/customsValue.ts` and its tests in `lib/__tests__/customsValue.test.ts` |
| 4 | Adjust flow steps, deadlines or codes in `lib/content/` and the related quiz answers |
| 5 | Set `CONTENT_REVIEWED` in `lib/site.ts` and the date in `public/llms.txt` |
| 6 | Run `npm test` and `npm run build`, then open a pull request |
