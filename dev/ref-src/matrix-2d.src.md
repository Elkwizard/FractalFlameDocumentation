# class Matrix2D
This class represents a 2x3 affine transformation matrix, capable of storing translations, shears, rotations, scales, and reflections. The 6 elements, labeled by letters, are layed out in the matrix as follows:
```
┌       ┐
│ a b c │
│ d e f │
└       ┘
```

## Source
MatrixMath

## Properties
Vector2D x :: the first column of the matrix, `(a, d)`
Vector2D y :: the second column of the matrix, `(b, e)`
Vector2D z :: the third column of the matrix, `(c, f)`

## Functions
Matrix2D constructor(
	number a :: the element labeled `a` in the diagram
	number b :: the element labeled `b` in the diagram
	number c :: the element labeled `c` in the diagram
	number d :: the element labeled `d` in the diagram
	number e :: the element labeled `e` in the diagram
	number f :: the element labeled `f` in the diagram
) :: Creates a new Matrix2D from its elements.

Vector2D times(
	Vector2D vector :: the vector to transform
) :: Returns the affine matrix vector product between the caller and a given vector. Specifically, this extends the given vector to 3D by adding a z coordinate of `1`, then left-multiplies the 3D vector by the calling matrix.