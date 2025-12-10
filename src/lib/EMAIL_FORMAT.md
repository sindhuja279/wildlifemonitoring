# Email Format for Wildlife Alerts

The IMAP email polling system expects emails with a specific format to automatically parse and display them as wildlife events on the dashboard.

## Email Subject Format

The email subject must contain the word "ALERT" and one of the event types:

- `ALERT: gunshot`
- `ALERT: chainsaw`
- `ALERT: vehicle`
- `ALERT: human`
- `ALERT: animal`

Or variations like:
- `ALERT gunshot`
- `Wildlife ALERT: animal`

## Email Body Formats

The system supports multiple email body formats:

### Format 1: JSON (Recommended)

```json
{
  "eventType": "gunshot",
  "gpsLat": 11.6720,
  "gpsLong": 76.6350,
  "confidence": 0.97,
  "nodeId": "SFU_01",
  "timestamp": "2025-02-12T10:22:10Z",
  "imageUrl": "https://example.com/image.jpg"
}
```

### Format 2: Text with Key-Value Pairs

```
GPS: 11.6720, 76.6350
Confidence: 0.97
Node: SFU_01
Time: 2025-02-12T10:22:10Z
Image: https://example.com/image.jpg
```

### Format 3: Mixed Text Format

```
Lat: 11.6720
Long: 76.6350
Conf: 97%
NodeID: SFU_01
Timestamp: 2025-02-12T10:22:10Z
ImageURL: https://example.com/image.jpg
```

## Field Descriptions

| Field | Required | Description | Example |
|-------|----------|------------|---------|
| `eventType` | Yes* | Type of event (from subject if not in body) | `gunshot`, `chainsaw`, `vehicle`, `human`, `animal` |
| `gpsLat` | No | Latitude coordinate (defaults to Bandipur center) | `11.6720` |
| `gpsLong` | No | Longitude coordinate (defaults to Bandipur center) | `76.6350` |
| `confidence` | No | Detection confidence (0-1 or 0-100%) | `0.97` or `97%` |
| `nodeId` | No | Sensor node identifier | `SFU_01` |
| `timestamp` | No | Event timestamp (ISO format) | `2025-02-12T10:22:10Z` |
| `imageUrl` | No | URL to event image | `https://example.com/image.jpg` |

*Event type is extracted from subject if not provided in body.

## Example Emails

### Example 1: Complete JSON Email

**Subject:** `ALERT: gunshot`

**Body:**
```json
{
  "eventType": "gunshot",
  "gpsLat": 11.6720,
  "gpsLong": 76.6350,
  "confidence": 0.97,
  "nodeId": "SFU_01",
  "timestamp": "2025-02-12T10:22:10Z",
  "imageUrl": "https://images.unsplash.com/photo-1474511320723-9a56873571b7?w=400"
}
```

### Example 2: Simple Text Email

**Subject:** `ALERT: animal`

**Body:**
```
GPS: 11.6650, 76.6400
Confidence: 0.92
Node: SFU_02
Time: 2025-02-12T09:45:30Z
```

### Example 3: Minimal Email

**Subject:** `ALERT chainsaw`

**Body:**
```
Lat: 11.6780
Long: 76.6280
Conf: 88%
```

## Notes

- Emails are processed once and marked to avoid duplicates
- If GPS coordinates are missing, default coordinates (Bandipur Tiger Reserve center) are used
- Confidence values > 1 are treated as percentages and converted to 0-1 scale
- Timestamp defaults to email received time if not provided
- Only emails with "ALERT" in subject are processed

