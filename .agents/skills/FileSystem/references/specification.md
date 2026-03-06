{
  "domainName": "FileSystem",
  "types": [
    {
      "id": "File",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "lastModified",
          "description": "Timestamp",
          "$ref": "Network.TimeSinceEpoch"
        },
        {
          "name": "size",
          "description": "Size in bytes",
          "type": "number"
        },
        {
          "name": "type",
          "type": "string"
        }
      ]
    },
    {
      "id": "Directory",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "type": "string"
        },
        {
          "name": "nestedDirectories",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "nestedFiles",
          "description": "Files that are directly nested under this directory.",
          "type": "array",
          "items": {
            "$ref": "File"
          }
        }
      ]
    },
    {
      "id": "BucketFileSystemLocator",
      "type": "object",
      "properties": [
        {
          "name": "storageKey",
          "description": "Storage key",
          "$ref": "Storage.SerializedStorageKey"
        },
        {
          "name": "bucketName",
          "description": "Bucket name. Not passing a `bucketName` will retrieve the default Bucket. (https://developer.mozilla.org/en-US/docs/Web/API/Storage_API#storage_buckets)",
          "optional": true,
          "type": "string"
        },
        {
          "name": "pathComponents",
          "description": "Path to the directory using each path component as an array item.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "getDirectory",
      "parameters": [
        {
          "name": "bucketFileSystemLocator",
          "$ref": "BucketFileSystemLocator"
        }
      ],
      "returns": [
        {
          "name": "directory",
          "description": "Returns the directory object at the path.",
          "$ref": "Directory"
        }
      ]
    }
  ]
}