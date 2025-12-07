# API Endpoints Documentation

All endpoints require authentication via Firebase ID token in the Authorization header:
```
Authorization: Bearer <firebase-id-token>
```

## Jobs CRUD Operations

### Create Job
**POST** `/api/jobs`

**Request Body:**
```json
{
  "company": "Google",
  "role": "Software Engineer",
  "job_url": "https://careers.google.com/jobs/...",
  "date_applied": "2024-01-15",
  "status": "applied",
  "salary_range": "$120k - $150k",
  "notes": "Applied through referral",
  "interview_date": "2024-01-20",
  "interview_time": "14:00"
}
```

**Response:** `201 Created`
```json
{
  "id": "...",
  "user_id": "...",
  "company": "Google",
  "role": "Software Engineer",
  ...
}
```

---

### Read All Jobs
**GET** `/api/jobs`

**Query Parameters:**
- `status` (optional): Filter by status (`wishlist`, `applied`, `interview`, `offer`, `rejected`)
- `search` (optional): Search by company or role name

**Example:**
- `GET /api/jobs?status=applied`
- `GET /api/jobs?search=google`

**Response:** `200 OK`
```json
[
  {
    "id": "...",
    "company": "Google",
    "role": "Software Engineer",
    ...
  }
]
```

---

### Read Single Job
**GET** `/api/jobs/:id`

**Response:** `200 OK`
```json
{
  "id": "...",
  "company": "Google",
  "role": "Software Engineer",
  ...
}
```

---

### Update Job (Full Update)
**PUT** `/api/jobs/:id`

**Request Body:** (same as Create, all fields required)

**Response:** `200 OK` (updated job object)

---

### Update Job (Partial Update)
**PATCH** `/api/jobs/:id`

**Request Body:** (only fields to update)
```json
{
  "status": "interview",
  "interview_date": "2024-01-25",
  "interview_time": "15:00"
}
```

**Response:** `200 OK` (updated job object)

---

### Delete Job
**DELETE** `/api/jobs/:id`

**Response:** `200 OK`
```json
{
  "message": "Job deleted successfully"
}
```

**Note:** Also deletes all associated notes.

---

## Notes CRUD Operations

### Create Note
**POST** `/api/notes`

**Request Body:**
```json
{
  "job_id": "job-id-here",
  "content": "Had a great conversation with the hiring manager"
}
```

**Response:** `201 Created`
```json
{
  "id": "...",
  "job_id": "...",
  "user_id": "...",
  "content": "...",
  "created_at": "...",
  "updatedAt": "..."
}
```

---

### Read All Notes for a Job
**GET** `/api/notes/job/:jobId`

**Response:** `200 OK`
```json
[
  {
    "id": "...",
    "job_id": "...",
    "content": "...",
    "created_at": "...",
    "updatedAt": "..."
  }
]
```

---

### Read Single Note
**GET** `/api/notes/:id`

**Response:** `200 OK`
```json
{
  "id": "...",
  "job_id": "...",
  "content": "...",
  "created_at": "...",
  "updatedAt": "..."
}
```

---

### Update Note (Full Update)
**PUT** `/api/notes/:id`

**Request Body:**
```json
{
  "content": "Updated note content"
}
```

**Response:** `200 OK` (updated note object)

---

### Update Note (Partial Update)
**PATCH** `/api/notes/:id`

**Request Body:**
```json
{
  "content": "Updated note content"
}
```

**Response:** `200 OK` (updated note object)

---

### Delete Note
**DELETE** `/api/notes/:id`

**Response:** `200 OK`
```json
{
  "message": "Note deleted successfully"
}
```

---

## User Operations

### Get Current User
**GET** `/api/auth/me`

**Response:** `200 OK`
```json
{
  "id": "...",
  "firebase_uid": "...",
  "email": "user@example.com",
  "name": "John Doe",
  "photoURL": "...",
  "memberSince": "...",
  "lastLogin": "..."
}
```

---

### Sync User Data
**POST** `/api/auth/sync`

**Request Body:**
```json
{
  "memberSince": "2024-01-01T00:00:00.000Z"
}
```

**Response:** `200 OK` or `201 Created` (user object)

**Note:** Creates user if doesn't exist, updates if exists.

---

## Status Codes

- `200 OK` - Request successful
- `201 Created` - Resource created successfully
- `400 Bad Request` - Validation error
- `401 Unauthorized` - Missing or invalid token
- `404 Not Found` - Resource not found
- `500 Internal Server Error` - Server error

## Error Response Format

```json
{
  "message": "Error message here",
  "errors": [
    {
      "msg": "Validation error message",
      "param": "field_name",
      "location": "body"
    }
  ]
}
```

