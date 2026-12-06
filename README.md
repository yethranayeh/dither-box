# Dither Box

Animated dither patterns for the web.

**Experimental.** The library API may change before 1.0.

## Try it

From this directory, run `python3 -m http.server 8123 --bind 127.0.0.1` and open [the Radial Sweep example](http://127.0.0.1:8123/examples/vanilla.html).

Use the source in a page served over HTTP:

```html
<canvas style="width: 240px; height: 240px; image-rendering: pixelated" aria-hidden="true"></canvas>
<script type="module">
  import { mountDither } from "./src/index.js";
  import radialSweep from "./src/specimens/radial-sweep.js";

  mountDither(document.querySelector("canvas"), radialSweep);
</script>
```

Run the development checks with `node --test`.
