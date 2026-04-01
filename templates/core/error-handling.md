# Error Handling

> Handle errors consistently and transparently.

## Rules

- Never silently swallow errors — always log or propagate them
- Use the project's established error handling patterns
- Return meaningful error messages that help with debugging
- Validate inputs at service and API boundaries
- Use typed errors or error codes where the project convention supports it
