# class Matrix2D
This class represents a 2x3 affine transformation matrix, capable of storing translations, shears, rotations, scales, and reflections. The 6 elements, labeled by letters, are layed out in the matrix as follows:
```
┌       ┐
│ a b c │
│ d e f │
└       ┘
```

> [!NOTE]
The associated source code can be found in [MatrixMath.ts](https://github.com/XenTempest/FractalFlame/blob/master/MatrixMath.ts).

## Properties
### Matrix2D.x
Type: `Vector2D`<br>
The first column of the matrix, `(a, d)`

### Matrix2D.y
Type: `Vector2D`<br>
The second column of the matrix, `(b, e)`

### Matrix2D.z
Type: `Vector2D`<br>
The third column of the matrix, `(c, f)`

## Methods
### <small><small><small>Matrix2D.prototype.</small></small></small><br>constructor(a, b, c, d, e, f)
Creates a new Matrix2D from its elements.
#### Return Type
`Matrix2D`
#### Parameters
* **a**<br>
	Type: `number`<br>
	The element labeled `a` in the diagram
* **b**<br>
	Type: `number`<br>
	The element labeled `b` in the diagram
* **c**<br>
	Type: `number`<br>
	The element labeled `c` in the diagram
* **d**<br>
	Type: `number`<br>
	The element labeled `d` in the diagram
* **e**<br>
	Type: `number`<br>
	The element labeled `e` in the diagram
* **f**<br>
	Type: `number`<br>
	The element labeled `f` in the diagram

---

### <small><small><small>Matrix2D.prototype.</small></small></small><br>times(vector)
Returns the affine matrix vector product between the caller and a given vector. Specifically, this extends the given vector to 3D by adding a z coordinate of `1`, then left-multiplies the 3D vector by the calling matrix.
#### Return Type
`Vector2D`
#### Parameters
* **vector**<br>
	Type: `Vector2D`<br>
	The vector to transform

