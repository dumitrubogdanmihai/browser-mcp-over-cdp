{
  "domainName": "BackgroundService",
  "domainDescription": "Defines events for background web platform features.",
  "types": [
    {
      "id": "ServiceName",
      "description": "The Background Service that will be associated with the commands/events.\nEvery Background Service operates independently, but they share the same\nAPI.",
      "type": "string",
      "enum": [
        "backgroundFetch",
        "backgroundSync",
        "pushMessaging",
        "notifications",
        "paymentHandler",
        "periodicBackgroundSync"
      ]
    },
    {
      "id": "EventMetadata",
      "description": "A key-value pair for additional event information to pass along.",
      "type": "object",
      "properties": [
        {
          "name": "key",
          "type": "string"
        },
        {
          "name": "value",
          "type": "string"
        }
      ]
    },
    {
      "id": "BackgroundServiceEvent",
      "type": "object",
      "properties": [
        {
          "name": "timestamp",
          "description": "Timestamp of the event (in seconds).",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "origin",
          "description": "The origin this event belongs to.",
          "type": "string"
        },
        {
          "name": "serviceWorkerRegistrationId",
          "description": "The Service Worker ID that initiated the event.",
          "$ref": "ServiceWorker.RegistrationID"
        },
        {
          "name": "service",
          "description": "The Background Service this event belongs to.",
          "$ref": "ServiceName"
        },
        {
          "name": "eventName",
          "description": "A description of the event.",
          "type": "string"
        },
        {
          "name": "instanceId",
          "description": "An identifier that groups related events together.",
          "type": "string"
        },
        {
          "name": "eventMetadata",
          "description": "A list of event-specific information.",
          "type": "array",
          "items": {
            "$ref": "EventMetadata"
          }
        },
        {
          "name": "storageKey",
          "description": "Storage key this event belongs to.",
          "type": "string"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "startObserving",
      "description": "Enables event updates for the service.",
      "parameters": [
        {
          "name": "service",
          "$ref": "ServiceName"
        }
      ]
    },
    {
      "name": "stopObserving",
      "description": "Disables event updates for the service.",
      "parameters": [
        {
          "name": "service",
          "$ref": "ServiceName"
        }
      ]
    },
    {
      "name": "setRecording",
      "description": "Set the recording state for the service.",
      "parameters": [
        {
          "name": "shouldRecord",
          "type": "boolean"
        },
        {
          "name": "service",
          "$ref": "ServiceName"
        }
      ]
    },
    {
      "name": "clearEvents",
      "description": "Clears all stored data for the service.",
      "parameters": [
        {
          "name": "service",
          "$ref": "ServiceName"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "recordingStateChanged",
      "description": "Called when the recording state for the service has been updated.",
      "parameters": [
        {
          "name": "isRecording",
          "type": "boolean"
        },
        {
          "name": "service",
          "$ref": "ServiceName"
        }
      ]
    },
    {
      "name": "backgroundServiceEventReceived",
      "description": "Called with all existing backgroundServiceEvents when enabled, and all new\nevents afterwards if enabled and recording.",
      "parameters": [
        {
          "name": "backgroundServiceEvent",
          "$ref": "BackgroundServiceEvent"
        }
      ]
    }
  ]
}