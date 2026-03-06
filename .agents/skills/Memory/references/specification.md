{
  "domainName": "Memory",
  "types": [
    {
      "id": "PressureLevel",
      "description": "Memory pressure level.",
      "type": "string",
      "enum": [
        "moderate",
        "critical"
      ]
    },
    {
      "id": "SamplingProfileNode",
      "description": "Heap profile sample.",
      "type": "object",
      "properties": [
        {
          "name": "size",
          "description": "Size of the sampled allocation.",
          "type": "number"
        },
        {
          "name": "total",
          "description": "Total bytes attributed to this sample.",
          "type": "number"
        },
        {
          "name": "stack",
          "description": "Execution stack at the point of allocation.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "id": "SamplingProfile",
      "description": "Array of heap profile samples.",
      "type": "object",
      "properties": [
        {
          "name": "samples",
          "type": "array",
          "items": {
            "$ref": "SamplingProfileNode"
          }
        },
        {
          "name": "modules",
          "type": "array",
          "items": {
            "$ref": "Module"
          }
        }
      ]
    },
    {
      "id": "Module",
      "description": "Executable module information",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Name of the module.",
          "type": "string"
        },
        {
          "name": "uuid",
          "description": "UUID of the module.",
          "type": "string"
        },
        {
          "name": "baseAddress",
          "description": "Base address where the module is loaded into memory. Encoded as a decimal\nor hexadecimal (0x prefixed) string.",
          "type": "string"
        },
        {
          "name": "size",
          "description": "Size of the module in bytes.",
          "type": "number"
        }
      ]
    },
    {
      "id": "DOMCounter",
      "description": "DOM object counter data.",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Object name. Note: object names should be presumed volatile and clients should not expect\nthe returned names to be consistent across runs.",
          "type": "string"
        },
        {
          "name": "count",
          "description": "Object count.",
          "type": "integer"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "getDOMCounters",
      "description": "Retruns current DOM object counters.",
      "returns": [
        {
          "name": "documents",
          "type": "integer"
        },
        {
          "name": "nodes",
          "type": "integer"
        },
        {
          "name": "jsEventListeners",
          "type": "integer"
        }
      ]
    },
    {
      "name": "getDOMCountersForLeakDetection",
      "description": "Retruns DOM object counters after preparing renderer for leak detection.",
      "returns": [
        {
          "name": "counters",
          "description": "DOM object counters.",
          "type": "array",
          "items": {
            "$ref": "DOMCounter"
          }
        }
      ]
    },
    {
      "name": "prepareForLeakDetection",
      "description": "Prepares for leak detection by terminating workers, stopping spellcheckers,\ndropping non-essential internal caches, running garbage collections, etc."
    },
    {
      "name": "forciblyPurgeJavaScriptMemory",
      "description": "Simulate OomIntervention by purging V8 memory."
    },
    {
      "name": "setPressureNotificationsSuppressed",
      "description": "Enable/disable suppressing memory pressure notifications in all processes.",
      "parameters": [
        {
          "name": "suppressed",
          "description": "If true, memory pressure notifications will be suppressed.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "simulatePressureNotification",
      "description": "Simulate a memory pressure notification in all processes.",
      "parameters": [
        {
          "name": "level",
          "description": "Memory pressure level of the notification.",
          "$ref": "PressureLevel"
        }
      ]
    },
    {
      "name": "startSampling",
      "description": "Start collecting native memory profile.",
      "parameters": [
        {
          "name": "samplingInterval",
          "description": "Average number of bytes between samples.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "suppressRandomness",
          "description": "Do not randomize intervals between samples.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "stopSampling",
      "description": "Stop collecting native memory profile."
    },
    {
      "name": "getAllTimeSamplingProfile",
      "description": "Retrieve native memory allocations profile\ncollected since renderer process startup.",
      "returns": [
        {
          "name": "profile",
          "$ref": "SamplingProfile"
        }
      ]
    },
    {
      "name": "getBrowserSamplingProfile",
      "description": "Retrieve native memory allocations profile\ncollected since browser process startup.",
      "returns": [
        {
          "name": "profile",
          "$ref": "SamplingProfile"
        }
      ]
    },
    {
      "name": "getSamplingProfile",
      "description": "Retrieve native memory allocations profile collected since last\n`startSampling` call.",
      "returns": [
        {
          "name": "profile",
          "$ref": "SamplingProfile"
        }
      ]
    }
  ]
}