# Selecting Weights
> [!NOTE] This page assumes familiarity with the role of Weights in FractalFlame.
> For an introduction to Weights, see [What is FractalFlame?](./what-is-fractalflame.md), or [Function Weighting](./function-weighting.md) for more detail.

Even with identical Matrices and NLFs, different Weights can produce wildly fractal flames. For example, the four fractals below differ only in Weighting (and slightly in palettes):
![a comparison of the effects of different NLF Weights for "Julia"](/img/weights.png)

However, Weights are not directly chosen, but rather influenced in two ways:

* To randomize all Weights, choose the **Randomize Weights** option near the top of the settings panel. Note that this option will also restart the fractal's convergence, so remember to [export your fractal](./exporting-a-fractal.md) if you don't want to lose it.
![a screenshot of the Randomize Weights button](/img/ui/randomize-weights.png)

* To adjust the Weight of Matrices vs. NLFs, move the Matrix Weight slider under **Random Matrices** in the settings panel. Moving the slider all the way to the right gives a Weight of 0 to all NLFs, so only Matrices have an influence on the fractal.
![a screenshot of the Matrix Weight slider](/img/ui/matrix-weight.png)

> [!NOTE] Changing the Matrix Weight will have no immediate effect unless **Instant Changes** is checked. Press **Submit Changes** to apply the new Weight manually.