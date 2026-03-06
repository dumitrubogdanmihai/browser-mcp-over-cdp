{
  "domainName": "Media",
  "domainDescription": "This domain allows detailed inspection of media elements.",
  "types": [
    {
      "id": "PlayerId",
      "description": "Players will get an ID that is unique within the agent context.",
      "type": "string"
    },
    {
      "id": "Timestamp",
      "type": "number"
    },
    {
      "id": "PlayerMessage",
      "description": "Have one type per entry in MediaLogRecord::Type\nCorresponds to kMessage",
      "type": "object",
      "properties": [
        {
          "name": "level",
          "description": "Keep in sync with MediaLogMessageLevel\nWe are currently keeping the message level 'error' separate from the\nPlayerError type because right now they represent different things,\nthis one being a DVLOG(ERROR) style log message that gets printed\nbased on what log level is selected in the UI, and the other is a\nrepresentation of a media::PipelineStatus object. Soon however we're\ngoing to be moving away from using PipelineStatus for errors and\nintroducing a new error type which should hopefully let us integrate\nthe error log level into the PlayerError type.",
          "type": "string",
          "enum": [
            "error",
            "warning",
            "info",
            "debug"
          ]
        },
        {
          "name": "message",
          "type": "string"
        }
      ]
    },
    {
      "id": "PlayerProperty",
      "description": "Corresponds to kMediaPropertyChange",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "value",
          "type": "string"
        }
      ]
    },
    {
      "id": "PlayerEvent",
      "description": "Corresponds to kMediaEventTriggered",
      "type": "object",
      "properties": [
        {
          "name": "timestamp",
          "$ref": "Timestamp"
        },
        {
          "name": "value",
          "type": "string"
        }
      ]
    },
    {
      "id": "PlayerErrorSourceLocation",
      "description": "Represents logged source line numbers reported in an error.\nNOTE: file and line are from chromium c++ implementation code, not js.",
      "type": "object",
      "properties": [
        {
          "name": "file",
          "type": "string"
        },
        {
          "name": "line",
          "type": "integer"
        }
      ]
    },
    {
      "id": "PlayerError",
      "description": "Corresponds to kMediaError",
      "type": "object",
      "properties": [
        {
          "name": "errorType",
          "type": "string"
        },
        {
          "name": "code",
          "description": "Code is the numeric enum entry for a specific set of error codes, such\nas PipelineStatusCodes in media/base/pipeline_status.h",
          "type": "integer"
        },
        {
          "name": "stack",
          "description": "A trace of where this error was caused / where it passed through.",
          "type": "array",
          "items": {
            "$ref": "PlayerErrorSourceLocation"
          }
        },
        {
          "name": "cause",
          "description": "Errors potentially have a root cause error, ie, a DecoderError might be\ncaused by an WindowsError",
          "type": "array",
          "items": {
            "$ref": "PlayerError"
          }
        },
        {
          "name": "data",
          "description": "Extra data attached to an error, such as an HRESULT, Video Codec, etc.",
          "type": "object"
        }
      ]
    },
    {
      "id": "Player",
      "type": "object",
      "properties": [
        {
          "name": "playerId",
          "$ref": "PlayerId"
        },
        {
          "name": "domNodeId",
          "optional": true,
          "$ref": "DOM.BackendNodeId"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "enable",
      "description": "Enables the Media domain"
    },
    {
      "name": "disable",
      "description": "Disables the Media domain."
    }
  ],
  "events": [
    {
      "name": "playerPropertiesChanged",
      "description": "This can be called multiple times, and can be used to set / override /\nremove player properties. A null propValue indicates removal.",
      "parameters": [
        {
          "name": "playerId",
          "$ref": "PlayerId"
        },
        {
          "name": "properties",
          "type": "array",
          "items": {
            "$ref": "PlayerProperty"
          }
        }
      ]
    },
    {
      "name": "playerEventsAdded",
      "description": "Send events as a list, allowing them to be batched on the browser for less\ncongestion. If batched, events must ALWAYS be in chronological order.",
      "parameters": [
        {
          "name": "playerId",
          "$ref": "PlayerId"
        },
        {
          "name": "events",
          "type": "array",
          "items": {
            "$ref": "PlayerEvent"
          }
        }
      ]
    },
    {
      "name": "playerMessagesLogged",
      "description": "Send a list of any messages that need to be delivered.",
      "parameters": [
        {
          "name": "playerId",
          "$ref": "PlayerId"
        },
        {
          "name": "messages",
          "type": "array",
          "items": {
            "$ref": "PlayerMessage"
          }
        }
      ]
    },
    {
      "name": "playerErrorsRaised",
      "description": "Send a list of any errors that need to be delivered.",
      "parameters": [
        {
          "name": "playerId",
          "$ref": "PlayerId"
        },
        {
          "name": "errors",
          "type": "array",
          "items": {
            "$ref": "PlayerError"
          }
        }
      ]
    },
    {
      "name": "playerCreated",
      "description": "Called whenever a player is created, or when a new agent joins and receives\na list of active players. If an agent is restored, it will receive one\nevent for each active player.",
      "parameters": [
        {
          "name": "player",
          "$ref": "Player"
        }
      ]
    }
  ]
}