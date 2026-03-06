{
  "domainName": "Debugger",
  "domainDescription": "Debugger domain exposes JavaScript debugging capabilities. It allows setting and removing\nbreakpoints, stepping through execution, exploring stack traces, etc.",
  "types": [
    {
      "id": "BreakpointId",
      "description": "Breakpoint identifier.",
      "type": "string"
    },
    {
      "id": "CallFrameId",
      "description": "Call frame identifier.",
      "type": "string"
    },
    {
      "id": "Location",
      "description": "Location in the source code.",
      "type": "object",
      "properties": [
        {
          "name": "scriptId",
          "description": "Script identifier as reported in the `Debugger.scriptParsed`.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "lineNumber",
          "description": "Line number in the script (0-based).",
          "type": "integer"
        },
        {
          "name": "columnNumber",
          "description": "Column number in the script (0-based).",
          "optional": true,
          "type": "integer"
        }
      ]
    },
    {
      "id": "ScriptPosition",
      "description": "Location in the source code.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "lineNumber",
          "type": "integer"
        },
        {
          "name": "columnNumber",
          "type": "integer"
        }
      ]
    },
    {
      "id": "LocationRange",
      "description": "Location range within one script.",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "scriptId",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "start",
          "$ref": "ScriptPosition"
        },
        {
          "name": "end",
          "$ref": "ScriptPosition"
        }
      ]
    },
    {
      "id": "CallFrame",
      "description": "JavaScript call frame. Array of call frames form the call stack.",
      "type": "object",
      "properties": [
        {
          "name": "callFrameId",
          "description": "Call frame identifier. This identifier is only valid while the virtual machine is paused.",
          "$ref": "CallFrameId"
        },
        {
          "name": "functionName",
          "description": "Name of the JavaScript function called on this call frame.",
          "type": "string"
        },
        {
          "name": "functionLocation",
          "description": "Location in the source code.",
          "optional": true,
          "$ref": "Location"
        },
        {
          "name": "location",
          "description": "Location in the source code.",
          "$ref": "Location"
        },
        {
          "name": "url",
          "description": "JavaScript script name or url.\nDeprecated in favor of using the `location.scriptId` to resolve the URL via a previously\nsent `Debugger.scriptParsed` event.",
          "deprecated": true,
          "type": "string"
        },
        {
          "name": "scopeChain",
          "description": "Scope chain for this call frame.",
          "type": "array",
          "items": {
            "$ref": "Scope"
          }
        },
        {
          "name": "this",
          "description": "`this` object for this call frame.",
          "$ref": "Runtime.RemoteObject"
        },
        {
          "name": "returnValue",
          "description": "The value being returned, if the function is at return point.",
          "optional": true,
          "$ref": "Runtime.RemoteObject"
        },
        {
          "name": "canBeRestarted",
          "description": "Valid only while the VM is paused and indicates whether this frame\ncan be restarted or not. Note that a `true` value here does not\nguarantee that Debugger#restartFrame with this CallFrameId will be\nsuccessful, but it is very likely.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "Scope",
      "description": "Scope description.",
      "type": "object",
      "properties": [
        {
          "name": "type",
          "description": "Scope type.",
          "type": "string",
          "enum": [
            "global",
            "local",
            "with",
            "closure",
            "catch",
            "block",
            "script",
            "eval",
            "module",
            "wasm-expression-stack"
          ]
        },
        {
          "name": "object",
          "description": "Object representing the scope. For `global` and `with` scopes it represents the actual\nobject; for the rest of the scopes, it is artificial transient object enumerating scope\nvariables as its properties.",
          "$ref": "Runtime.RemoteObject"
        },
        {
          "name": "name",
          "optional": true,
          "type": "string"
        },
        {
          "name": "startLocation",
          "description": "Location in the source code where scope starts",
          "optional": true,
          "$ref": "Location"
        },
        {
          "name": "endLocation",
          "description": "Location in the source code where scope ends",
          "optional": true,
          "$ref": "Location"
        }
      ]
    },
    {
      "id": "SearchMatch",
      "description": "Search match for resource.",
      "type": "object",
      "properties": [
        {
          "name": "lineNumber",
          "description": "Line number in resource content.",
          "type": "number"
        },
        {
          "name": "lineContent",
          "description": "Line with match content.",
          "type": "string"
        }
      ]
    },
    {
      "id": "BreakLocation",
      "type": "object",
      "properties": [
        {
          "name": "scriptId",
          "description": "Script identifier as reported in the `Debugger.scriptParsed`.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "lineNumber",
          "description": "Line number in the script (0-based).",
          "type": "integer"
        },
        {
          "name": "columnNumber",
          "description": "Column number in the script (0-based).",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "type",
          "optional": true,
          "type": "string",
          "enum": [
            "debuggerStatement",
            "call",
            "return"
          ]
        }
      ]
    },
    {
      "id": "WasmDisassemblyChunk",
      "experimental": true,
      "type": "object",
      "properties": [
        {
          "name": "lines",
          "description": "The next chunk of disassembled lines.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "bytecodeOffsets",
          "description": "The bytecode offsets describing the start of each line.",
          "type": "array",
          "items": {
            "type": "integer"
          }
        }
      ]
    },
    {
      "id": "ScriptLanguage",
      "description": "Enum of possible script languages.",
      "type": "string",
      "enum": [
        "JavaScript",
        "WebAssembly"
      ]
    },
    {
      "id": "DebugSymbols",
      "description": "Debug symbols available for a wasm script.",
      "type": "object",
      "properties": [
        {
          "name": "type",
          "description": "Type of the debug symbols.",
          "type": "string",
          "enum": [
            "SourceMap",
            "EmbeddedDWARF",
            "ExternalDWARF"
          ]
        },
        {
          "name": "externalURL",
          "description": "URL of the external symbol source.",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "id": "ResolvedBreakpoint",
      "type": "object",
      "properties": [
        {
          "name": "breakpointId",
          "description": "Breakpoint unique identifier.",
          "$ref": "BreakpointId"
        },
        {
          "name": "location",
          "description": "Actual breakpoint location.",
          "$ref": "Location"
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "continueToLocation",
      "description": "Continues execution until specific location is reached.",
      "parameters": [
        {
          "name": "location",
          "description": "Location to continue to.",
          "$ref": "Location"
        },
        {
          "name": "targetCallFrames",
          "optional": true,
          "type": "string",
          "enum": [
            "any",
            "current"
          ]
        }
      ]
    },
    {
      "name": "disable",
      "description": "Disables debugger for given page."
    },
    {
      "name": "enable",
      "description": "Enables debugger for the given page. Clients should not assume that the debugging has been\nenabled until the result for this command is received.",
      "parameters": [
        {
          "name": "maxScriptsCacheSize",
          "description": "The maximum size in bytes of collected scripts (not referenced by other heap objects)\nthe debugger can hold. Puts no limit if parameter is omitted.",
          "experimental": true,
          "optional": true,
          "type": "number"
        }
      ],
      "returns": [
        {
          "name": "debuggerId",
          "description": "Unique identifier of the debugger.",
          "experimental": true,
          "$ref": "Runtime.UniqueDebuggerId"
        }
      ]
    },
    {
      "name": "evaluateOnCallFrame",
      "description": "Evaluates expression on a given call frame.",
      "parameters": [
        {
          "name": "callFrameId",
          "description": "Call frame identifier to evaluate on.",
          "$ref": "CallFrameId"
        },
        {
          "name": "expression",
          "description": "Expression to evaluate.",
          "type": "string"
        },
        {
          "name": "objectGroup",
          "description": "String object group name to put result into (allows rapid releasing resulting object handles\nusing `releaseObjectGroup`).",
          "optional": true,
          "type": "string"
        },
        {
          "name": "includeCommandLineAPI",
          "description": "Specifies whether command line API should be available to the evaluated expression, defaults\nto false.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "silent",
          "description": "In silent mode exceptions thrown during evaluation are not reported and do not pause\nexecution. Overrides `setPauseOnException` state.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "returnByValue",
          "description": "Whether the result is expected to be a JSON object that should be sent by value.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "generatePreview",
          "description": "Whether preview should be generated for the result.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "throwOnSideEffect",
          "description": "Whether to throw an exception if side effect cannot be ruled out during evaluation.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "timeout",
          "description": "Terminate execution after timing out (number of milliseconds).",
          "experimental": true,
          "optional": true,
          "$ref": "Runtime.TimeDelta"
        }
      ],
      "returns": [
        {
          "name": "result",
          "description": "Object wrapper for the evaluation result.",
          "$ref": "Runtime.RemoteObject"
        },
        {
          "name": "exceptionDetails",
          "description": "Exception details.",
          "optional": true,
          "$ref": "Runtime.ExceptionDetails"
        }
      ]
    },
    {
      "name": "getPossibleBreakpoints",
      "description": "Returns possible locations for breakpoint. scriptId in start and end range locations should be\nthe same.",
      "parameters": [
        {
          "name": "start",
          "description": "Start of range to search possible breakpoint locations in.",
          "$ref": "Location"
        },
        {
          "name": "end",
          "description": "End of range to search possible breakpoint locations in (excluding). When not specified, end\nof scripts is used as end of range.",
          "optional": true,
          "$ref": "Location"
        },
        {
          "name": "restrictToFunction",
          "description": "Only consider locations which are in the same (non-nested) function as start.",
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "locations",
          "description": "List of the possible breakpoint locations.",
          "type": "array",
          "items": {
            "$ref": "BreakLocation"
          }
        }
      ]
    },
    {
      "name": "getScriptSource",
      "description": "Returns source for the script with given id.",
      "parameters": [
        {
          "name": "scriptId",
          "description": "Id of the script to get source for.",
          "$ref": "Runtime.ScriptId"
        }
      ],
      "returns": [
        {
          "name": "scriptSource",
          "description": "Script source (empty in case of Wasm bytecode).",
          "type": "string"
        },
        {
          "name": "bytecode",
          "description": "Wasm bytecode. (Encoded as a base64 string when passed over JSON)",
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "disassembleWasmModule",
      "experimental": true,
      "parameters": [
        {
          "name": "scriptId",
          "description": "Id of the script to disassemble",
          "$ref": "Runtime.ScriptId"
        }
      ],
      "returns": [
        {
          "name": "streamId",
          "description": "For large modules, return a stream from which additional chunks of\ndisassembly can be read successively.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "totalNumberOfLines",
          "description": "The total number of lines in the disassembly text.",
          "type": "integer"
        },
        {
          "name": "functionBodyOffsets",
          "description": "The offsets of all function bodies, in the format [start1, end1,\nstart2, end2, ...] where all ends are exclusive.",
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "chunk",
          "description": "The first chunk of disassembly.",
          "$ref": "WasmDisassemblyChunk"
        }
      ]
    },
    {
      "name": "nextWasmDisassemblyChunk",
      "description": "Disassemble the next chunk of lines for the module corresponding to the\nstream. If disassembly is complete, this API will invalidate the streamId\nand return an empty chunk. Any subsequent calls for the now invalid stream\nwill return errors.",
      "experimental": true,
      "parameters": [
        {
          "name": "streamId",
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "chunk",
          "description": "The next chunk of disassembly.",
          "$ref": "WasmDisassemblyChunk"
        }
      ]
    },
    {
      "name": "getWasmBytecode",
      "description": "This command is deprecated. Use getScriptSource instead.",
      "deprecated": true,
      "parameters": [
        {
          "name": "scriptId",
          "description": "Id of the Wasm script to get source for.",
          "$ref": "Runtime.ScriptId"
        }
      ],
      "returns": [
        {
          "name": "bytecode",
          "description": "Script source. (Encoded as a base64 string when passed over JSON)",
          "type": "string"
        }
      ]
    },
    {
      "name": "getStackTrace",
      "description": "Returns stack trace with given `stackTraceId`.",
      "experimental": true,
      "parameters": [
        {
          "name": "stackTraceId",
          "$ref": "Runtime.StackTraceId"
        }
      ],
      "returns": [
        {
          "name": "stackTrace",
          "$ref": "Runtime.StackTrace"
        }
      ]
    },
    {
      "name": "pause",
      "description": "Stops on the next JavaScript statement."
    },
    {
      "name": "pauseOnAsyncCall",
      "experimental": true,
      "deprecated": true,
      "parameters": [
        {
          "name": "parentStackTraceId",
          "description": "Debugger will pause when async call with given stack trace is started.",
          "$ref": "Runtime.StackTraceId"
        }
      ]
    },
    {
      "name": "removeBreakpoint",
      "description": "Removes JavaScript breakpoint.",
      "parameters": [
        {
          "name": "breakpointId",
          "$ref": "BreakpointId"
        }
      ]
    },
    {
      "name": "restartFrame",
      "description": "Restarts particular call frame from the beginning. The old, deprecated\nbehavior of `restartFrame` is to stay paused and allow further CDP commands\nafter a restart was scheduled. This can cause problems with restarting, so\nwe now continue execution immediatly after it has been scheduled until we\nreach the beginning of the restarted frame.\n\nTo stay back-wards compatible, `restartFrame` now expects a `mode`\nparameter to be present. If the `mode` parameter is missing, `restartFrame`\nerrors out.\n\nThe various return values are deprecated and `callFrames` is always empty.\nUse the call frames from the `Debugger#paused` events instead, that fires\nonce V8 pauses at the beginning of the restarted function.",
      "parameters": [
        {
          "name": "callFrameId",
          "description": "Call frame identifier to evaluate on.",
          "$ref": "CallFrameId"
        },
        {
          "name": "mode",
          "description": "The `mode` parameter must be present and set to 'StepInto', otherwise\n`restartFrame` will error out.",
          "experimental": true,
          "optional": true,
          "type": "string",
          "enum": [
            "StepInto"
          ]
        }
      ],
      "returns": [
        {
          "name": "callFrames",
          "description": "New stack trace.",
          "deprecated": true,
          "type": "array",
          "items": {
            "$ref": "CallFrame"
          }
        },
        {
          "name": "asyncStackTrace",
          "description": "Async stack trace, if any.",
          "deprecated": true,
          "optional": true,
          "$ref": "Runtime.StackTrace"
        },
        {
          "name": "asyncStackTraceId",
          "description": "Async stack trace, if any.",
          "deprecated": true,
          "optional": true,
          "$ref": "Runtime.StackTraceId"
        }
      ]
    },
    {
      "name": "resume",
      "description": "Resumes JavaScript execution.",
      "parameters": [
        {
          "name": "terminateOnResume",
          "description": "Set to true to terminate execution upon resuming execution. In contrast\nto Runtime.terminateExecution, this will allows to execute further\nJavaScript (i.e. via evaluation) until execution of the paused code\nis actually resumed, at which point termination is triggered.\nIf execution is currently not paused, this parameter has no effect.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "searchInContent",
      "description": "Searches for given string in script content.",
      "parameters": [
        {
          "name": "scriptId",
          "description": "Id of the script to search in.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "query",
          "description": "String to search for.",
          "type": "string"
        },
        {
          "name": "caseSensitive",
          "description": "If true, search is case sensitive.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isRegex",
          "description": "If true, treats string parameter as regex.",
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "result",
          "description": "List of search matches.",
          "type": "array",
          "items": {
            "$ref": "SearchMatch"
          }
        }
      ]
    },
    {
      "name": "setAsyncCallStackDepth",
      "description": "Enables or disables async call stacks tracking.",
      "parameters": [
        {
          "name": "maxDepth",
          "description": "Maximum depth of async call stacks. Setting to `0` will effectively disable collecting async\ncall stacks (default).",
          "type": "integer"
        }
      ]
    },
    {
      "name": "setBlackboxExecutionContexts",
      "description": "Replace previous blackbox execution contexts with passed ones. Forces backend to skip\nstepping/pausing in scripts in these execution contexts. VM will try to leave blackboxed script by\nperforming 'step in' several times, finally resorting to 'step out' if unsuccessful.",
      "experimental": true,
      "parameters": [
        {
          "name": "uniqueIds",
          "description": "Array of execution context unique ids for the debugger to ignore.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    },
    {
      "name": "setBlackboxPatterns",
      "description": "Replace previous blackbox patterns with passed ones. Forces backend to skip stepping/pausing in\nscripts with url matching one of the patterns. VM will try to leave blackboxed script by\nperforming 'step in' several times, finally resorting to 'step out' if unsuccessful.",
      "experimental": true,
      "parameters": [
        {
          "name": "patterns",
          "description": "Array of regexps that will be used to check script url for blackbox state.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "skipAnonymous",
          "description": "If true, also ignore scripts with no source url.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setBlackboxedRanges",
      "description": "Makes backend skip steps in the script in blackboxed ranges. VM will try leave blacklisted\nscripts by performing 'step in' several times, finally resorting to 'step out' if unsuccessful.\nPositions array contains positions where blackbox state is changed. First interval isn't\nblackboxed. Array should be sorted.",
      "experimental": true,
      "parameters": [
        {
          "name": "scriptId",
          "description": "Id of the script.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "positions",
          "type": "array",
          "items": {
            "$ref": "ScriptPosition"
          }
        }
      ]
    },
    {
      "name": "setBreakpoint",
      "description": "Sets JavaScript breakpoint at a given location.",
      "parameters": [
        {
          "name": "location",
          "description": "Location to set breakpoint in.",
          "$ref": "Location"
        },
        {
          "name": "condition",
          "description": "Expression to use as a breakpoint condition. When specified, debugger will only stop on the\nbreakpoint if this expression evaluates to true.",
          "optional": true,
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "breakpointId",
          "description": "Id of the created breakpoint for further reference.",
          "$ref": "BreakpointId"
        },
        {
          "name": "actualLocation",
          "description": "Location this breakpoint resolved into.",
          "$ref": "Location"
        }
      ]
    },
    {
      "name": "setInstrumentationBreakpoint",
      "description": "Sets instrumentation breakpoint.",
      "parameters": [
        {
          "name": "instrumentation",
          "description": "Instrumentation name.",
          "type": "string",
          "enum": [
            "beforeScriptExecution",
            "beforeScriptWithSourceMapExecution"
          ]
        }
      ],
      "returns": [
        {
          "name": "breakpointId",
          "description": "Id of the created breakpoint for further reference.",
          "$ref": "BreakpointId"
        }
      ]
    },
    {
      "name": "setBreakpointByUrl",
      "description": "Sets JavaScript breakpoint at given location specified either by URL or URL regex. Once this\ncommand is issued, all existing parsed scripts will have breakpoints resolved and returned in\n`locations` property. Further matching script parsing will result in subsequent\n`breakpointResolved` events issued. This logical breakpoint will survive page reloads.",
      "parameters": [
        {
          "name": "lineNumber",
          "description": "Line number to set breakpoint at.",
          "type": "integer"
        },
        {
          "name": "url",
          "description": "URL of the resources to set breakpoint on.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "urlRegex",
          "description": "Regex pattern for the URLs of the resources to set breakpoints on. Either `url` or\n`urlRegex` must be specified.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "scriptHash",
          "description": "Script hash of the resources to set breakpoint on.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "columnNumber",
          "description": "Offset in the line to set breakpoint at.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "condition",
          "description": "Expression to use as a breakpoint condition. When specified, debugger will only stop on the\nbreakpoint if this expression evaluates to true.",
          "optional": true,
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "breakpointId",
          "description": "Id of the created breakpoint for further reference.",
          "$ref": "BreakpointId"
        },
        {
          "name": "locations",
          "description": "List of the locations this breakpoint resolved into upon addition.",
          "type": "array",
          "items": {
            "$ref": "Location"
          }
        }
      ]
    },
    {
      "name": "setBreakpointOnFunctionCall",
      "description": "Sets JavaScript breakpoint before each call to the given function.\nIf another function was created from the same source as a given one,\ncalling it will also trigger the breakpoint.",
      "experimental": true,
      "parameters": [
        {
          "name": "objectId",
          "description": "Function object id.",
          "$ref": "Runtime.RemoteObjectId"
        },
        {
          "name": "condition",
          "description": "Expression to use as a breakpoint condition. When specified, debugger will\nstop on the breakpoint if this expression evaluates to true.",
          "optional": true,
          "type": "string"
        }
      ],
      "returns": [
        {
          "name": "breakpointId",
          "description": "Id of the created breakpoint for further reference.",
          "$ref": "BreakpointId"
        }
      ]
    },
    {
      "name": "setBreakpointsActive",
      "description": "Activates / deactivates all breakpoints on the page.",
      "parameters": [
        {
          "name": "active",
          "description": "New value for breakpoints active state.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setPauseOnExceptions",
      "description": "Defines pause on exceptions state. Can be set to stop on all exceptions, uncaught exceptions,\nor caught exceptions, no exceptions. Initial pause on exceptions state is `none`.",
      "parameters": [
        {
          "name": "state",
          "description": "Pause on exceptions mode.",
          "type": "string",
          "enum": [
            "none",
            "caught",
            "uncaught",
            "all"
          ]
        }
      ]
    },
    {
      "name": "setReturnValue",
      "description": "Changes return value in top frame. Available only at return break position.",
      "experimental": true,
      "parameters": [
        {
          "name": "newValue",
          "description": "New return value.",
          "$ref": "Runtime.CallArgument"
        }
      ]
    },
    {
      "name": "setScriptSource",
      "description": "Edits JavaScript source live.\n\nIn general, functions that are currently on the stack can not be edited with\na single exception: If the edited function is the top-most stack frame and\nthat is the only activation of that function on the stack. In this case\nthe live edit will be successful and a `Debugger.restartFrame` for the\ntop-most function is automatically triggered.",
      "parameters": [
        {
          "name": "scriptId",
          "description": "Id of the script to edit.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "scriptSource",
          "description": "New content of the script.",
          "type": "string"
        },
        {
          "name": "dryRun",
          "description": "If true the change will not actually be applied. Dry run may be used to get result\ndescription without actually modifying the code.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "allowTopFrameEditing",
          "description": "If true, then `scriptSource` is allowed to change the function on top of the stack\nas long as the top-most stack frame is the only activation of that function.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "callFrames",
          "description": "New stack trace in case editing has happened while VM was stopped.",
          "deprecated": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "CallFrame"
          }
        },
        {
          "name": "stackChanged",
          "description": "Whether current call stack  was modified after applying the changes.",
          "deprecated": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "asyncStackTrace",
          "description": "Async stack trace, if any.",
          "deprecated": true,
          "optional": true,
          "$ref": "Runtime.StackTrace"
        },
        {
          "name": "asyncStackTraceId",
          "description": "Async stack trace, if any.",
          "deprecated": true,
          "optional": true,
          "$ref": "Runtime.StackTraceId"
        },
        {
          "name": "status",
          "description": "Whether the operation was successful or not. Only `Ok` denotes a\nsuccessful live edit while the other enum variants denote why\nthe live edit failed.",
          "experimental": true,
          "type": "string",
          "enum": [
            "Ok",
            "CompileError",
            "BlockedByActiveGenerator",
            "BlockedByActiveFunction",
            "BlockedByTopLevelEsModuleChange"
          ]
        },
        {
          "name": "exceptionDetails",
          "description": "Exception details if any. Only present when `status` is `CompileError`.",
          "optional": true,
          "$ref": "Runtime.ExceptionDetails"
        }
      ]
    },
    {
      "name": "setSkipAllPauses",
      "description": "Makes page not interrupt on any pauses (breakpoint, exception, dom exception etc).",
      "parameters": [
        {
          "name": "skip",
          "description": "New value for skip pauses state.",
          "type": "boolean"
        }
      ]
    },
    {
      "name": "setVariableValue",
      "description": "Changes value of variable in a callframe. Object-based scopes are not supported and must be\nmutated manually.",
      "parameters": [
        {
          "name": "scopeNumber",
          "description": "0-based number of scope as was listed in scope chain. Only 'local', 'closure' and 'catch'\nscope types are allowed. Other scopes could be manipulated manually.",
          "type": "integer"
        },
        {
          "name": "variableName",
          "description": "Variable name.",
          "type": "string"
        },
        {
          "name": "newValue",
          "description": "New variable value.",
          "$ref": "Runtime.CallArgument"
        },
        {
          "name": "callFrameId",
          "description": "Id of callframe that holds variable.",
          "$ref": "CallFrameId"
        }
      ]
    },
    {
      "name": "stepInto",
      "description": "Steps into the function call.",
      "parameters": [
        {
          "name": "breakOnAsyncCall",
          "description": "Debugger will pause on the execution of the first async task which was scheduled\nbefore next pause.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "skipList",
          "description": "The skipList specifies location ranges that should be skipped on step into.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "LocationRange"
          }
        }
      ]
    },
    {
      "name": "stepOut",
      "description": "Steps out of the function call."
    },
    {
      "name": "stepOver",
      "description": "Steps over the statement.",
      "parameters": [
        {
          "name": "skipList",
          "description": "The skipList specifies location ranges that should be skipped on step over.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "LocationRange"
          }
        }
      ]
    }
  ],
  "events": [
    {
      "name": "breakpointResolved",
      "description": "Fired when breakpoint is resolved to an actual script and location.\nDeprecated in favor of `resolvedBreakpoints` in the `scriptParsed` event.",
      "deprecated": true,
      "parameters": [
        {
          "name": "breakpointId",
          "description": "Breakpoint unique identifier.",
          "$ref": "BreakpointId"
        },
        {
          "name": "location",
          "description": "Actual breakpoint location.",
          "$ref": "Location"
        }
      ]
    },
    {
      "name": "paused",
      "description": "Fired when the virtual machine stopped on breakpoint or exception or any other stop criteria.",
      "parameters": [
        {
          "name": "callFrames",
          "description": "Call stack the virtual machine stopped on.",
          "type": "array",
          "items": {
            "$ref": "CallFrame"
          }
        },
        {
          "name": "reason",
          "description": "Pause reason.",
          "type": "string",
          "enum": [
            "ambiguous",
            "assert",
            "CSPViolation",
            "debugCommand",
            "DOM",
            "EventListener",
            "exception",
            "instrumentation",
            "OOM",
            "other",
            "promiseRejection",
            "XHR",
            "step"
          ]
        },
        {
          "name": "data",
          "description": "Object containing break-specific auxiliary properties.",
          "optional": true,
          "type": "object"
        },
        {
          "name": "hitBreakpoints",
          "description": "Hit breakpoints IDs",
          "optional": true,
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "asyncStackTrace",
          "description": "Async stack trace, if any.",
          "optional": true,
          "$ref": "Runtime.StackTrace"
        },
        {
          "name": "asyncStackTraceId",
          "description": "Async stack trace, if any.",
          "experimental": true,
          "optional": true,
          "$ref": "Runtime.StackTraceId"
        },
        {
          "name": "asyncCallStackTraceId",
          "description": "Never present, will be removed.",
          "experimental": true,
          "deprecated": true,
          "optional": true,
          "$ref": "Runtime.StackTraceId"
        }
      ]
    },
    {
      "name": "resumed",
      "description": "Fired when the virtual machine resumed execution."
    },
    {
      "name": "scriptFailedToParse",
      "description": "Fired when virtual machine fails to parse the script.",
      "parameters": [
        {
          "name": "scriptId",
          "description": "Identifier of the script parsed.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "url",
          "description": "URL or name of the script parsed (if any).",
          "type": "string"
        },
        {
          "name": "startLine",
          "description": "Line offset of the script within the resource with given URL (for script tags).",
          "type": "integer"
        },
        {
          "name": "startColumn",
          "description": "Column offset of the script within the resource with given URL.",
          "type": "integer"
        },
        {
          "name": "endLine",
          "description": "Last line of the script.",
          "type": "integer"
        },
        {
          "name": "endColumn",
          "description": "Length of the last line of the script.",
          "type": "integer"
        },
        {
          "name": "executionContextId",
          "description": "Specifies script creation context.",
          "$ref": "Runtime.ExecutionContextId"
        },
        {
          "name": "hash",
          "description": "Content hash of the script, SHA-256.",
          "type": "string"
        },
        {
          "name": "buildId",
          "description": "For Wasm modules, the content of the `build_id` custom section. For JavaScript the `debugId` magic comment.",
          "type": "string"
        },
        {
          "name": "executionContextAuxData",
          "description": "Embedder-specific auxiliary data likely matching {isDefault: boolean, type: 'default'|'isolated'|'worker', frameId: string}",
          "optional": true,
          "type": "object"
        },
        {
          "name": "sourceMapURL",
          "description": "URL of source map associated with script (if any).",
          "optional": true,
          "type": "string"
        },
        {
          "name": "hasSourceURL",
          "description": "True, if this script has sourceURL.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isModule",
          "description": "True, if this script is ES6 module.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "length",
          "description": "This script length.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "stackTrace",
          "description": "JavaScript top stack frame of where the script parsed event was triggered if available.",
          "experimental": true,
          "optional": true,
          "$ref": "Runtime.StackTrace"
        },
        {
          "name": "codeOffset",
          "description": "If the scriptLanguage is WebAssembly, the code section offset in the module.",
          "experimental": true,
          "optional": true,
          "type": "integer"
        },
        {
          "name": "scriptLanguage",
          "description": "The language of the script.",
          "experimental": true,
          "optional": true,
          "$ref": "Debugger.ScriptLanguage"
        },
        {
          "name": "embedderName",
          "description": "The name the embedder supplied for this script.",
          "experimental": true,
          "optional": true,
          "type": "string"
        }
      ]
    },
    {
      "name": "scriptParsed",
      "description": "Fired when virtual machine parses script. This event is also fired for all known and uncollected\nscripts upon enabling debugger.",
      "parameters": [
        {
          "name": "scriptId",
          "description": "Identifier of the script parsed.",
          "$ref": "Runtime.ScriptId"
        },
        {
          "name": "url",
          "description": "URL or name of the script parsed (if any).",
          "type": "string"
        },
        {
          "name": "startLine",
          "description": "Line offset of the script within the resource with given URL (for script tags).",
          "type": "integer"
        },
        {
          "name": "startColumn",
          "description": "Column offset of the script within the resource with given URL.",
          "type": "integer"
        },
        {
          "name": "endLine",
          "description": "Last line of the script.",
          "type": "integer"
        },
        {
          "name": "endColumn",
          "description": "Length of the last line of the script.",
          "type": "integer"
        },
        {
          "name": "executionContextId",
          "description": "Specifies script creation context.",
          "$ref": "Runtime.ExecutionContextId"
        },
        {
          "name": "hash",
          "description": "Content hash of the script, SHA-256.",
          "type": "string"
        },
        {
          "name": "buildId",
          "description": "For Wasm modules, the content of the `build_id` custom section. For JavaScript the `debugId` magic comment.",
          "type": "string"
        },
        {
          "name": "executionContextAuxData",
          "description": "Embedder-specific auxiliary data likely matching {isDefault: boolean, type: 'default'|'isolated'|'worker', frameId: string}",
          "optional": true,
          "type": "object"
        },
        {
          "name": "isLiveEdit",
          "description": "True, if this script is generated as a result of the live edit operation.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "sourceMapURL",
          "description": "URL of source map associated with script (if any).",
          "optional": true,
          "type": "string"
        },
        {
          "name": "hasSourceURL",
          "description": "True, if this script has sourceURL.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "isModule",
          "description": "True, if this script is ES6 module.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "length",
          "description": "This script length.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "stackTrace",
          "description": "JavaScript top stack frame of where the script parsed event was triggered if available.",
          "experimental": true,
          "optional": true,
          "$ref": "Runtime.StackTrace"
        },
        {
          "name": "codeOffset",
          "description": "If the scriptLanguage is WebAssembly, the code section offset in the module.",
          "experimental": true,
          "optional": true,
          "type": "integer"
        },
        {
          "name": "scriptLanguage",
          "description": "The language of the script.",
          "experimental": true,
          "optional": true,
          "$ref": "Debugger.ScriptLanguage"
        },
        {
          "name": "debugSymbols",
          "description": "If the scriptLanguage is WebAssembly, the source of debug symbols for the module.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "Debugger.DebugSymbols"
          }
        },
        {
          "name": "embedderName",
          "description": "The name the embedder supplied for this script.",
          "experimental": true,
          "optional": true,
          "type": "string"
        },
        {
          "name": "resolvedBreakpoints",
          "description": "The list of set breakpoints in this script if calls to `setBreakpointByUrl`\nmatches this script's URL or hash. Clients that use this list can ignore the\n`breakpointResolved` event. They are equivalent.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "ResolvedBreakpoint"
          }
        }
      ]
    }
  ]
}