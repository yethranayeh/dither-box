# Dither Box

Animated dither patterns for the web.

**Experimental.** The library API may change before 1.0.

## Try it

From this directory, run `python3 -m http.server 8123 --bind 127.0.0.1` and open the [gallery](http://127.0.0.1:8123/).

To use Radial Sweep in a page served from this directory:

```html
<canvas style="width: 240px; height: 240px; image-rendering: pixelated" aria-hidden="true"></canvas>
<script type="module">
  import { mountDither } from "./src/index.js";
  import radialSweep from "./src/specimens/radial-sweep.js";

  mountDither(document.querySelector("canvas"), radialSweep);
</script>
```

See the [documentation](./docs/index.html) for installation, individual components, and the renderer API. Run the development checks with `node --test`.

## License

[MIT](./LICENSE)
