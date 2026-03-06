{
  "domainName": "WebAudio",
  "domainDescription": "This domain allows inspection of Web Audio API.\nhttps://webaudio.github.io/web-audio-api/",
  "types": [
    {
      "id": "GraphObjectId",
      "description": "An unique ID for a graph object (AudioContext, AudioNode, AudioParam) in Web Audio API",
      "type": "string"
    },
    {
      "id": "ContextType",
      "description": "Enum of BaseAudioContext types",
      "type": "string",
      "enum": [
        "realtime",
        "offline"
      ]
    },
    {
      "id": "ContextState",
      "description": "Enum of AudioContextState from the spec",
      "type": "string",
      "enum": [
        "suspended",
        "running",
        "closed",
        "interrupted"
      ]
    },
    {
      "id": "NodeType",
      "description": "Enum of AudioNode types",
      "type": "string"
    },
    {
      "id": "ChannelCountMode",
      "description": "Enum of AudioNode::ChannelCountMode from the spec",
      "type": "string",
      "enum": [
        "clamped-max",
        "explicit",
        "max"
      ]
    },
    {
      "id": "ChannelInterpretation",
      "description": "Enum of AudioNode::ChannelInterpretation from the spec",
      "type": "string",
      "enum": [
        "discrete",
        "speakers"
      ]
    },
    {
      "id": "ParamType",
      "description": "Enum of AudioParam types",
      "type": "string"
    },
    {
      "id": "AutomationRate",
      "description": "Enum of AudioParam::AutomationRate from the spec",
      "type": "string",
      "enum": [
        "a-rate",
        "k-rate"
      ]
    },
    {
      "id": "ContextRealtimeData",
      "description": "Fields in AudioContext that change in real-time.",
      "type": "object",
      "properties": [
        {
          "name": "currentTime",
          "description": "The current context time in second in BaseAudioContext.",
          "type": "number"
        },
        {
          "name": "renderCapacity",
          "description": "The time spent on rendering graph divided by render quantum duration,\nand multiplied by 100. 100 means the audio renderer reached the full\ncapacity and glitch may occur.",
          "type": "number"
        },
        {
          "name": "callbackIntervalMean",
          "description": "A running mean of callback interval.",
          "type": "number"
        },
        {
          "name": "callbackIntervalVariance",
          "description": "A running variance of callback interval.",
          "type": "number"
        }
      ]
    },
    {
      "id": "BaseAudioContext",
      "description": "Protocol object for BaseAudioContext",
      "type": "object",
      "properties": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "contextType",
          "$ref": "ContextType"
        },
        {
          "name": "contextState",
          "$ref": "ContextState"
        },
        {
          "name": "realtimeData",
          "optional": true,
          "$ref": "ContextRealtimeData"
        },
        {
          "name": "callbackBufferSize",
          "description": "Platform-dependent callback buffer size.",
          "type": "number"
        },
        {
          "name": "maxOutputChannelCount",
          "description": "Number of output channels supported by audio hardware in use.",
          "type": "number"
        },
        {
          "name": "sampleRate",
          "description": "Context sample rate.",
          "type": "number"
        }
      ]
    },
    {
      "id": "AudioListener",
      "description": "Protocol object for AudioListener",
      "type": "object",
      "properties": [
        {
          "name": "listenerId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        }
      ]
    },
    {
      "id": "AudioNode",
      "description": "Protocol object for AudioNode",
      "type": "object",
      "properties": [
        {
          "name": "nodeId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "nodeType",
          "$ref": "NodeType"
        },
        {
          "name": "numberOfInputs",
          "type": "number"
        },
        {
          "name": "numberOfOutputs",
          "type": "number"
        },
        {
          "name": "channelCount",
          "type": "number"
        },
        {
          "name": "channelCountMode",
          "$ref": "ChannelCountMode"
        },
        {
          "name": "channelInterpretation",
          "$ref": "ChannelInterpretation"
        }
      ]
    },
    {
      "id": "AudioParam",
      "description": "Protocol object for AudioParam",
      "type": "object",
      "properties": [
        {
          "name": "paramId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "nodeId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "paramType",
          "$ref": "ParamType"
        },
        {
          "name": "rate",
          "$ref": "AutomationRate"
        },
        {
          "name": "defaultValue",
          "type": "number"
        },
        {
          "name": "minValue",
          "type": "number"
        },
        {
          "name": "maxValue",
          "type": "number"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "enable",
      "description": "Enables the WebAudio domain and starts sending context lifetime events."
    },
    {
      "name": "disable",
      "description": "Disables the WebAudio domain."
    },
    {
      "name": "getRealtimeData",
      "description": "Fetch the realtime data from the registered contexts.",
      "parameters": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        }
      ],
      "returns": [
        {
          "name": "realtimeData",
          "$ref": "ContextRealtimeData"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "contextCreated",
      "description": "Notifies that a new BaseAudioContext has been created.",
      "parameters": [
        {
          "name": "context",
          "$ref": "BaseAudioContext"
        }
      ]
    },
    {
      "name": "contextWillBeDestroyed",
      "description": "Notifies that an existing BaseAudioContext will be destroyed.",
      "parameters": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        }
      ]
    },
    {
      "name": "contextChanged",
      "description": "Notifies that existing BaseAudioContext has changed some properties (id stays the same)..",
      "parameters": [
        {
          "name": "context",
          "$ref": "BaseAudioContext"
        }
      ]
    },
    {
      "name": "audioListenerCreated",
      "description": "Notifies that the construction of an AudioListener has finished.",
      "parameters": [
        {
          "name": "listener",
          "$ref": "AudioListener"
        }
      ]
    },
    {
      "name": "audioListenerWillBeDestroyed",
      "description": "Notifies that a new AudioListener has been created.",
      "parameters": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "listenerId",
          "$ref": "GraphObjectId"
        }
      ]
    },
    {
      "name": "audioNodeCreated",
      "description": "Notifies that a new AudioNode has been created.",
      "parameters": [
        {
          "name": "node",
          "$ref": "AudioNode"
        }
      ]
    },
    {
      "name": "audioNodeWillBeDestroyed",
      "description": "Notifies that an existing AudioNode has been destroyed.",
      "parameters": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "nodeId",
          "$ref": "GraphObjectId"
        }
      ]
    },
    {
      "name": "audioParamCreated",
      "description": "Notifies that a new AudioParam has been created.",
      "parameters": [
        {
          "name": "param",
          "$ref": "AudioParam"
        }
      ]
    },
    {
      "name": "audioParamWillBeDestroyed",
      "description": "Notifies that an existing AudioParam has been destroyed.",
      "parameters": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "nodeId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "paramId",
          "$ref": "GraphObjectId"
        }
      ]
    },
    {
      "name": "nodesConnected",
      "description": "Notifies that two AudioNodes are connected.",
      "parameters": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "sourceId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "destinationId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "sourceOutputIndex",
          "optional": true,
          "type": "number"
        },
        {
          "name": "destinationInputIndex",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "name": "nodesDisconnected",
      "description": "Notifies that AudioNodes are disconnected. The destination can be null, and it means all the outgoing connections from the source are disconnected.",
      "parameters": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "sourceId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "destinationId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "sourceOutputIndex",
          "optional": true,
          "type": "number"
        },
        {
          "name": "destinationInputIndex",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "name": "nodeParamConnected",
      "description": "Notifies that an AudioNode is connected to an AudioParam.",
      "parameters": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "sourceId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "destinationId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "sourceOutputIndex",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "name": "nodeParamDisconnected",
      "description": "Notifies that an AudioNode is disconnected to an AudioParam.",
      "parameters": [
        {
          "name": "contextId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "sourceId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "destinationId",
          "$ref": "GraphObjectId"
        },
        {
          "name": "sourceOutputIndex",
          "optional": true,
          "type": "number"
        }
      ]
    }
  ]
}