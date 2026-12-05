# class Vector2D
This class represents a 2-dimensional euclidean vector in cartesian coordinates, with support for many common operations and coordinate transforms.

> [!NOTE]
The associated source code can be found in [VectorMath.ts](https://github.com/XenTempest/FractalFlame/blob/master/VectorMath.ts).

## Properties
### Vector2D.x
Type: `number`<br>
The x coordinate of the vector

### Vector2D.y
Type: `number`<br>
The y coordinate of the vector

### Vector2D.r
Type: `readonly number`<br>
The polar *r* coordinate of the vector

### Vector2D.theta
Type: `readonly number`<br>
The polar *θ* coordinate of the vector

## Methods
### Vector2D.prototype.constructor(x, y)
Creates a new Vector2D using its cartesian coordinates
#### Return Type
`Vector2D`
#### Parameters
* **x**<br>
	Type: `number`<br>
	The x coordinate of the vector
* **y**<br>
	Type: `number`<br>
	The y coordinate of the vector

---

### Vector2D.prototype.angle()
Computes the *θ* coordinate of the vector.
#### Return Type
`number`


---

### Vector2D.prototype.length()
Computes the length of the vector.
#### Return Type
`number`


---

### Vector2D.prototype.normalize()
Returns a vector in the same direction as the caller with length `1`. If the caller is the zero vector, the behavior is undefined.
#### Return Type
`Vector2D`


---

### Vector2D.prototype.inv()
Returns a vector pointing in the opposite direction but with the same length as the caller.
#### Return Type
`Vector2D`


---

### Vector2D.prototype.add(addend)
Returns the vector sum of the caller and another given vector.
#### Return Type
`Vector2D`
#### Parameters
* **addend**<br>
	Type: `Vector2D`<br>
	The vector to add

---

### Vector2D.prototype.sub(subtrahend)
Returns the vector difference between the caller and another given vector.
#### Return Type
`Vector2D`
#### Parameters
* **subtrahend**<br>
	Type: `Vector2D`<br>
	The vector to subtract

---

### Vector2D.prototype.scale(factor)
Returns the scalar/vector product between the caller and a given number.
#### Return Type
`Vector2D`
#### Parameters
* **factor**<br>
	Type: `number`<br>
	The factor to scale the length by

---

### Vector2D.prototype.dot(other)
Returns the dot product between the caller and another given vector.
#### Return Type
`number`
#### Parameters
* **other**<br>
	Type: `Vector2D`<br>
	The vector to dot with

---

### Vector2D.prototype.cross(other)
Returns the z coordinate of the cross product between the caller and another vector, both extended to 3D with a z coordinate of `0`.
#### Return Type
`number`
#### Parameters
* **other**<br>
	Type: `Vector2D`<br>
	The vector to cross with

---

### Vector2D.fromPolar(theta, r)
Creates a vector from polar coordinates.
#### Return Type
`Vector2D`
#### Parameters
* **theta**<br>
	Type: `readonly number`<br>
	The polar *θ* coordinate of the vector
* **r**<br>
	Type: `readonly number`<br>
	The polar *r* coordinate of the vector

