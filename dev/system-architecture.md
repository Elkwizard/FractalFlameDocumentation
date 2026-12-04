# System Architecture

> [!NOTE] Note
> This page lays out the structure of [FractalFlame](https://xentempest.github.io/FractalFlame/FractalFlame.html)'s TypeScript implementation, but assumes familiarity with the software's purpose and algorithm. For information on the mathematical underpinnings, see [What is a Fractal Flame?](../usr/what-is-a-fractal-flame.md), and for new users, see [What is FractalFlame?](../usr/what-is-fractalflame.md).

## Overview
FractalFlame is implemented as a minimalist [TypeScript](https://www.typescriptlang.org/) project, designed to be run either locally as an HTML file or as a locally- or remotely-hosted website. For information on setting up a valid development environment, see [Setting Up FractalFlame Locally](./setting-up-fractalflame-locally.md).

## Files

FractalFlame's functionality is split into conceptually distinct files, which are globally included with HTML `<script>` tags. These files are as follows:

* `FractalFlame.ts` contains the bulk of the implementation, and coordinates the other classes to create a single global iterated function system. It also handles updating of the IFS, [histogram creation](./what-is-the-histogram.md), and rendering. The general way this is achieved is described on this page, and the API for the rendering class it defines, `Color`, is described in [Color](./ref/color.md). 
* `NonLinearFunctions.ts` defines a class, `NonLinearFunction`, which represents an NLF and handles its controls in the UI. This file also contains the list of all current NLF implementations. For a guide on how to add to this list, see [Adding an NLF](./adding-an-nlf.md). For the API of this class, see [NonLinearFunction](./ref/non-linear-function.md).
* `VectorMath.ts` and `MatrixMath.ts` define classes for use in linear algebra. `Vector2D` represents a point in ℝ², and `Matrix2D` represents a 3x2 affine transformation matrix. For the APIs of these classes, see [Matrix2D](./ref/matrix-2d.md) and [Vector2D](./ref/vector-2d.md).
* `UI.ts` handles the majority of HTML event handling, with the notable exception of NLF parameter sliders. For the API of this module, see [UI](./ref/ui.md).

## Design
Though there is a great deal of complexity in precisely how the pieces of FractalFlame are wired together and synchronized, the overarching idea of the application is readily understandable. This section seeks to explain that overarching idea.

### Principles
* **Global over Modular**: All state of the underlying IFS exists in one, non-duplicable place in the program.
* **Generic over Specific**: Similar tasks are performed by generic functions and classes.
* **Parameterized over Rigid**: All internal tuning parameters are supported over wide ranges.

### Structure
FractalFlame contains exactly one representation of the IFS it simulates. This representation is held in global variables and their properties, specifically in the `stepOpts` (Matrices and NLFs), `stepColors` (colors), and `stepProbs` (Weights) variables, as well as the `.params` property of every [`NonLinearFunction`](./ref/non-linear-function.md) instance.

#### UI Synchronization

One key consequence of this singleton approach is that the UI buffering imposed by unchecking **Instant Changes** is maintained with a separate buffer variable for each changeable option. Since most changes also perform an automatic submission, these extra buffer variables only exist for NLF parameters, the number of Matrices, and the overall Matrix weight.

Whenever changes are applied (via the `submitChanges()` function) all global state is updated based on the buffered inputs, with procedures such as `syncKeys()` are used to maintain as much information as possible between updates.

#### Core Loop
Using the global state, FractalFlame computes iterations of the IFS by storing a global list of colored points (`points`) which is updated repeatedly using a refresh-rate-locked frame loop (`animate()`). This loop performs two major functions:
* Updating each point using a randomly chosen function from `stepOpts`, possibly resetting them to improve the convergence rate. FractalFlame supports a tuning parameter (`CYCLES_PER_FRAME`) to perform multiple update passes per frame.
* Converting some portion of the histogram into an image to be displayed to the user. This is done in a staggered manner to improve responsiveness.

By performing these two operations repeatedly, the loop progressively converges and displays the histogram while remaining interactive.

## See Also
* [Setting up FractalFlame Locally](./setting-up-fractalflame-locally.md)
* [Adding a Non-Linear Function](./adding-an-nlf.md)
* [Modifying the Log-Density Display](./modifying-the-log-density-display.md)
* [What is the Histogram?](./what-is-the-histogram.md)