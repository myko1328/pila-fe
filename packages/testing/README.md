# @pila/testing

Shared test conventions for Pila applications.

Import `sharedVitestTestConfig` from `@pila/testing/vitest` or the workspace-relative module path, then extend it with application-specific environments and coverage settings. The shared defaults clear, reset, and restore mocks between tests so suites remain isolated.
