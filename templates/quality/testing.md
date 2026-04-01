# Testing Standards

> Quality gates for test coverage and test design.

## Rules

- Write tests for new functionality before marking a task complete
- Test edge cases: null inputs, empty collections, boundary values
- Use descriptive test names that explain the scenario and expected outcome
- Keep tests independent — no shared mutable state between tests
- Mock external services but test integration points separately
- Maintain existing test coverage — do not delete tests without justification
