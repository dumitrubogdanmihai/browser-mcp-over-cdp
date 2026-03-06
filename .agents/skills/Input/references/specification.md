{
  "domainName": "Input",
  "types": [
    {
      "id": "TouchPoint",
      "type": "object",
      "properties": [
        {
          "name": "x",
          "description": "X coordinate of the event relative to the main frame's viewport in CSS pixels.",
          "type": "number"
        },
        {
          "name": "y",
          "description": "Y coordinate of the event relative to the main frame's viewport in CSS pixels. 0 refers to\nthe top of the viewport and Y increases as it proceeds towards the bottom of the viewport.",
          "type": "number"
        },
        {
          "name": "radiusX",
          "description": "X radius of the touch area (default: 1.0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "radiusY",
          "description": "Y radius of the touch area (default: 1.0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "rotationAngle",
          "description": "Rotation angle (default: 0.0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "force",
          "description": "Force (default: 1.0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "tangentialPressure",
          "description": "The normalized tangential pressure, which has a range of [-1,1] (default: 0).",
          "experimental": true,
          "optional": true,
          "type": "number"
        },
        {
          "name": "tiltX",
          "description": "The plane angle between the Y-Z plane and the plane containing both the stylus axis and the Y axis, in degrees of the range [-90,90], a positive tiltX is to the right (default: 0)",
          "optional": true,
          "type": "number"
        },
        {
          "name": "tiltY",
          "description": "The plane angle between the X-Z plane and the plane containing both the stylus axis and the X axis, in degrees of the range [-90,90], a positive tiltY is towards the user (default: 0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "twist",
          "description": "The clockwise rotation of a pen stylus around its own major axis, in degrees in the range [0,359] (default: 0).",
          "experimental": true,
          "optional": true,
          "type": "integer"
        },
        {
          "name": "id",
          "description": "Identifier used to track touch sources between events, must be unique within an event.",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "id": "GestureSourceType",
      "experimental": true,
      "type": "string",
      "enum": [
        "default",
        "touch",
        "mouse"
      ]
    },
    {
      "id": "MouseButton",
      "type": "string",
      "enum": [
        "none",
        "left",
        "middle",
        "right",
        "back",
        "forward"
      ]
    },
    {
      "id": "TimeSinceEpoch",
      "description": "UTC time in seconds, counted from January 1, 1970.",
      "type": "number"
    },
    {
      "id": "DragDataItem",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "mimeType",
          "description": "Mime type of the dragged data.",
          "type": "string"
        },
        {
          "name": "data",
          "description": "Depending of the value of `mimeType`, it contains the dragged link,\ntext, HTML markup or any other data.",
          "type": "string"
        },
        {
          "name": "title",
          "description": "Title associated with a link. Only valid when `mimeType` == \"text/uri-list\".",
          "optional": true,
          "type": "string"
        },
        {
          "name": "baseURL",
          "description": "Stores the base URL for the contained markup. Only valid when `mimeType`\n== \"text/html\".",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "DragData",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "items",
          "type": "array",
          "items": {
            "$ref": "DragDataItem"
          }
        },
        {
          "name": "files",
          "description": "List of filenames that should be included when dropping",
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "dragOperationsMask",
          "description": "Bit field representing allowed drag operations. Copy = 1, Link = 2, Move = 16",
          "type": "integer"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "dispatchDragEvent",
      "description": "Dispatches a drag event into the page.",
      "experimental": true,
      "parameters": [
        {
          "name": "type",
          "description": "Type of the drag event.",
          "type": "string",
          "enum": [
            "dragEnter",
            "dragOver",
            "drop",
            "dragCancel"
          ]
        },
        {
          "name": "x",
          "description": "X coordinate of the event relative to the main frame's viewport in CSS pixels.",
          "type": "number"
        },
        {
          "name": "y",
          "description": "Y coordinate of the event relative to the main frame's viewport in CSS pixels. 0 refers to\nthe top of the viewport and Y increases as it proceeds towards the bottom of the viewport.",
          "type": "number"
        },
        {
          "name": "data",
          "$ref": "DragData"
        },
        {
          "name": "modifiers",
          "description": "Bit field representing pressed modifier keys. Alt=1, Ctrl=2, Meta/Command=4, Shift=8\n(default: 0).",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "name": "dispatchKeyEvent",
      "description": "Dispatches a key event to the page.",
      "parameters": [
        {
          "name": "type",
          "description": "Type of the key event.",
          "type": "string",
          "enum": [
            "keyDown",
            "keyUp",
            "rawKeyDown",
            "char"
          ]
        },
        {
          "name": "modifiers",
          "description": "Bit field representing pressed modifier keys. Alt=1, Ctrl=2, Meta/Command=4, Shift=8\n(default: 0).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "timestamp",
          "description": "Time at which the event occurred.",
          "optional": true,
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "text",
          "description": "Text as generated by processing a virtual key code with a keyboard layout. Not needed for\nfor `keyUp` and `rawKeyDown` events (default: \"\")",
          "optional": true,
          "type": "string"
        },
        {
          "name": "unmodifiedText",
          "description": "Text that would have been generated by the keyboard if no modifiers were pressed (except for\nshift). Useful for shortcut (accelerator) key handling (default: \"\").",
          "optional": true,
          "type": "string"
        },
        {
          "name": "keyIdentifier",
          "description": "Unique key identifier (e.g., 'U+0041') (default: \"\").",
          "optional": true,
          "type": "string"
        },
        {
          "name": "code",
          "description": "Unique DOM defined string value for each physical key (e.g., 'KeyA') (default: \"\").",
          "optional": true,
          "type": "string"
        },
        {
          "name": "key",
          "description": "Unique DOM defined string value describing the meaning of the key in the context of active\nmodifiers, keyboard layout, etc (e.g., 'AltGr') (default: \"\").",
          "optional": true,
          "type": "string"
        },
        {
          "name": "windowsVirtualKeyCode",
          "description": "Windows virtual key code (default: 0).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "nativeVirtualKeyCode",
          "description": "Native virtual key code (default: 0).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "autoRepeat",
          "description": "Whether the event was generated from auto repeat (default: false).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isKeypad",
          "description": "Whether the event was generated from the keypad (default: false).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isSystemKey",
          "description": "Whether the event was a system key event (default: false).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "location",
          "description": "Whether the event was from the left or right side of the keyboard. 1=Left, 2=Right (default:\n0).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "commands",
          "description": "Editing commands to send with the key event (e.g., 'selectAll') (default: []).\nThese are related to but not equal the command names used in `document.execCommand` and NSStandardKeyBindingResponding.\nSee https://source.chromium.org/chromium/chromium/src/+/main:third_party/blink/renderer/core/editing/commands/editor_command_names.h for valid command names.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "insertText",
      "description": "This method emulates inserting text that doesn't come from a key press,\nfor example an emoji keyboard or an IME.",
      "experimental": true,
      "parameters": [
        {
          "name": "text",
          "description": "The text to insert.",
          "type": "string"
        }
      ]
    },
    {
      "name": "imeSetComposition",
      "description": "This method sets the current candidate text for IME.\nUse imeCommitComposition to commit the final text.\nUse imeSetComposition with empty string as text to cancel composition.",
      "experimental": true,
      "parameters": [
        {
          "name": "text",
          "description": "The text to insert",
          "type": "string"
        },
        {
          "name": "selectionStart",
          "description": "selection start",
          "type": "integer"
        },
        {
          "name": "selectionEnd",
          "description": "selection end",
          "type": "integer"
        },
        {
          "name": "replacementStart",
          "description": "replacement start",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "replacementEnd",
          "description": "replacement end",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "name": "dispatchMouseEvent",
      "description": "Dispatches a mouse event to the page.",
      "parameters": [
        {
          "name": "type",
          "description": "Type of the mouse event.",
          "type": "string",
          "enum": [
            "mousePressed",
            "mouseReleased",
            "mouseMoved",
            "mouseWheel"
          ]
        },
        {
          "name": "x",
          "description": "X coordinate of the event relative to the main frame's viewport in CSS pixels.",
          "type": "number"
        },
        {
          "name": "y",
          "description": "Y coordinate of the event relative to the main frame's viewport in CSS pixels. 0 refers to\nthe top of the viewport and Y increases as it proceeds towards the bottom of the viewport.",
          "type": "number"
        },
        {
          "name": "modifiers",
          "description": "Bit field representing pressed modifier keys. Alt=1, Ctrl=2, Meta/Command=4, Shift=8\n(default: 0).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "timestamp",
          "description": "Time at which the event occurred.",
          "optional": true,
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "button",
          "description": "Mouse button (default: \"none\").",
          "optional": true,
          "$ref": "MouseButton"
        },
        {
          "name": "buttons",
          "description": "A number indicating which buttons are pressed on the mouse when a mouse event is triggered.\nLeft=1, Right=2, Middle=4, Back=8, Forward=16, None=0.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "clickCount",
          "description": "Number of times the mouse button was clicked (default: 0).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "force",
          "description": "The normalized pressure, which has a range of [0,1] (default: 0).",
          "experimental": true,
          "optional": true,
          "type": "number"
        },
        {
          "name": "tangentialPressure",
          "description": "The normalized tangential pressure, which has a range of [-1,1] (default: 0).",
          "experimental": true,
          "optional": true,
          "type": "number"
        },
        {
          "name": "tiltX",
          "description": "The plane angle between the Y-Z plane and the plane containing both the stylus axis and the Y axis, in degrees of the range [-90,90], a positive tiltX is to the right (default: 0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "tiltY",
          "description": "The plane angle between the X-Z plane and the plane containing both the stylus axis and the X axis, in degrees of the range [-90,90], a positive tiltY is towards the user (default: 0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "twist",
          "description": "The clockwise rotation of a pen stylus around its own major axis, in degrees in the range [0,359] (default: 0).",
          "experimental": true,
          "optional": true,
          "type": "integer"
        },
        {
          "name": "deltaX",
          "description": "X delta in CSS pixels for mouse wheel event (default: 0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "deltaY",
          "description": "Y delta in CSS pixels for mouse wheel event (default: 0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "pointerType",
          "description": "Pointer type (default: \"mouse\").",
          "optional": true,
          "type": "string",
          "enum": [
            "mouse",
            "pen"
          ]
        }
      ]
    },
    {
      "name": "dispatchTouchEvent",
      "description": "Dispatches a touch event to the page.",
      "parameters": [
        {
          "name": "type",
          "description": "Type of the touch event. TouchEnd and TouchCancel must not contain any touch points, while\nTouchStart and TouchMove must contains at least one.",
          "type": "string",
          "enum": [
            "touchStart",
            "touchEnd",
            "touchMove",
            "touchCancel"
          ]
        },
        {
          "name": "touchPoints",
          "description": "Active touch points on the touch device. One event per any changed point (compared to\nprevious touch event in a sequence) is generated, emulating pressing/moving/releasing points\none by one.",
          "type": "array",
          "items": {
            "$ref": "TouchPoint"
          }
        },
        {
          "name": "modifiers",
          "description": "Bit field representing pressed modifier keys. Alt=1, Ctrl=2, Meta/Command=4, Shift=8\n(default: 0).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "timestamp",
          "description": "Time at which the event occurred.",
          "optional": true,
          "$ref": "TimeSinceEpoch"
        }
      ]
    },
    {
      "name": "cancelDragging",
      "description": "Cancels any active dragging in the page."
    },
    {
      "name": "emulateTouchFromMouseEvent",
      "description": "Emulates touch event from the mouse event parameters.",
      "experimental": true,
      "parameters": [
        {
          "name": "type",
          "description": "Type of the mouse event.",
          "type": "string",
          "enum": [
            "mousePressed",
            "mouseReleased",
            "mouseMoved",
            "mouseWheel"
          ]
        },
        {
          "name": "x",
          "description": "X coordinate of the mouse pointer in DIP.",
          "type": "integer"
        },
        {
          "name": "y",
          "description": "Y coordinate of the mouse pointer in DIP.",
          "type": "integer"
        },
        {
          "name": "button",
          "description": "Mouse button. Only \"none\", \"left\", \"right\" are supported.",
          "$ref": "MouseButton"
        },
        {
          "name": "timestamp",
          "description": "Time at which the event occurred (default: current time).",
          "optional": true,
          "$ref": "TimeSinceEpoch"
        },
        {
          "name": "deltaX",
          "description": "X delta in DIP for mouse wheel event (default: 0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "deltaY",
          "description": "Y delta in DIP for mouse wheel event (default: 0).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "modifiers",
          "description": "Bit field representing pressed modifier keys. Alt=1, Ctrl=2, Meta/Command=4, Shift=8\n(default: 0).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "clickCount",
          "description": "Number of times the mouse button was clicked (default: 0).",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "name": "setIgnoreInputEvents",
      "description": "Ignores input events (useful while auditing page).",
      "parameters": [
        {
          "name": "ignore",
          "description": "Ignores input events processing when set to true.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setInterceptDrags",
      "description": "Prevents default drag and drop behavior and instead emits `Input.dragIntercepted` events.\nDrag and drop behavior can be directly controlled via `Input.dispatchDragEvent`.",
      "experimental": true,
      "parameters": [
        {
          "name": "enabled",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "synthesizePinchGesture",
      "description": "Synthesizes a pinch gesture over a time period by issuing appropriate touch events.",
      "experimental": true,
      "parameters": [
        {
          "name": "x",
          "description": "X coordinate of the start of the gesture in CSS pixels.",
          "type": "number"
        },
        {
          "name": "y",
          "description": "Y coordinate of the start of the gesture in CSS pixels.",
          "type": "number"
        },
        {
          "name": "scaleFactor",
          "description": "Relative scale factor after zooming (>1.0 zooms in, <1.0 zooms out).",
          "type": "number"
        },
        {
          "name": "relativeSpeed",
          "description": "Relative pointer speed in pixels per second (default: 800).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "gestureSourceType",
          "description": "Which type of input events to be generated (default: 'default', which queries the platform\nfor the preferred input type).",
          "optional": true,
          "$ref": "GestureSourceType"
        }
      ]
    },
    {
      "name": "synthesizeScrollGesture",
      "description": "Synthesizes a scroll gesture over a time period by issuing appropriate touch events.",
      "experimental": true,
      "parameters": [
        {
          "name": "x",
          "description": "X coordinate of the start of the gesture in CSS pixels.",
          "type": "number"
        },
        {
          "name": "y",
          "description": "Y coordinate of the start of the gesture in CSS pixels.",
          "type": "number"
        },
        {
          "name": "xDistance",
          "description": "The distance to scroll along the X axis (positive to scroll left).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "yDistance",
          "description": "The distance to scroll along the Y axis (positive to scroll up).",
          "optional": true,
          "type": "number"
        },
        {
          "name": "xOverscroll",
          "description": "The number of additional pixels to scroll back along the X axis, in addition to the given\ndistance.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "yOverscroll",
          "description": "The number of additional pixels to scroll back along the Y axis, in addition to the given\ndistance.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "preventFling",
          "description": "Prevent fling (default: true).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "speed",
          "description": "Swipe speed in pixels per second (default: 800).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "gestureSourceType",
          "description": "Which type of input events to be generated (default: 'default', which queries the platform\nfor the preferred input type).",
          "optional": true,
          "$ref": "GestureSourceType"
        },
        {
          "name": "repeatCount",
          "description": "The number of times to repeat the gesture (default: 0).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "repeatDelayMs",
          "description": "The number of milliseconds delay between each repeat. (default: 250).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "interactionMarkerName",
          "description": "The name of the interaction markers to generate, if not empty (default: \"\").",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "synthesizeTapGesture",
      "description": "Synthesizes a tap gesture over a time period by issuing appropriate touch events.",
      "experimental": true,
      "parameters": [
        {
          "name": "x",
          "description": "X coordinate of the start of the gesture in CSS pixels.",
          "type": "number"
        },
        {
          "name": "y",
          "description": "Y coordinate of the start of the gesture in CSS pixels.",
          "type": "number"
        },
        {
          "name": "duration",
          "description": "Duration between touchdown and touchup events in ms (default: 50).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "tapCount",
          "description": "Number of times to perform the tap (e.g. 2 for double tap, default: 1).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "gestureSourceType",
          "description": "Which type of input events to be generated (default: 'default', which queries the platform\nfor the preferred input type).",
          "optional": true,
          "$ref": "GestureSourceType"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "dragIntercepted",
      "description": "Emitted only when `Input.setInterceptDrags` is enabled. Use this data with `Input.dispatchDragEvent` to\nrestore normal drag and drop behavior.",
      "experimental": true,
      "parameters": [
        {
          "name": "data",
          "$ref": "DragData"
        }
      ]
    }
  ]
}