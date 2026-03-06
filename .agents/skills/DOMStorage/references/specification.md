{
  "domainName": "DOMStorage",
  "domainDescription": "Query and modify DOM storage.",
  "types": [
    {
      "id": "SerializedStorageKey",
      "type": "string"
    },
    {
      "id": "StorageId",
      "description": "DOM Storage identifier.",
      "type": "object",
      "properties": [
        {
          "name": "securityOrigin",
          "description": "Security origin for the storage.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "storageKey",
          "description": "Represents a key by which DOM Storage keys its CachedStorageAreas",
          "optional": true,
          "$ref": "SerializedStorageKey"
        },
        {
          "name": "isLocalStorage",
          "description": "Whether the storage is local storage (not session storage).",
          "type": "boolean"
        }
      ]
    },
    {
      "id": "Item",
      "description": "DOM Storage item.",
      "type": "array",
      "items": {
        "type": "string"
      }
    }
  ],
  "commands": [
    {
      "name": "clear",
      "parameters": [
        {
          "name": "storageId",
          "$ref": "StorageId"
        }
      ]
    },
    {
      "name": "disable",
      "description": "Disables storage tracking, prevents storage events from being sent to the client."
    },
    {
      "name": "enable",
      "description": "Enables storage tracking, storage events will now be delivered to the client."
    },
    {
      "name": "getDOMStorageItems",
      "parameters": [
        {
          "name": "storageId",
          "$ref": "StorageId"
        }
      ],
      "returns": [
        {
          "name": "entries",
          "type": "array",
          "items": {
            "$ref": "Item"
          }
        }
      ]
    },
    {
      "name": "removeDOMStorageItem",
      "parameters": [
        {
          "name": "storageId",
          "$ref": "StorageId"
        },
        {
          "name": "key",
          "type": "string"
        }
      ]
    },
    {
      "name": "setDOMStorageItem",
      "parameters": [
        {
          "name": "storageId",
          "$ref": "StorageId"
        },
        {
          "name": "key",
          "type": "string"
        },
        {
          "name": "value",
          "type": "string"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "domStorageItemAdded",
      "parameters": [
        {
          "name": "storageId",
          "$ref": "StorageId"
        },
        {
          "name": "key",
          "type": "string"
        },
        {
          "name": "newValue",
          "type": "string"
        }
      ]
    },
    {
      "name": "domStorageItemRemoved",
      "parameters": [
        {
          "name": "storageId",
          "$ref": "StorageId"
        },
        {
          "name": "key",
          "type": "string"
        }
      ]
    },
    {
      "name": "domStorageItemUpdated",
      "parameters": [
        {
          "name": "storageId",
          "$ref": "StorageId"
        },
        {
          "name": "key",
          "type": "string"
        },
        {
          "name": "oldValue",
          "type": "string"
        },
        {
          "name": "newValue",
          "type": "string"
        }
      ]
    },
    {
      "name": "domStorageItemsCleared",
      "parameters": [
        {
          "name": "storageId",
          "$ref": "StorageId"
        }
      ]
    }
  ]
}