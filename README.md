# SA ID Validator API

A South African ID number validation API, deployable on Vercel (free).

## API

### `GET /api/validate?id=9002285800088`

Returns:

```json
{
  "valid": true,
  "dateOfBirth": "1990-02-28",
  "gender": "Female",
  "citizenStatus": "SA Citizen"
}
```

## One-click deploy

Deploy free to Vercel in one click (no account cost):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/TlangelaniBrian/sa-id-validator-api)

Then use:
\`\`\`
GET https://<your-project>.vercel.app/api/validate?id=9002285800088
\`\`\`

## Deploy

```bash
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deploys.

## License

MIT
