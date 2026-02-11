# Supabase Setup Guide

Follow these steps exactly to connect your Agrow app to a real backend.

## Step 1: Create Project
1.  Go to [Supabase.com](https://supabase.com) and sign in.
2.  Click **"New Project"**.
3.  Choose your organization and give it a name (e.g., `agrow-demo`).
4.  Set a strong database password (save it somewhere safe).
5.  Select a region close to you (e.g., `Mumbai` or `Singapore`).
6.  Click **"Create new project"**.
    *   *Wait about 1-2 minutes for the database to provision.*

## Step 2: Run Database Schema
1.  Once your project is ready, look at the left sidebar.
2.  Click on the **SQL Editor** icon (it looks like a terminal `>_`).
3.  Click **"New Query"**.
4.  **Copy everything** from the file `supabase_schema.sql` in your project folder.
    *   *(I created this file for you in the root of your `agritech` folder).*
5.  **Paste** it into the SQL Editor in Supabase.
6.  Click **"Run"** (bottom right).
    *   *You should see "Success, no rows returned".*

## Step 3: Get API Keys
1.  Go to **Project Settings** (the gear icon ⚙️ at the bottom left).
2.  Click on **"API"** in the sidebar.
3.  Look for the **"Project URL"** and **"anon" / "public" Key**.

## Step 4: Connect App
1.  Open the file `.env.local` in your VS Code.
2.  Paste your keys like this:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

3.  Save the file.
4.  **Restart your server**:
    *   Go to your terminal where `npm run dev` is running.
    *   Press `Ctrl + C` (or `Cmd + C`) to stop it.
    *   Run `npm run dev` again.

## Step 5: Verify
1.  Open your app at `http://localhost:3000`.
2.  Go to **Login** -> **Sign Up**.
3.  Create a new account.
4.  Check your Supabase Dashboard -> **Table Editor** -> `profiles` table.
5.  You should see your new user there!
