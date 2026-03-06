{
  "domainName": "SystemInfo",
  "domainDescription": "The SystemInfo domain defines methods and events for querying low-level system information.",
  "types": [
    {
      "id": "GPUDevice",
      "description": "Describes a single graphics processor (GPU).",
      "type": "object",
      "properties": [
        {
          "name": "vendorId",
          "description": "PCI ID of the GPU vendor, if available; 0 otherwise.",
          "type": "number"
        },
        {
          "name": "deviceId",
          "description": "PCI ID of the GPU device, if available; 0 otherwise.",
          "type": "number"
        },
        {
          "name": "subSysId",
          "description": "Sub sys ID of the GPU, only available on Windows.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "revision",
          "description": "Revision of the GPU, only available on Windows.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "vendorString",
          "description": "String description of the GPU vendor, if the PCI ID is not available.",
          "type": "string"
        },
        {
          "name": "deviceString",
          "description": "String description of the GPU device, if the PCI ID is not available.",
          "type": "string"
        },
        {
          "name": "driverVendor",
          "description": "String description of the GPU driver vendor.",
          "type": "string"
        },
        {
          "name": "driverVersion",
          "description": "String description of the GPU driver version.",
          "type": "string"
        }
      ]
    },
    {
      "id": "Size",
      "description": "Describes the width and height dimensions of an entity.",
      "type": "object",
      "properties": [
        {
          "name": "width",
          "description": "Width in pixels.",
          "type": "integer"
        },
        {
          "name": "height",
          "description": "Height in pixels.",
          "type": "integer"
        }
      ]
    },
    {
      "id": "VideoDecodeAcceleratorCapability",
      "description": "Describes a supported video decoding profile with its associated minimum and\nmaximum resolutions.",
      "type": "object",
      "properties": [
        {
          "name": "profile",
          "description": "Video codec profile that is supported, e.g. VP9 Profile 2.",
          "type": "string"
        },
        {
          "name": "maxResolution",
          "description": "Maximum video dimensions in pixels supported for this |profile|.",
          "$ref": "Size"
        },
        {
          "name": "minResolution",
          "description": "Minimum video dimensions in pixels supported for this |profile|.",
          "$ref": "Size"
        }
      ]
    },
    {
      "id": "VideoEncodeAcceleratorCapability",
      "description": "Describes a supported video encoding profile with its associated maximum\nresolution and maximum framerate.",
      "type": "object",
      "properties": [
        {
          "name": "profile",
          "description": "Video codec profile that is supported, e.g H264 Main.",
          "type": "string"
        },
        {
          "name": "maxResolution",
          "description": "Maximum video dimensions in pixels supported for this |profile|.",
          "$ref": "Size"
        },
        {
          "name": "maxFramerateNumerator",
          "description": "Maximum encoding framerate in frames per second supported for this\n|profile|, as fraction's numerator and denominator, e.g. 24/1 fps,\n24000/1001 fps, etc.",
          "type": "integer"
        },
        {
          "name": "maxFramerateDenominator",
          "type": "integer"
        }
      ]
    },
    {
      "id": "SubsamplingFormat",
      "description": "YUV subsampling type of the pixels of a given image.",
      "type": "string",
      "enum": [
        "yuv420",
        "yuv422",
        "yuv444"
      ]
    },
    {
      "id": "ImageType",
      "description": "Image format of a given image.",
      "type": "string",
      "enum": [
        "jpeg",
        "webp",
        "unknown"
      ]
    },
    {
      "id": "GPUInfo",
      "description": "Provides information about the GPU(s) on the system.",
      "type": "object",
      "properties": [
        {
          "name": "devices",
          "description": "The graphics devices on the system. Element 0 is the primary GPU.",
          "type": "array",
          "items": {
            "$ref": "GPUDevice"
          }
        },
        {
          "name": "auxAttributes",
          "description": "An optional dictionary of additional GPU related attributes.",
          "optional": true,
          "type": "object"
        },
        {
          "name": "featureStatus",
          "description": "An optional dictionary of graphics features and their status.",
          "optional": true,
          "type": "object"
        },
        {
          "name": "driverBugWorkarounds",
          "description": "An optional array of GPU driver bug workarounds.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "videoDecoding",
          "description": "Supported accelerated video decoding capabilities.",
          "type": "array",
          "items": {
            "$ref": "VideoDecodeAcceleratorCapability"
          }
        },
        {
          "name": "videoEncoding",
          "description": "Supported accelerated video encoding capabilities.",
          "type": "array",
          "items": {
            "$ref": "VideoEncodeAcceleratorCapability"
          }
        }
      ]
    },
    {
      "id": "ProcessInfo",
      "description": "Represents process info.",
      "type": "object",
      "properties": [
        {
          "name": "type",
          "description": "Specifies process type.",
          "type": "string"
        },
        {
          "name": "id",
          "description": "Specifies process id.",
          "type": "integer"
        },
        {
          "name": "cpuTime",
          "description": "Specifies cumulative CPU usage in seconds across all threads of the\nprocess since the process start.",
          "type": "number"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "getInfo",
      "description": "Returns information about the system.",
      "returns": [
        {
          "name": "gpu",
          "description": "Information about the GPUs on the system.",
          "$ref": "GPUInfo"
        },
        {
          "name": "modelName",
          "description": "A platform-dependent description of the model of the machine. On Mac OS, this is, for\nexample, 'MacBookPro'. Will be the empty string if not supported.",
          "type": "string"
        },
        {
          "name": "modelVersion",
          "description": "A platform-dependent description of the version of the machine. On Mac OS, this is, for\nexample, '10.1'. Will be the empty string if not supported.",
          "type": "string"
        },
        {
          "name": "commandLine",
          "description": "The command line string used to launch the browser. Will be the empty string if not\nsupported.",
          "type": "string"
        }
      ]
    },
    {
      "name": "getFeatureState",
      "description": "Returns information about the feature state.",
      "parameters": [
        {
          "name": "featureState",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "featureEnabled",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "getProcessInfo",
      "description": "Returns information about all running processes.",
      "returns": [
        {
          "name": "processInfo",
          "description": "An array of process info blocks.",
          "type": "array",
          "items": {
            "$ref": "ProcessInfo"
          }
        }
      ]
    }
  ]
}