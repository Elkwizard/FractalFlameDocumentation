# class NonLinearFunction
This class represents an individual Non-Linear Function. Throughout the application, only one instance of this class exists for a given NLF. Though there is a distinction between parameterized and non-parameterized NLFs in this class' constructor, it vanishes after that point.

## Source
NonLinearFunctions

## Properties
string name :: the human-readable name of the NLF
(point: Vector2D) => Vector2D implementation :: the transformation represented by the NLF. For parameterized NLFs, the parameters are taken from the `.params` property via a closure.
number[] params :: the current parameter values for the NLF
number[] values :: the parameter values corresponding to the sliders in the UI. When **Instant Changes** is checked, this automatically synchronizes with `.params` 
number[] paramsRadii :: the range of possible values for each parameter, where each element *r* denotes that the associated parameter can be anywhere in the interval [-*r*, *r*].
boolean isActive :: whether the NLF is used in the current fractal flame.

## Functions
NonLinearFunction constructor(
	@name
	(point: Vector2D) => Vector2D implementation :: the unparameterized transformation represented by the NLF
) :: Creates a new unparameterized NLF from an implementation.

NonLinearFunction constructor(
	@name
	(params: number[]) => (point: Vector2D) => Vector2D implementation :: a function which closes over the provided `params` array and uses it to create a transformation for the NLF. Note that changes to the parameters will be performed by mutating the original array, rather than by calling this provided function a second time
	@paramsRadii
) :: Creates a parameterized NLF from a function which generates an  implementation. For example, to create a function which shifts its argument on the x axis by a parameterized value ranging on [-5,&nbsp;5], one could write the following:
```ts
new NonLinearFunction(
	"Test",
	params => point => point.add(new Vector2D(params[0], 0)),
	[5]
)
```

HTMLElement createUI()
:: Creates the configuration UI associated with the NLF, which can be appended directly into the sidebar's HTML. This function must be called only once.