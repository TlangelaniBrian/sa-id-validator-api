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

## Deploy

```bash
vercel --prod
```

Or connect your GitHub repo to Vercel for automatic deploys.

## License

MIT
