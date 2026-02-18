#!/bin/bash

# Test the chat API
echo "Testing chat API endpoint..."

curl -X POST http://localhost:3001/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {
        "role": "user",
        "content": "Find leather suppliers in Kanpur with their ratings and lead times"
      }
    ]
  }' \
  -N

echo -e "\n\nTest completed"
