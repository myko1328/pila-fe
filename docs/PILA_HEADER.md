# Pila header and demo-status badge

UI-005 reproduces the proof-of-concept brand header used by the `/demo` application.

## Header structure

- The brand block contains the Pila wordmark and product statement.
- The tools block contains the tab-local demo-status badge and will receive the language selector in
  UI-006.
- The header aligns both blocks to their bottom edge on desktop and wraps them onto separate rows
  when space is limited.
- Responsive behavior comes from flex wrapping rather than a device-specific breakpoint.

## Reference measurements

| Element           | Measurement                                          |
| ----------------- | ---------------------------------------------------- |
| Header gap        | 10px row, 16px column                                |
| Logo              | 41.6px, 900 weight, 37.44px line height              |
| Product statement | 14.4px, 20.88px line height                          |
| Tools gap         | 8px                                                  |
| Demo badge        | 12.8px text, 6px × 10px padding, 7px gap, 8px radius |
| Status indicator  | 9px circle using the warning color                   |

The status badge is labelled `Demo status: this tab only` for assistive technology. Its visual dot is
decorative and hidden from the accessibility tree.
