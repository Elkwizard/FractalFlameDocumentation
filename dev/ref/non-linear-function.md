# class NonLinearFunction
This class represents an individual Non-Linear Function. Throughout the application, only one instance of this class exists for a given NLF. Though there is a distinction between parameterized and non-parameterized NLFs in this class' constructor, it vanishes after that point.

> [!NOTE]
The associated source code can be found in [NonLinearFunctions.ts](https://github.com/XenTempest/FractalFlame/blob/master/NonLinearFunctions.ts).

## Properties
### NonLinearFunction.name
Type: `string`<br>
The human-readable name of the NLF

### NonLinearFunction.implementation
Type: `(point: Vector2D) => Vector2D`<br>
The transformation represented by the NLF. For parameterized NLFs, the parameters are taken from the `.params` property via a closure.

### NonLinearFunction.params
Type: `number[]`<br>
The current parameter values for the NLF

### NonLinearFunction.values
Type: `number[]`<br>
The parameter values corresponding to the sliders in the UI. When **Instant Changes** is checked, this automatically synchronizes with `.params`

### NonLinearFunction.paramsRadii
Type: `number[]`<br>
The range of possible values for each parameter, where each element *r* denotes that the associated parameter can be anywhere in the interval [-*r*, *r*].

### NonLinearFunction.isActive
Type: `boolean`<br>
Whether the NLF is used in the current fractal flame.

## Methods
### <small><small><small>NonLinearFunction.prototype.</small></small></small><br>constructor(name, implementation)
Creates a new unparameterized NLF from an implementation.
#### Return Type
`NonLinearFunction`
#### Parameters
* **name**<br>
	Type: `string`<br>
	The human-readable name of the NLF
* **implementation**<br>
	Type: `(point: Vector2D) => Vector2D`<br>
	The unparameterized transformation represented by the NLF

---

### <small><small><small>NonLinearFunction.prototype.</small></small></small><br>constructor(name, implementation, paramsRadii)
Creates a parameterized NLF from a function which generates an  implementation. For example, to create a function which shifts its argument on the x axis by a parameterized value ranging on [-5,&nbsp;5], one could write the following:
```ts
new NonLinearFunction(
	"Test",
	params => point => point.add(new Vector2D(params[0], 0)),
	[5]
)
```
#### Return Type
`NonLinearFunction`
#### Parameters
* **name**<br>
	Type: `string`<br>
	The human-readable name of the NLF
* **implementation**<br>
	Type: `(params: number[]) => (point: Vector2D) => Vector2D`<br>
	A function which closes over the provided `params` array and uses it to create a transformation for the NLF. Note that changes to the parameters will be performed by mutating the original array, rather than by calling this provided function a second time
* **paramsRadii**<br>
	Type: `number[]`<br>
	The range of possible values for each parameter, where each element *r* denotes that the associated parameter can be anywhere in the interval [-*r*, *r*].

---

### <small><small><small>NonLinearFunction.prototype.</small></small></small><br>createUI()
Creates the configuration UI associated with the NLF, which can be appended directly into the sidebar's HTML. This function must be called only once.
#### Return Type
`HTMLElement`


