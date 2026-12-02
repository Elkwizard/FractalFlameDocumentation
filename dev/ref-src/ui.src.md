# UI
This module provides functionality for binding effects to buttons and handling change submission logic. It is not wrapped in a class, instead providing functionality with global functions.

## Source
UI

## Functions
void bindButton(
	() => void action :: the function to call when the button is pressed. This must be a named function, and its `.name` property will be used as an `id` attribute to look up the associated HTML button
) :: Binds a function to a button based on its `.name`. For example, the following binds a handler to a button with `id="doAlert"`:
```ts
function doAlert() {
	alert("Clicked!");
}
bindButton(doAlert);
```

void syncWithUI()
:: Submits all UI changes and restarts fractal rendering with new settings if and only if **Instant Changes** is checked. This function should be called after every UI change, such as a slider or number update, to preserve the effect of **Instant Changes**.