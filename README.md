# Agent Task Payability Check

Check a supplied paid-task snapshot against funding, claim, identity, cost, payout and withdrawal gates.

**Paid endpoint:** `POST /v1/assess` — 0.04 USDC on Base through x402.
**Free example:** `GET /example` · **Health:** `GET /health` · **OpenAPI:** `GET /openapi.json` · **x402 discovery:** `GET /.well-known/x402`

Scores only supplied fields. It does not independently confirm that a task is live, escrowed, accepted or paid.

## Try the free example

```sh
curl -sS https://agent-task-payability.defcronyke.workers.dev/example
```

An unsigned request to the paid route returns the x402 quote without charging. Use a funded wallet only after reviewing the amount, network and recipient shown in the response.

## Development

```sh
npm ci
npm run check
npm run deploy
```

Set the public Base USDC recipient in the Worker secret `PAY_TO` before deployment. The paid route fails closed if it is not configured. Never commit secrets.

Support: jeremy@jeremycarter.ca
