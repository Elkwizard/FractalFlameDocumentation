# class Color
This class represents a color as four channels: red, green, blue, and alpha. The three color channels typically range from 0 to 255, where 0 is absent and 255 is full brightness. The alpha channel typically ranges from 0 to 1, where 0 is transparent and 1 is opaque. Note that all channels are permitted to have any normal `number` value, and can therefore represent colors outside the normal range for intermediate computations (as in the [histogram](../what-is-the-histogram.md)).

## Source
FractalFlame

## Properties
number r :: the red channel, from 0 to 255
number g :: the green channel, from 0 to 255
number b :: the blue channel, from 0 to 255
number a :: the alpha channel, from 0 to 1

## Functions
Color constructor(
	@r
	@g
	@b
	@a
) :: Creates a new color from four channel values. The `a` parameter has a default value of `1`.

void incorporate(
	Color color :: the color to blend with
) :: Mutates the caller to be the arithmetic mean of itself and the other provided color.