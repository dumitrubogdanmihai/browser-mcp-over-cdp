{
  "domainName": "DeviceAccess",
  "types": [
    {
      "id": "RequestId",
      "description": "Device request id.",
      "type": "string"
    },
    {
      "id": "DeviceId",
      "description": "A device id.",
      "type": "string"
    },
    {
      "id": "PromptDevice",
      "description": "Device information displayed in a user prompt to select a device.",
      "type": "object",
      "properties": [
        {
          "name": "id",
          "$ref": "DeviceId"
        },
        {
          "name": "name",
          "description": "Display name as it appears in a device request user prompt.",
          "type": "string"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "enable",
      "description": "Enable events in this domain."
    },
    {
      "name": "disable",
      "description": "Disable events in this domain."
    },
    {
      "name": "selectPrompt",
      "description": "Select a device in response to a DeviceAccess.deviceRequestPrompted event.",
      "parameters": [
        {
          "name": "id",
          "$ref": "RequestId"
        },
        {
          "name": "deviceId",
          "$ref": "DeviceId"
        }
      ]
    },
    {
      "name": "cancelPrompt",
      "description": "Cancel a prompt in response to a DeviceAccess.deviceRequestPrompted event.",
      "parameters": [
        {
          "name": "id",
          "$ref": "RequestId"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "deviceRequestPrompted",
      "description": "A device request opened a user prompt to select a device. Respond with the\nselectPrompt or cancelPrompt command.",
      "parameters": [
        {
          "name": "id",
          "$ref": "RequestId"
        },
        {
          "name": "devices",
          "type": "array",
          "items": {
            "$ref": "PromptDevice"
          }
        }
      ]
    }
  ]
}