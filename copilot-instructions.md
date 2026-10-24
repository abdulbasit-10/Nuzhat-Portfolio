# Figma to code rules

When given a Figma link:
1. Call the Figma MCP tools in this order: get design context, get screenshot, get variable definitions (if any), then download assets.
2. Use exact values from the design. Never round to the nearest Tailwind class. Use arbitrary values like p-[18px], text-[13px], gap-[22px], rounded-[14px].
3. Copy exact colors (hex or rgba), gradients, shadows, border widths, and radii.
4. Match font family, size, weight, line-height, and letter-spacing exactly.
5. Respect Auto Layout: direction = flex-row/col, gap, padding, alignment.
6. Use fixed sizes where the design uses fixed sizes. Do not invent min-h or max-w.
7. Do not add anything that is not in the design (extra hover effects, shadows, animations).
8. Remove old conflicting styles in the component.
9. Never change logic, props, state, or routes. Change styling only.
10. At the end, list any value you were unsure about or had to guess.