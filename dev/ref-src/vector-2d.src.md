# class Vector2D
This class represents a 2-dimensional euclidean vector in cartesian coordinates, with support for many common operations and coordinate transforms.

## Source
VectorMath

## Properties
number x :: the x coordinate of the vector
number y :: the y coordinate of the vector
readonly number r :: the polar *r* coordinate of the vector
readonly number theta :: the polar *θ* coordinate of the vector

## Functions
Vector2D constructor(
	@x
	@y
) :: Creates a new Vector2D using its cartesian coordinates

number angle()
:: Computes the *θ* coordinate of the vector.

number length()
:: Computes the length of the vector.

Vector2D normalize()
:: Returns a vector in the same direction as the caller with length `1`. If the caller is the zero vector, the behavior is undefined.

Vector2D inv()
:: Returns a vector pointing in the opposite direction but with the same length as the caller.

Vector2D add(
	Vector2D addend :: the vector to add
) :: Returns the vector sum of the caller and another given vector.

Vector2D sub(
	Vector2D subtrahend :: the vector to subtract
) :: Returns the vector difference between the caller and another given vector.

Vector2D scale(
	number factor :: the factor to scale the length by
) :: Returns the scalar/vector product between the caller and a given number.

number dot(
	Vector2D other :: the vector to dot with
) :: Returns the dot product between the caller and another given vector.

number cross(
	Vector2D other :: the vector to cross with
) :: Returns the z coordinate of the cross product between the caller and another vector, both extended to 3D with a z coordinate of `0`.

'static Vector2D fromPolar(
	@theta
	@r
) :: Creates a vector from polar coordinates.