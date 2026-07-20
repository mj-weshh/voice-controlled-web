# Database Schema & Data Models
## Voice-to-Action Accessibility Interface

*Note: Since core ML inference happens client-side without data retention, the backend database is minimal and entirely opt-in. We use Supabase (PostgreSQL) for user preferences and anonymized telemetry to improve the model.*

### 1. Entity Relationship Diagram (ERD)
```mermaid
erDiagram
    USERS ||--o{ USER_PREFERENCES : has
    USERS ||--o{ TELEMETRY_LOGS : logs
    
    USERS {
        uuid id PK
        string email
        timestamp created_at
    }
    
    USER_PREFERENCES {
        uuid id PK
        uuid user_id FK
        float confidence_threshold
        int slide_window_ms
        string ui_theme
        boolean telemetry_opt_in
    }
    
    TELEMETRY_LOGS {
        uuid id PK
        uuid user_id FK "nullable"
        string expected_command
        string predicted_command
        json logits_array
        timestamp created_at
    }
```

### 2. SQL Schema Details
```sql
-- Create Users Table (Managed by Supabase Auth)
-- Profiles table extending Auth
CREATE TABLE user_preferences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    confidence_threshold FLOAT DEFAULT 0.75,
    slide_window_ms INT DEFAULT 500,
    ui_theme VARCHAR(50) DEFAULT 'dark',
    telemetry_opt_in BOOLEAN DEFAULT false,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create Telemetry Table for Model Performance Tracking
CREATE TABLE telemetry_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
    expected_command VARCHAR(50),
    predicted_command VARCHAR(50),
    logits_array JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Row Level Security (RLS) Policies
- **User Preferences:**
  - `SELECT`, `UPDATE`, `INSERT`: Allowed only where `auth.uid() = user_id`.
- **Telemetry Logs:**
  - `INSERT`: Allowed for authenticated users if `telemetry_opt_in` is true.
  - `SELECT`: Restricted to `admin` role only.

### 4. Migration Strategy
Migrations will be managed via Supabase CLI. 
- **001_initial_schema.sql:** Creates the above tables and RLS policies.
- **002_add_custom_vocab.sql (Future):** Will allow users to map custom sounds/words to standard directions.
