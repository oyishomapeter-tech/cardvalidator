# Card Validator API

A simple Node.js API that validates credit card numbers using the Luhn algorithm.

## Project Summary

- Built with **Node.js**, **TypeScript**, and **Express**
- Uses **strict TypeScript** settings for safer code
- Validates card input in middleware
- Provides a `POST /validate-card` endpoint
- Includes unit tests with **Vitest**

## Folder Structure

- `src/index.ts` — Server entrypoint
- `src/app.ts` — Express app, rate limiting and error handling
- `src/controllers/card.controller.ts` — Route handler for validation results
- `src/middleware/validateCardInput.ts` — Input validation middleware
- `src/services/luhn.service.ts` — Luhn algorithm implementation
- `src/__tests__/` — Unit tests for validation and algorithm logic

## Requirements

- Node.js 20.19+
- npm

## Setup

```bash
npm install
```

## Scripts

- `npm run build` — Compile TypeScript into `dist`
- `npm start` — Build and run the app
- `npm run dev` — Rebuild on file changes and restart the server
- `npm test` — Run the tests once
- `npm run test:watch` — Run tests in watch mode

## Running the API

Start the server:

```bash
npm start
```

Then open:

```text
http://localhost:3000
```

## API Endpoint

### `POST /validate-card`

Validates a card number and returns whether it is valid.

#### Request body

```json
{
  "cardNumber": "4532015112830366"
}
```

#### Successful response

```json
{
  "valid": true,
  "cardNumber": "************0366"
}
```

#### Validation failure response

```json
{
  "valid": false,
  "error": "cardNumber must be a string"
}
```

## Testing

Run unit tests with:

```bash
npm test
```

The repository includes tests for:

- Luhn algorithm correctness
- Input validation rules
- Edge cases and formatting

## Security decisions

- **Masked responses:** only the last four digits are returned.
- **Strict input:** unexpected characters are rejected, not stripped.
- **Small request bodies:** JSON is limited to 1 KB.
- **Rate limiting:** 100 requests per 15 minutes per IP, to slow automated card testing. Counts are held in memory, so a multi-instance or proxied deployment needs extra configuration.
- **Quiet errors:** clients never receive stack traces, and request bodies are not logged.

A passing Luhn check does not mean a card exists or can be charged. This is a learning project and has not been assessed for PCI DSS. Do not send it real card numbers.

## License

[MIT](LICENSE)

## Notes

- Input validation is handled in middleware before the controller.
- The Luhn algorithm is implemented as a reusable service.
- The API masks the card number in responses for security.
