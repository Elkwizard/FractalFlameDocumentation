# UI
This module provides functionality for binding effects to buttons and handling change submission logic. It is not wrapped in a class, instead providing functionality with global functions.

> [!NOTE]
The associated source code can be found in [UI.ts](https://github.com/XenTempest/FractalFlame/blob/master/UI.ts).

## Functions
### <small><small><small></small></small></small><br>bindButton(action)
Binds a function to a button based on its `.name`. For example, the following binds a handler to a button with `id="doAlert"`:
```ts
function doAlert() {
	alert("Clicked!");
}
bindButton(doAlert);
```

#### Parameters
* **action**<br>
	Type: `() => void`<br>
	The function to call when the button is pressed. This must be a named function, and its `.name` property will be used as an `id` attribute to look up the associated HTML button

---

### <small><small><small></small></small></small><br>syncWithUI()
Submits all UI changes and restarts fractal rendering with new settings if and only if **Instant Changes** is checked. This function should be called after every UI change, such as a slider or number update, to preserve the effect of **Instant Changes**.



