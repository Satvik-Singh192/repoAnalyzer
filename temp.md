
# Git-Archeologist Engineering Blueprint v1.0

# Purpose

This document is the implementation blueprint.

The Master Specification explains WHAT the project is.

This blueprint explains:

- what to build first
- folder structure
- database schema
- APIs
- milestones
- weekly goals
- implementation order

This document should be sufficient for a new engineer or LLM to continue development.

---

# MVP Definition

The first working version should answer:

"Why does this function exist?"

using:

- source code
- git history

No embeddings.
No agents.
No PR discussions.

Those come later.

---

# Development Stages

Stage 0
Manual Git Archaeology

Stage 1
Repository Ingestion

Stage 2
AST Extraction

Stage 3
Historical Enrichment

Stage 4
PR/Issue Intelligence

Stage 5
Embeddings + Search

Stage 6
Hybrid Search

Stage 7
Explanation Engine

Stage 8
Advanced Analysis

---

# Project Structure

backend/

src/

api/
controllers/
routes/

services/
git/
ast/
github/
embedding/
search/

workers/

db/

models/

utils/

types/

scripts/

frontend/

docs/

---

# Initial Tech Stack

Backend:
- Node.js
- TypeScript
- Express

Database:
- PostgreSQL

Queue:
- BullMQ
- Redis

Parsing:
- Tree-sitter

Git:
- simple-git

Future:
- pgvector
- Gemini
- Python microservice

---

# Stage 1

Repository Ingestion

Goal:

Given a GitHub URL:

Clone repository
Store metadata

API:

POST /repos/ingest

Body:

{
  "url": "..."
}

Response:

{
  "repositoryId": "..."
}

---

Database

repositories

id
name
url
created_at

authors

id
name
email

commits

id
repository_id
hash
author_id
message
timestamp

files

id
repository_id
path

---

BullMQ Job

ingest-repository

Flow:

Receive URL
↓
Clone Repo
↓
Read Metadata
↓
Store Database Records

Deliverable:

Query all commits touching a file.

---

# Stage 2

AST Extraction

Goal:

Move from files to code entities.

Example:

AuthService.login()

instead of

auth.service.ts

---

Database

entities

id
repository_id
file_id

entity_name
entity_type

start_line
end_line

parent_entity

---

Entity Types

Class

Function

Method

Interface

Enum

Type Alias

---

Worker

ast-parser-worker

Flow:

File
↓
Tree-sitter
↓
AST
↓
Entities

---

Deliverable

Show all functions in repository.

Show all methods in class.

---

# Stage 3

Historical Enrichment

Goal

Attach git history to entities.

Example

AuthService.login()

↓

Commits

↓

Authors

↓

Messages

---

Database

entity_history

id

entity_id

commit_hash

author

message

timestamp

---

Implementation

git log -L

For every entity:

Determine line range

Run history extraction

Store result

---

Deliverable

Show history of any method.

---

# Stage 4

PR Intelligence

Goal

Connect code to discussions.

---

GitHub Data

Pull Requests

Issues

Comments

Reviews

---

Database

pull_requests

id
number
title
body

issues

id
number
title
body

comments

id
parent_type
parent_id
body

---

Mapping

Commit

↓

PR

↓

Comments

---

Deliverable

Explain why a feature was added.

---

# Stage 5

Embeddings

Goal

Semantic search.

Embed:

Code

Commit Messages

PR Discussions

Issue Discussions

---

Database

embeddings

id

entity_id

vector

source_type

---

Implementation

Gemini Embeddings

Store in pgvector

---

Deliverable

Natural language search.

---

# Stage 6

Hybrid Search

Goal

Combine:

Vector Search

+

Keyword Search

---

Search Pipeline

User Query

↓

Vector Search

Keyword Search

↓

Merge

↓

Rank

---

Techniques

BM25

Postgres FTS

RRF

---

Deliverable

Exact symbol lookup.

Semantic lookup.

---

# Stage 7

Explanation Engine

Goal

Generate historical explanations.

Prompt Context:

Code

Commit History

PR Discussions

Issues

---

Example Query

Why was retry logic added?

---

Expected Answer

Originally introduced in commit X.

Discussion in PR Y indicated...

---

Deliverable

Historical explanation report.

---

# Stage 8

Advanced Features

Ownership Analysis

Question:

Who understands this module best?

---

Bug Origin Detection

Question:

Which commit introduced this bug?

---

Architectural Timeline

Question:

How did authentication evolve?

---

Impact Analysis

Question:

What breaks if I modify this method?

---

Architecture Drift Detection

Dead code

Unused interfaces

Abandoned modules

Duplicate logic

---

# Weekly Milestones

Week 1

Repository ingestion working.

Week 2

AST extraction working.

Week 3

Entity history working.

Week 4

PR intelligence working.

Week 5

Embeddings working.

Week 6

Hybrid search working.

Week 7

Historical explanation engine.

Week 8+

Advanced analysis.

---

# Rules

1. Never introduce agents before retrieval works.

2. Never introduce embeddings before entity history exists.

3. Never introduce LLMs before search works.

4. Git history is more important than vectors.

5. AST extraction is more important than prompt engineering.

6. Historical context is the primary value proposition.

---

# Final Success Metric

A user asks:

"Why does AuthService.login() contain retry logic?"

Git-Archeologist should:

1. Find the function.

2. Retrieve historical commits.

3. Retrieve related PR.

4. Retrieve discussion.

5. Explain the engineering reasoning.

If it can do that reliably, the MVP is successful.
