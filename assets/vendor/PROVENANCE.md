# Vendored library provenance

These files are vendored (committed into the repo) so the site renders with no
external CDN dependency and every page works offline / view-source-friendly.
GSAP is enhancement-only — all page content renders without it.

| File | Library | Version | License | SHA256 |
| --- | --- | --- | --- | --- |
| `gsap.min.js` | GSAP core | 3.12.5 | GreenSock Standard License (no-charge tier), © 2024 GreenSock | `28033e449a31ebcc396e5be8b13b63152bf03094288fb5867034321927bce087` |
| `ScrollTrigger.min.js` | GSAP ScrollTrigger | 3.12.5 | GreenSock Standard License (no-charge tier), © 2024 GreenSock | `ad33c2df9ada8a663c2147357828f980d0b7ca731ef33eb3c6e4f327c3b2cda5` |

## Source

Both files were copied verbatim from the repository's existing `gh-pages`
landing-page vendor set (the same GSAP 3.12.5 / ScrollTrigger 3.12.5 bundle the
live landing page ships), not re-downloaded — so the v2 site and the live
landing page stay on an identical, byte-for-byte pinned GSAP build.

Upstream origin of that bundle: GSAP 3.12.5, https://gsap.com (GreenSock).
License terms: https://gsap.com/standard-license

## Verifying

From this directory:

```sh
sha256sum gsap.min.js ScrollTrigger.min.js
```

The output must match the SHA256 column above. If it does not, the vendored
copy has drifted from the pinned build and should be restored from the
`gh-pages` vendor set.
