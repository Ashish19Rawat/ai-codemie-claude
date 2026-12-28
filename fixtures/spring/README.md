# Spring response samples

This folder holds raw JSON response bodies of the existing Spring API. They are supplied by the project owner. Nothing in
this folder is invented or generated, and the running application never loads it. The contract harness in
`tests/contract/` reads it to compare the top-level structure of the Node.js response bodies with the samples.

## How to add a sample

1. Save the raw response body as a `.json` file, unchanged except for sanitizing (see below).
   - Successful responses go under `success/`.
   - Error responses go under `error/`.
2. Add one entry per file to `manifest.json`:

```json
{
  "entries": [
    { "file": "success/example.json", "method": "GET", "path": "/example", "status": 200 }
  ]
}
```

   - `file` is the path relative to this folder.
   - `method`, `path` and `status` describe the Spring request and the HTTP status that returned the body.
   - The kind of a sample (success or error) is taken from its folder, not from the status.
3. Run the Jest suite. With an empty manifest the contract tests are reported as skipped, not passed. With entries they
   run, and a structure difference fails the test.

The `example` entry above only shows the layout. It is not a sample and must not be copied into `manifest.json`.

## Sanitization rule

Samples must not contain tokens, credentials, API keys, session identifiers or personal data. Replace real values with
neutral ones of the same JSON type. The comparison looks at the top-level key set and the JSON type of each top-level
value, not at the values, so sanitizing does not break it. Review every file before it is committed.
