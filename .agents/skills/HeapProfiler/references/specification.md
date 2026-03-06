{
  "domainName": "HeapProfiler",
  "types": [
    {
      "id": "HeapSnapshotObjectId",
      "description": "Heap snapshot object id.",
      "type": "string"
    },
    {
      "id": "SamplingHeapProfileNode",
      "description": "Sampling Heap Profile node. Holds callsite information, allocation statistics and child nodes.",
      "type": "object",
      "properties": [
        {
          "name": "callFrame",
          "description": "Function location.",
          "$ref": "Runtime.CallFrame"
        },
        {
          "name": "selfSize",
          "description": "Allocations size in bytes for the node excluding children.",
          "type": "number"
        },
        {
          "name": "id",
          "description": "Node id. Ids are unique across all profiles collected between startSampling and stopSampling.",
          "type": "integer"
        },
        {
          "name": "children",
          "description": "Child nodes.",
          "type": "array",
          "items": {
            "$ref": "SamplingHeapProfileNode"
          }
        }
      ]
    },
    {
      "id": "SamplingHeapProfileSample",
      "description": "A single sample from a sampling profile.",
      "type": "object",
      "properties": [
        {
          "name": "size",
          "description": "Allocation size in bytes attributed to the sample.",
          "type": "number"
        },
        {
          "name": "nodeId",
          "description": "Id of the corresponding profile tree node.",
          "type": "integer"
        },
        {
          "name": "ordinal",
          "description": "Time-ordered sample ordinal number. It is unique across all profiles retrieved\nbetween startSampling and stopSampling.",
          "type": "number"
        }
      ]
    },
    {
      "id": "SamplingHeapProfile",
      "description": "Sampling profile.",
      "type": "object",
      "properties": [
        {
          "name": "head",
          "$ref": "SamplingHeapProfileNode"
        },
        {
          "name": "samples",
          "type": "array",
          "items": {
            "$ref": "SamplingHeapProfileSample"
          }
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "addInspectedHeapObject",
      "description": "Enables console to refer to the node with given id via $x (see Command Line API for more details\n$x functions).",
      "parameters": [
        {
          "name": "heapObjectId",
          "description": "Heap snapshot object id to be accessible by means of $x command line API.",
          "$ref": "HeapSnapshotObjectId"
        }
      ]
    },
    {
      "name": "collectGarbage"
    },
    {
      "name": "disable"
    },
    {
      "name": "enable"
    },
    {
      "name": "getHeapObjectId",
      "parameters": [
        {
          "name": "objectId",
          "description": "Identifier of the object to get heap object id for.",
          "$ref": "Runtime.RemoteObjectId"
        }
      ],
      "returns": [
        {
          "name": "heapSnapshotObjectId",
          "description": "Id of the heap snapshot object corresponding to the passed remote object id.",
          "$ref": "HeapSnapshotObjectId"
        }
      ]
    },
    {
      "name": "getObjectByHeapObjectId",
      "parameters": [
        {
          "name": "objectId",
          "$ref": "HeapSnapshotObjectId"
        },
        {
          "name": "objectGroup",
          "description": "Symbolic group name that can be used to release multiple objects.",
          "optional": true,
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "result",
          "description": "Evaluation result.",
          "$ref": "Runtime.RemoteObject"
        }
      ]
    },
    {
      "name": "getSamplingProfile",
      "returns": [
        {
          "name": "profile",
          "description": "Return the sampling profile being collected.",
          "$ref": "SamplingHeapProfile"
        }
      ]
    },
    {
      "name": "startSampling",
      "parameters": [
        {
          "name": "samplingInterval",
          "description": "Average sample interval in bytes. Poisson distribution is used for the intervals. The\ndefault value is 32768 bytes.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "stackDepth",
          "description": "Maximum stack depth. The default value is 128.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "includeObjectsCollectedByMajorGC",
          "description": "By default, the sampling heap profiler reports only objects which are\nstill alive when the profile is returned via getSamplingProfile or\nstopSampling, which is useful for determining what functions contribute\nthe most to steady-state memory usage. This flag instructs the sampling\nheap profiler to also include information about objects discarded by\nmajor GC, which will show which functions cause large temporary memory\nusage or long GC pauses.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "includeObjectsCollectedByMinorGC",
          "description": "By default, the sampling heap profiler reports only objects which are\nstill alive when the profile is returned via getSamplingProfile or\nstopSampling, which is useful for determining what functions contribute\nthe most to steady-state memory usage. This flag instructs the sampling\nheap profiler to also include information about objects discarded by\nminor GC, which is useful when tuning a latency-sensitive application\nfor minimal GC activity.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "startTrackingHeapObjects",
      "parameters": [
        {
          "name": "trackAllocations",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "stopSampling",
      "returns": [
        {
          "name": "profile",
          "description": "Recorded sampling heap profile.",
          "$ref": "SamplingHeapProfile"
        }
      ]
    },
    {
      "name": "stopTrackingHeapObjects",
      "parameters": [
        {
          "name": "reportProgress",
          "description": "If true 'reportHeapSnapshotProgress' events will be generated while snapshot is being taken\nwhen the tracking is stopped.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "treatGlobalObjectsAsRoots",
          "description": "Deprecated in favor of `exposeInternals`.",
          "deprecated": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "captureNumericValue",
          "description": "If true, numerical values are included in the snapshot",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "exposeInternals",
          "description": "If true, exposes internals of the snapshot.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "takeHeapSnapshot",
      "parameters": [
        {
          "name": "reportProgress",
          "description": "If true 'reportHeapSnapshotProgress' events will be generated while snapshot is being taken.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "treatGlobalObjectsAsRoots",
          "description": "If true, a raw snapshot without artificial roots will be generated.\nDeprecated in favor of `exposeInternals`.",
          "deprecated": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "captureNumericValue",
          "description": "If true, numerical values are included in the snapshot",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "exposeInternals",
          "description": "If true, exposes internals of the snapshot.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "addHeapSnapshotChunk",
      "parameters": [
        {
          "name": "chunk",
          "type": "string"
        }
      ]
    },
    {
      "name": "heapStatsUpdate",
      "description": "If heap objects tracking has been started then backend may send update for one or more fragments",
      "parameters": [
        {
          "name": "statsUpdate",
          "description": "An array of triplets. Each triplet describes a fragment. The first integer is the fragment\nindex, the second integer is a total count of objects for the fragment, the third integer is\na total size of the objects for the fragment.",
          "type": "array",
          "items": {
            "type": "integer"
          }
        }
      ]
    },
    {
      "name": "lastSeenObjectId",
      "description": "If heap objects tracking has been started then backend regularly sends a current value for last\nseen object id and corresponding timestamp. If the were changes in the heap since last event\nthen one or more heapStatsUpdate events will be sent before a new lastSeenObjectId event.",
      "parameters": [
        {
          "name": "lastSeenObjectId",
          "type": "integer"
        },
        {
          "name": "timestamp",
          "type": "number"
        }
      ]
    },
    {
      "name": "reportHeapSnapshotProgress",
      "parameters": [
        {
          "name": "done",
          "type": "integer"
        },
        {
          "name": "total",
          "type": "integer"
        },
        {
          "name": "finished",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "resetProfiles"
    }
  ]
}