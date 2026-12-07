# class Color
This class represents a color as four channels: red, green, blue, and alpha. The three color channels typically range from 0 to 255, where 0 is absent and 255 is full brightness. The alpha channel typically ranges from 0 to 1, where 0 is transparent and 1 is opaque. Note that all channels are permitted to have any normal `number` value, and can therefore represent colors outside the normal range for intermediate computations (as in the [histogram](../what-is-the-histogram.md)).

> [!NOTE]
The associated source code can be found in [FractalFlame.ts](https://github.com/XenTempest/FractalFlame/blob/master/FractalFlame.ts).

## Properties
### Color.r
Type: `number`<br>
The red channel, from 0 to 255

### Color.g
Type: `number`<br>
The green channel, from 0 to 255

### Color.b
Type: `number`<br>
The blue channel, from 0 to 255

### Color.a
Type: `number`<br>
The alpha channel, from 0 to 1

## Methods
### <small><small><small>Color.prototype.</small></small></small><br>constructor(r, g, b, a)
Creates a new color from four channel values. The `a` parameter has a default value of `1`.
#### Return Type
`Color`
#### Parameters
* **r**<br>
	Type: `number`<br>
	The red channel, from 0 to 255
* **g**<br>
	Type: `number`<br>
	The green channel, from 0 to 255
* **b**<br>
	Type: `number`<br>
	The blue channel, from 0 to 255
* **a**<br>
	Type: `number`<br>
	The alpha channel, from 0 to 1

---

### <small><small><small>Color.prototype.</small></small></small><br>incorporate(color)
Mutates the caller to be the arithmetic mean of itself and the other provided color.

#### Parameters
* **color**<br>
	Type: `Color`<br>
	The color to blend with

