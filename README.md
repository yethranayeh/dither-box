# Dither Box

Animated dither patterns for the web.

**Experimental.** The library API may change before 1.0.

## Try it

From the checkout, use Node.js 24 and run `npm ci` followed by `npm run dev`. Open the URL Vite prints.

To use Radial Sweep in a page served from this directory:

```html
<canvas style="width: 240px; height: 240px; image-rendering: pixelated" aria-hidden="true"></canvas>
<script type="module">
  import { mountDither } from "./src/index.js";
  import radialSweep from "./src/specimens/radial-sweep.js";

  mountDither(document.querySelector("canvas"), radialSweep);
</script>
```

See the [documentation](./docs/index.html) for installation, individual components, and the renderer API. Run `npm test` to check the library. Use `npm run build` and `npm run preview` to try the production site.

## License

[MIT](./LICENSE)
