# Frequently Asked Questions

This page provides answers to (or at least addresses) common questions from new users after gaining some familiarity with [FractalFlame](https://xentempest.github.io/FractalFlame/FractalFlame.html). If this is your first time using FractalFlame, please see [What is FractalFlame?](./what-is-fractalflame.md) for an introduction.

### Why aren't any of my changes taking effect?
By default, the **Instant Changes** box is unchecked. To see the result of your changes, either check **Instant Changes** or manually apply them by pressing **Submit Changes**. 

### Where did my fractal go?
Unfortunately, it's probably gone. Note that no fractals are automatically saved and that pressing any of the **Randomize** buttons will completely erase the existing fractal. For how to export fractals manually, see below.

### How can I keep this fractal?
Right-click the image. See [Exporting a Fractal](./exporting-a-fractal.md) for specifics.

### What exactly does this Matrix/NLF/Weight do?
Hard to say! The effect of a given function or weight is highly dependent on the rest of the fractal flame. The best way to learn the answer to this question is to build an intuition through repeatedly experimenting with different settings. That being said, those who have used fractal flame for a long time have come to two clear conclusions:
* Using the NLF "Cosine" will *always* fill the image with squares and diamonds.
* Using the NLF "Julia" will *always* make the image look better.

### How can I make this fractal bigger/sharper/smoother/brighter?
Similar to the previous question, there is no definitive answer to any of these questions. Nearly all qualities of a given fractal flame are the result of the interaction of many complex processes, and as such are nearly impossible to predict or control. If you have a fractal you like but want to see variations, try changing NLF parameters, weights, or matrices. Note that the final option is more destructive and will take you further from the original image.

### Why does the image look so blocky and grainy at first?
It likely hasn't yet [converged](./what-is-fractalflame.md#lifecycle-of-a-fractal-flame) enough. Convergence time varies between computers, but most fractals will become clear in 30 seconds or less. Note that if the fractal doesn't converge within a minute, it will likely take considerably longer (on the order of 10 hours) to stop looking grainy. If you have time to spare, however, the results are often still visually appealing.