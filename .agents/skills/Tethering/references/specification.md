{
  "domainName": "Tethering",
  "domainDescription": "The Tethering domain defines methods and events for browser port binding.",
  "commands": [
    {
      "name": "bind",
      "description": "Request browser port binding.",
      "parameters": [
        {
          "name": "port",
          "description": "Port number to bind.",
          "type": "integer"
        }
      ]
    },
    {
      "name": "unbind",
      "description": "Request browser port unbinding.",
      "parameters": [
        {
          "name": "port",
          "description": "Port number to unbind.",
          "type": "integer"
        }
      ]
    }
  ],
  "events": [
    {
      "name": "accepted",
      "description": "Informs that port was successfully bound and got a specified connection id.",
      "parameters": [
        {
          "name": "port",
          "description": "Port number that was successfully bound.",
          "type": "integer"
        },
        {
          "name": "connectionId",
          "description": "Connection id to be used.",
          "type": "string"
        }
      ]
    }
  ]
}