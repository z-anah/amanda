# Landing Page - Workflow Builder Backend Endpoint

## Endpoint

```
POST https://engine-dev.bylinea.com/landing/workflow
```

## Example Request

```json
{
  "process_message": "description of process",
  "return_sample": true
}
```

## Example Response

```json
{
  "data": [
    {
      "description": "This is a sample workflow step for testing connectivity",
      "step": 1,
      "title": "Sample Step 1"
    },
    {
      "description": "This demonstrates the workflow response structure",
      "step": 2,
      "title": "Sample Step 2"
    }
  ],
  "status": "success"
}
```