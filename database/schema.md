# 🗃️ Firebase Firestore — Database Schema

## Overview
Firebase project: `banking-exam-app`
Database: Cloud Firestore (test mode)

---

## Collection: `questions`

Each document represents a single exam question.

| Field         | Type     | Example                          | Description                          |
|---------------|----------|----------------------------------|--------------------------------------|
| `id`          | string   | auto-generated                   | Unique Firestore document ID         |
| `exam`        | string   | `"IBPS PO"`                      | Exam type                            |
| `year`        | number   | `2024`                           | Year of the question                 |
| `category`    | string   | `"Quantitative Aptitude"`        | Subject category                     |
| `topic`       | string   | `"Profit & Loss"`                | Specific topic within category       |
| `question`    | string   | `"A shopkeeper sells..."`        | Full question text                   |
| `options`     | array    | `["A) 10%", "B) 15%", ...]`     | Array of 4 options                   |
| `answer`      | string   | `"C) 20%"`                       | Correct option                       |
| `explanation` | string   | `"Step 1: ..."`                  | Detailed solution                    |
| `shortcut`    | string   | `"Use formula: P = ..."`         | Quick trick to solve                 |
| `difficulty`  | string   | `"Medium"`                       | Easy / Medium / Hard                 |
| `createdAt`   | timestamp| auto                             | When question was added              |

### Firestore Path
`/questions/{questionId}`

---

## Collection: `tests`

Each document is one mock test configuration.

| Field       | Type   | Example                             | Description                     |
|-------------|--------|-------------------------------------|---------------------------------|
| `id`        | string | auto-generated                      | Unique Firestore document ID    |
| `title`     | string | `"IBPS PO Full Mock Test 1"`       | Test display name               |
| `exam`      | string | `"IBPS PO"`                         | Exam category                   |
| `questions` | array  | `["qid1", "qid2", ...]`            | Array of question document IDs  |
| `duration`  | number | `3600`                              | Time limit in seconds           |
| `createdAt` | timestamp | auto                             | When test was created           |

### Firestore Path
`/tests/{testId}`

---

## Collection: `results`

Each document is one user's result from completing a test.

| Field        | Type      | Example           | Description                          |
|--------------|-----------|-------------------|--------------------------------------|
| `id`         | string    | auto-generated    | Unique Firestore document ID         |
| `user_id`    | string    | Firebase Auth UID | Links result to logged-in user       |
| `test_id`    | string    | `"testDocId"`     | Links to the test taken              |
| `score`      | number    | `75`              | Percentage score                     |
| `correct`    | number    | `15`              | Number of correct answers            |
| `wrong`      | number    | `5`               | Number of wrong answers              |
| `unanswered` | number    | `5`               | Number of skipped questions          |
| `time_taken` | number    | `2400`            | Time used in seconds                 |
| `created_at` | timestamp | auto              | When the test was submitted          |

### Firestore Path
`/results/{resultId}`

---

## Security Rules (to add in Phase 2)
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own results
    match /results/{resultId} {
      allow read, write: if request.auth != null 
        && request.auth.uid == resource.data.user_id;
    }
    // Questions and tests are readable by all authenticated users
    match /questions/{questionId} {
      allow read: if request.auth != null;
      allow write: if false; // Admin only in Phase 3
    }
    match /tests/{testId} {
      allow read: if request.auth != null;
    }
  }
}
```

---

*Phase 1 uses Test Mode (open read/write). Secure before going to production.*
