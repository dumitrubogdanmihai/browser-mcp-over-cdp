{
  "domainName": "Animation",
  "types": [
    {
      "id": "Animation",
      "description": "Animation instance.",
      "type": "object",
      "properties": [
        {
          "name": "id",
          "description": "`Animation`'s id.",
          "type": "string"
        },
        {
          "name": "name",
          "description": "`Animation`'s name.",
          "type": "string"
        },
        {
          "name": "pausedState",
          "description": "`Animation`'s internal paused state.",
          "type": "boolean"
        },
        {
          "name": "playState",
          "description": "`Animation`'s play state.",
          "type": "string"
        },
        {
          "name": "playbackRate",
          "description": "`Animation`'s playback rate.",
          "type": "number"
        },
        {
          "name": "startTime",
          "description": "`Animation`'s start time.\nMilliseconds for time based animations and\npercentage [0 - 100] for scroll driven animations\n(i.e. when viewOrScrollTimeline exists).",
          "type": "number"
        },
        {
          "name": "currentTime",
          "description": "`Animation`'s current time.",
          "type": "number"
        },
        {
          "name": "type",
          "description": "Animation type of `Animation`.",
          "type": "string",
          "enum": [
            "CSSTransition",
            "CSSAnimation",
            "WebAnimation"
          ]
        },
        {
          "name": "source",
          "description": "`Animation`'s source animation node.",
          "optional": true,
          "$ref": "AnimationEffect"
        },
        {
          "name": "cssId",
          "description": "A unique ID for `Animation` representing the sources that triggered this CSS\nanimation/transition.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "viewOrScrollTimeline",
          "description": "View or scroll timeline",
          "optional": true,
          "$ref": "ViewOrScrollTimeline"
        }
      ]
    },
    {
      "id": "ViewOrScrollTimeline",
      "description": "Timeline instance",
      "type": "object",
      "properties": [
        {
          "name": "sourceNodeId",
          "description": "Scroll container node",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "startOffset",
          "description": "Represents the starting scroll position of the timeline\nas a length offset in pixels from scroll origin.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "endOffset",
          "description": "Represents the ending scroll position of the timeline\nas a length offset in pixels from scroll origin.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "subjectNodeId",
          "description": "The element whose principal box's visibility in the\nscrollport defined the progress of the timeline.\nDoes not exist for animations with ScrollTimeline",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "axis",
          "description": "Orientation of the scroll",
          "$ref": "DOM.ScrollOrientation"
        }
      ]
    },
    {
      "id": "AnimationEffect",
      "description": "AnimationEffect instance",
      "type": "object",
      "properties": [
        {
          "name": "delay",
          "description": "`AnimationEffect`'s delay.",
          "type": "number"
        },
        {
          "name": "endDelay",
          "description": "`AnimationEffect`'s end delay.",
          "type": "number"
        },
        {
          "name": "iterationStart",
          "description": "`AnimationEffect`'s iteration start.",
          "type": "number"
        },
        {
          "name": "iterations",
          "description": "`AnimationEffect`'s iterations. Omitted if the value is infinite.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "duration",
          "description": "`AnimationEffect`'s iteration duration.\nMilliseconds for time based animations and\npercentage [0 - 100] for scroll driven animations\n(i.e. when viewOrScrollTimeline exists).",
          "type": "number"
        },
        {
          "name": "direction",
          "description": "`AnimationEffect`'s playback direction.",
          "type": "string"
        },
        {
          "name": "fill",
          "description": "`AnimationEffect`'s fill mode.",
          "type": "string"
        },
        {
          "name": "backendNodeId",
          "description": "`AnimationEffect`'s target node.",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "keyframesRule",
          "description": "`AnimationEffect`'s keyframes.",
          "optional": true,
          "$ref": "KeyframesRule"
        },
        {
          "name": "easing",
          "description": "`AnimationEffect`'s timing function.",
          "type": "string"
        }
      ]
    },
    {
      "id": "KeyframesRule",
      "description": "Keyframes Rule",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "CSS keyframed animation's name.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "keyframes",
          "description": "List of animation keyframes.",
          "type": "array",
          "items": {
            "$ref": "KeyframeStyle"
          }
        }
      ]
    },
    {
      "id": "KeyframeStyle",
      "description": "Keyframe Style",
      "type": "object",
      "properties": [
        {
          "name": "offset",
          "description": "Keyframe's time offset.",
          "type": "string"
        },
        {
          "name": "easing",
          "description": "`AnimationEffect`'s timing function.",
          "type": "string"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "disable",
      "description": "Disables animation domain notifications."
    },
    {
      "name": "enable",
      "description": "Enables animation domain notifications."
    },
    {
      "name": "getCurrentTime",
      "description": "Returns the current time of the an animation.",
      "parameters": [
        {
          "name": "id",
          "description": "Id of animation.",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "currentTime",
          "description": "Current time of the page.",
          "type": "number"
        }
      ]
    },
    {
      "name": "getPlaybackRate",
      "description": "Gets the playback rate of the document timeline.",
      "returns": [
        {
          "name": "playbackRate",
          "description": "Playback rate for animations on page.",
          "type": "number"
        }
      ]
    },
    {
      "name": "releaseAnimations",
      "description": "Releases a set of animations to no longer be manipulated.",
      "parameters": [
        {
          "name": "animations",
          "description": "List of animation ids to seek.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "resolveAnimation",
      "description": "Gets the remote object of the Animation.",
      "parameters": [
        {
          "name": "animationId",
          "description": "Animation id.",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "remoteObject",
          "description": "Corresponding remote object.",
          "$ref": "Runtime.RemoteObject"
        }
      ]
    },
    {
      "name": "seekAnimations",
      "description": "Seek a set of animations to a particular time within each animation.",
      "parameters": [
        {
          "name": "animations",
          "description": "List of animation ids to seek.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "currentTime",
          "description": "Set the current time of each animation.",
          "type": "number"
        }
      ]
    },
    {
      "name": "setPaused",
      "description": "Sets the paused state of a set of animations.",
      "parameters": [
        {
          "name": "animations",
          "description": "Animations to set the pause state of.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "paused",
          "description": "Paused state to set to.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setPlaybackRate",
      "description": "Sets the playback rate of the document timeline.",
      "parameters": [
        {
          "name": "playbackRate",
          "description": "Playback rate for animations on page",
          "type": "number"
        }
      ]
    },
    {
      "name": "setTiming",
      "description": "Sets the timing of an animation node.",
      "parameters": [
        {
          "name": "animationId",
          "description": "Animation id.",
          "type": "string"
        },
        {
          "name": "duration",
          "description": "Duration of the animation.",
          "type": "number"
        },
        {
          "name": "delay",
          "description": "Delay of the animation.",
          "type": "number"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "animationCanceled",
      "description": "Event for when an animation has been cancelled.",
      "parameters": [
        {
          "name": "id",
          "description": "Id of the animation that was cancelled.",
          "type": "string"
        }
      ]
    },
    {
      "name": "animationCreated",
      "description": "Event for each animation that has been created.",
      "parameters": [
        {
          "name": "id",
          "description": "Id of the animation that was created.",
          "type": "string"
        }
      ]
    },
    {
      "name": "animationStarted",
      "description": "Event for animation that has been started.",
      "parameters": [
        {
          "name": "animation",
          "description": "Animation that was started.",
          "$ref": "Animation"
        }
      ]
    },
    {
      "name": "animationUpdated",
      "description": "Event for animation that has been updated.",
      "parameters": [
        {
          "name": "animation",
          "description": "Animation that was updated.",
          "$ref": "Animation"
        }
      ]
    }
  ]
}