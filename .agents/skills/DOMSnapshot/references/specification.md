{
  "domainName": "DOMSnapshot",
  "domainDescription": "This domain facilitates obtaining document snapshots with DOM, layout, and style information.",
  "types": [
    {
      "id": "DOMNode",
      "description": "A Node in the DOM tree.",
      "type": "object",
      "properties": [
        {
          "name": "nodeType",
          "description": "`Node`'s nodeType.",
          "type": "integer"
        },
        {
          "name": "nodeName",
          "description": "`Node`'s nodeName.",
          "type": "string"
        },
        {
          "name": "nodeValue",
          "description": "`Node`'s nodeValue.",
          "type": "string"
        },
        {
          "name": "textValue",
          "description": "Only set for textarea elements, contains the text value.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "inputValue",
          "description": "Only set for input elements, contains the input's associated text value.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "inputChecked",
          "description": "Only set for radio and checkbox input elements, indicates if the element has been checked",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "optionSelected",
          "description": "Only set for option elements, indicates if the element has been selected",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "backendNodeId",
          "description": "`Node`'s id, corresponds to DOM.Node.backendNodeId.",
          "$ref": "DOM.BackendNodeId"
        },
        {
          "name": "childNodeIndexes",
          "description": "The indexes of the node's child nodes in the `domNodes` array returned by `getSnapshot`, if\nany.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "attributes",
          "description": "Attributes of an `Element` node.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "NameValue"
          }
        },
        {
          "name": "pseudoElementIndexes",
          "description": "Indexes of pseudo elements associated with this node in the `domNodes` array returned by\n`getSnapshot`, if any.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "layoutNodeIndex",
          "description": "The index of the node's related layout tree node in the `layoutTreeNodes` array returned by\n`getSnapshot`, if any.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "documentURL",
          "description": "Document URL that `Document` or `FrameOwner` node points to.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "baseURL",
          "description": "Base URL that `Document` or `FrameOwner` node uses for URL completion.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "contentLanguage",
          "description": "Only set for documents, contains the document's content language.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "documentEncoding",
          "description": "Only set for documents, contains the document's character set encoding.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "publicId",
          "description": "`DocumentType` node's publicId.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "systemId",
          "description": "`DocumentType` node's systemId.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "frameId",
          "description": "Frame ID for frame owner elements and also for the document node.",
          "optional": true,
          "$ref": "Page.FrameId"
        },
        {
          "name": "contentDocumentIndex",
          "description": "The index of a frame owner element's content document in the `domNodes` array returned by\n`getSnapshot`, if any.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "pseudoType",
          "description": "Type of a pseudo element node.",
          "optional": true,
          "$ref": "DOM.PseudoType"
        },
        {
          "name": "shadowRootType",
          "description": "Shadow root type.",
          "optional": true,
          "$ref": "DOM.ShadowRootType"
        },
        {
          "name": "isClickable",
          "description": "Whether this DOM node responds to mouse clicks. This includes nodes that have had click\nevent listeners attached via JavaScript as well as anchor tags that naturally navigate when\nclicked.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "eventListeners",
          "description": "Details of the node's event listeners, if any.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "DOMDebugger.EventListener"
          }
        },
        {
          "name": "currentSourceURL",
          "description": "The selected url for nodes with a srcset attribute.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "originURL",
          "description": "The url of the script (if any) that generates this node.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "scrollOffsetX",
          "description": "Scroll offsets, set when this node is a Document.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "scrollOffsetY",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "id": "InlineTextBox",
      "description": "Details of post layout rendered text positions. The exact layout should not be regarded as\nstable and may change between versions.",
      "type": "object",
      "properties": [
        {
          "name": "boundingBox",
          "description": "The bounding box in document coordinates. Note that scroll offset of the document is ignored.",
          "$ref": "DOM.Rect"
        },
        {
          "name": "startCharacterIndex",
          "description": "The starting index in characters, for this post layout textbox substring. Characters that\nwould be represented as a surrogate pair in UTF-16 have length 2.",
          "type": "integer"
        },
        {
          "name": "numCharacters",
          "description": "The number of characters in this post layout textbox substring. Characters that would be\nrepresented as a surrogate pair in UTF-16 have length 2.",
          "type": "integer"
        }
      ]
    },
    {
      "id": "LayoutTreeNode",
      "description": "Details of an element in the DOM tree with a LayoutObject.",
      "type": "object",
      "properties": [
        {
          "name": "domNodeIndex",
          "description": "The index of the related DOM node in the `domNodes` array returned by `getSnapshot`.",
          "type": "integer"
        },
        {
          "name": "boundingBox",
          "description": "The bounding box in document coordinates. Note that scroll offset of the document is ignored.",
          "$ref": "DOM.Rect"
        },
        {
          "name": "layoutText",
          "description": "Contents of the LayoutText, if any.",
          "optional": true,
          "type": "string"
        },
        {
          "name": "inlineTextNodes",
          "description": "The post-layout inline text nodes, if any.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "InlineTextBox"
          }
        },
        {
          "name": "styleIndex",
          "description": "Index into the `computedStyles` array returned by `getSnapshot`.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "paintOrder",
          "description": "Global paint order index, which is determined by the stacking order of the nodes. Nodes\nthat are painted together will have the same index. Only provided if includePaintOrder in\ngetSnapshot was true.",
          "optional": true,
          "type": "integer"
        },
        {
          "name": "isStackingContext",
          "description": "Set to true to indicate the element begins a new stacking context.",
          "optional": true,
          "type": "boolean"
        }
      ]
    },
    {
      "id": "ComputedStyle",
      "description": "A subset of the full ComputedStyle as defined by the request whitelist.",
      "type": "object",
      "properties": [
        {
          "name": "properties",
          "description": "Name/value pairs of computed style properties.",
          "type": "array",
          "items": {
            "$ref": "NameValue"
          }
        }
      ]
    },
    {
      "id": "NameValue",
      "description": "A name/value pair.",
      "type": "object",
      "properties": [
        {
          "name": "name",
          "description": "Attribute/property name.",
          "type": "string"
        },
        {
          "name": "value",
          "description": "Attribute/property value.",
          "type": "string"
        }
      ]
    },
    {
      "id": "StringIndex",
      "description": "Index of the string in the strings table.",
      "type": "integer"
    },
    {
      "id": "ArrayOfStrings",
      "description": "Index of the string in the strings table.",
      "type": "array",
      "items": {
        "$ref": "StringIndex"
      }
    },
    {
      "id": "RareStringData",
      "description": "Data that is only present on rare nodes.",
      "type": "object",
      "properties": [
        {
          "name": "index",
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "value",
          "type": "array",
          "items": {
            "$ref": "StringIndex"
          }
        }
      ]
    },
    {
      "id": "RareBooleanData",
      "type": "object",
      "properties": [
        {
          "name": "index",
          "type": "array",
          "items": {
            "type": "integer"
          }
        }
      ]
    },
    {
      "id": "RareIntegerData",
      "type": "object",
      "properties": [
        {
          "name": "index",
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "value",
          "type": "array",
          "items": {
            "type": "integer"
          }
        }
      ]
    },
    {
      "id": "Rectangle",
      "type": "array",
      "items": {
        "type": "number"
      }
    },
    {
      "id": "DocumentSnapshot",
      "description": "Document snapshot.",
      "type": "object",
      "properties": [
        {
          "name": "documentURL",
          "description": "Document URL that `Document` or `FrameOwner` node points to.",
          "$ref": "StringIndex"
        },
        {
          "name": "title",
          "description": "Document title.",
          "$ref": "StringIndex"
        },
        {
          "name": "baseURL",
          "description": "Base URL that `Document` or `FrameOwner` node uses for URL completion.",
          "$ref": "StringIndex"
        },
        {
          "name": "contentLanguage",
          "description": "Contains the document's content language.",
          "$ref": "StringIndex"
        },
        {
          "name": "encodingName",
          "description": "Contains the document's character set encoding.",
          "$ref": "StringIndex"
        },
        {
          "name": "publicId",
          "description": "`DocumentType` node's publicId.",
          "$ref": "StringIndex"
        },
        {
          "name": "systemId",
          "description": "`DocumentType` node's systemId.",
          "$ref": "StringIndex"
        },
        {
          "name": "frameId",
          "description": "Frame ID for frame owner elements and also for the document node.",
          "$ref": "StringIndex"
        },
        {
          "name": "nodes",
          "description": "A table with dom nodes.",
          "$ref": "NodeTreeSnapshot"
        },
        {
          "name": "layout",
          "description": "The nodes in the layout tree.",
          "$ref": "LayoutTreeSnapshot"
        },
        {
          "name": "textBoxes",
          "description": "The post-layout inline text nodes.",
          "$ref": "TextBoxSnapshot"
        },
        {
          "name": "scrollOffsetX",
          "description": "Horizontal scroll offset.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "scrollOffsetY",
          "description": "Vertical scroll offset.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "contentWidth",
          "description": "Document content width.",
          "optional": true,
          "type": "number"
        },
        {
          "name": "contentHeight",
          "description": "Document content height.",
          "optional": true,
          "type": "number"
        }
      ]
    },
    {
      "id": "NodeTreeSnapshot",
      "description": "Table containing nodes.",
      "type": "object",
      "properties": [
        {
          "name": "parentIndex",
          "description": "Parent node index.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "nodeType",
          "description": "`Node`'s nodeType.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "shadowRootType",
          "description": "Type of the shadow root the `Node` is in. String values are equal to the `ShadowRootType` enum.",
          "optional": true,
          "$ref": "RareStringData"
        },
        {
          "name": "nodeName",
          "description": "`Node`'s nodeName.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "StringIndex"
          }
        },
        {
          "name": "nodeValue",
          "description": "`Node`'s nodeValue.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "StringIndex"
          }
        },
        {
          "name": "backendNodeId",
          "description": "`Node`'s id, corresponds to DOM.Node.backendNodeId.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "DOM.BackendNodeId"
          }
        },
        {
          "name": "attributes",
          "description": "Attributes of an `Element` node. Flatten name, value pairs.",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "ArrayOfStrings"
          }
        },
        {
          "name": "textValue",
          "description": "Only set for textarea elements, contains the text value.",
          "optional": true,
          "$ref": "RareStringData"
        },
        {
          "name": "inputValue",
          "description": "Only set for input elements, contains the input's associated text value.",
          "optional": true,
          "$ref": "RareStringData"
        },
        {
          "name": "inputChecked",
          "description": "Only set for radio and checkbox input elements, indicates if the element has been checked",
          "optional": true,
          "$ref": "RareBooleanData"
        },
        {
          "name": "optionSelected",
          "description": "Only set for option elements, indicates if the element has been selected",
          "optional": true,
          "$ref": "RareBooleanData"
        },
        {
          "name": "contentDocumentIndex",
          "description": "The index of the document in the list of the snapshot documents.",
          "optional": true,
          "$ref": "RareIntegerData"
        },
        {
          "name": "pseudoType",
          "description": "Type of a pseudo element node.",
          "optional": true,
          "$ref": "RareStringData"
        },
        {
          "name": "pseudoIdentifier",
          "description": "Pseudo element identifier for this node. Only present if there is a\nvalid pseudoType.",
          "optional": true,
          "$ref": "RareStringData"
        },
        {
          "name": "isClickable",
          "description": "Whether this DOM node responds to mouse clicks. This includes nodes that have had click\nevent listeners attached via JavaScript as well as anchor tags that naturally navigate when\nclicked.",
          "optional": true,
          "$ref": "RareBooleanData"
        },
        {
          "name": "currentSourceURL",
          "description": "The selected url for nodes with a srcset attribute.",
          "optional": true,
          "$ref": "RareStringData"
        },
        {
          "name": "originURL",
          "description": "The url of the script (if any) that generates this node.",
          "optional": true,
          "$ref": "RareStringData"
        }
      ]
    },
    {
      "id": "LayoutTreeSnapshot",
      "description": "Table of details of an element in the DOM tree with a LayoutObject.",
      "type": "object",
      "properties": [
        {
          "name": "nodeIndex",
          "description": "Index of the corresponding node in the `NodeTreeSnapshot` array returned by `captureSnapshot`.",
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "styles",
          "description": "Array of indexes specifying computed style strings, filtered according to the `computedStyles` parameter passed to `captureSnapshot`.",
          "type": "array",
          "items": {
            "$ref": "ArrayOfStrings"
          }
        },
        {
          "name": "bounds",
          "description": "The absolute position bounding box.",
          "type": "array",
          "items": {
            "$ref": "Rectangle"
          }
        },
        {
          "name": "text",
          "description": "Contents of the LayoutText, if any.",
          "type": "array",
          "items": {
            "$ref": "StringIndex"
          }
        },
        {
          "name": "stackingContexts",
          "description": "Stacking context information.",
          "$ref": "RareBooleanData"
        },
        {
          "name": "paintOrders",
          "description": "Global paint order index, which is determined by the stacking order of the nodes. Nodes\nthat are painted together will have the same index. Only provided if includePaintOrder in\ncaptureSnapshot was true.",
          "optional": true,
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "offsetRects",
          "description": "The offset rect of nodes. Only available when includeDOMRects is set to true",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "Rectangle"
          }
        },
        {
          "name": "scrollRects",
          "description": "The scroll rect of nodes. Only available when includeDOMRects is set to true",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "Rectangle"
          }
        },
        {
          "name": "clientRects",
          "description": "The client rect of nodes. Only available when includeDOMRects is set to true",
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "Rectangle"
          }
        },
        {
          "name": "blendedBackgroundColors",
          "description": "The list of background colors that are blended with colors of overlapping elements.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "$ref": "StringIndex"
          }
        },
        {
          "name": "textColorOpacities",
          "description": "The list of computed text opacities.",
          "experimental": true,
          "optional": true,
          "type": "array",
          "items": {
            "type": "number"
          }
        }
      ]
    },
    {
      "id": "TextBoxSnapshot",
      "description": "Table of details of the post layout rendered text positions. The exact layout should not be regarded as\nstable and may change between versions.",
      "type": "object",
      "properties": [
        {
          "name": "layoutIndex",
          "description": "Index of the layout tree node that owns this box collection.",
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "bounds",
          "description": "The absolute position bounding box.",
          "type": "array",
          "items": {
            "$ref": "Rectangle"
          }
        },
        {
          "name": "start",
          "description": "The starting index in characters, for this post layout textbox substring. Characters that\nwould be represented as a surrogate pair in UTF-16 have length 2.",
          "type": "array",
          "items": {
            "type": "integer"
          }
        },
        {
          "name": "length",
          "description": "The number of characters in this post layout textbox substring. Characters that would be\nrepresented as a surrogate pair in UTF-16 have length 2.",
          "type": "array",
          "items": {
            "type": "integer"
          }
        }
      ]
    }
  ],
  "commands": [
    {
      "name": "disable",
      "description": "Disables DOM snapshot agent for the given page."
    },
    {
      "name": "enable",
      "description": "Enables DOM snapshot agent for the given page."
    },
    {
      "name": "getSnapshot",
      "description": "Returns a document snapshot, including the full DOM tree of the root node (including iframes,\ntemplate contents, and imported documents) in a flattened array, as well as layout and\nwhite-listed computed style information for the nodes. Shadow DOM in the returned DOM tree is\nflattened.",
      "deprecated": true,
      "parameters": [
        {
          "name": "computedStyleWhitelist",
          "description": "Whitelist of computed styles to return.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "includeEventListeners",
          "description": "Whether or not to retrieve details of DOM listeners (default false).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "includePaintOrder",
          "description": "Whether to determine and include the paint order index of LayoutTreeNodes (default false).",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "includeUserAgentShadowTree",
          "description": "Whether to include UA shadow tree in the snapshot (default false).",
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "domNodes",
          "description": "The nodes in the DOM tree. The DOMNode at index 0 corresponds to the root document.",
          "type": "array",
          "items": {
            "$ref": "DOMNode"
          }
        },
        {
          "name": "layoutTreeNodes",
          "description": "The nodes in the layout tree.",
          "type": "array",
          "items": {
            "$ref": "LayoutTreeNode"
          }
        },
        {
          "name": "computedStyles",
          "description": "Whitelisted ComputedStyle properties for each node in the layout tree.",
          "type": "array",
          "items": {
            "$ref": "ComputedStyle"
          }
        }
      ]
    },
    {
      "name": "captureSnapshot",
      "description": "Returns a document snapshot, including the full DOM tree of the root node (including iframes,\ntemplate contents, and imported documents) in a flattened array, as well as layout and\nwhite-listed computed style information for the nodes. Shadow DOM in the returned DOM tree is\nflattened.",
      "parameters": [
        {
          "name": "computedStyles",
          "description": "Whitelist of computed styles to return.",
          "type": "array",
          "items": {
            "type": "string"
          }
        },
        {
          "name": "includePaintOrder",
          "description": "Whether to include layout object paint orders into the snapshot.",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "includeDOMRects",
          "description": "Whether to include DOM rectangles (offsetRects, clientRects, scrollRects) into the snapshot",
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "includeBlendedBackgroundColors",
          "description": "Whether to include blended background colors in the snapshot (default: false).\nBlended background color is achieved by blending background colors of all elements\nthat overlap with the current element.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        },
        {
          "name": "includeTextColorOpacities",
          "description": "Whether to include text color opacity in the snapshot (default: false).\nAn element might have the opacity property set that affects the text color of the element.\nThe final text color opacity is computed based on the opacity of all overlapping elements.",
          "experimental": true,
          "optional": true,
          "type": "boolean"
        }
      ],
      "returns": [
        {
          "name": "documents",
          "description": "The nodes in the DOM tree. The DOMNode at index 0 corresponds to the root document.",
          "type": "array",
          "items": {
            "$ref": "DocumentSnapshot"
          }
        },
        {
          "name": "strings",
          "description": "Shared string table that all string properties refer to with indexes.",
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      ]
    }
  ]
}