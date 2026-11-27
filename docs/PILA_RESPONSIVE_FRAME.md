# Pila responsive application frame

UI-004 establishes the proof-of-concept page proportions used by the `/demo` application.

## Reference measurements

| Property               | Value              |
| ---------------------- | ------------------ |
| Maximum content width  | 980px (`61.25rem`) |
| Horizontal page gutter | 16px (`1rem`)      |
| Top page padding       | 18px (`1.125rem`)  |
| Bottom page padding    | 48px (`3rem`)      |
| Vertical frame gap     | 16px (`1rem`)      |

The frame is centered when the viewport has more than 980px of available content width. Below that
size it fills the available width while retaining 16px page gutters. Every direct frame child has
`min-width: 0` so long copy and future grid content cannot force horizontal page overflow.

## Safe areas

Each page edge uses the larger of its reference spacing and the corresponding
`env(safe-area-inset-*)` value. This preserves the proof-of-concept proportions on ordinary screens
while keeping content clear of display cutouts and mobile browser controls.

## Verified viewport widths

| Viewport       | Frame width | Frame left edge |
| -------------- | ----------- | --------------- |
| 360px mobile   | 328px       | 16px            |
| 768px tablet   | 736px       | 16px            |
| 1280px desktop | 980px       | 150px           |

Automated browser coverage also asserts that the document width never exceeds the viewport at these
sizes.
