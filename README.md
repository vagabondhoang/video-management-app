# Video Management App

A simple video management application built with **React + TypeScript**, using **json-server** as a mock backend.

This app allows users to:

- View a list of videos
- Add a new video
- Edit an existing video
- Delete a video (with confirmation)
- Manage videos grouped by authors and categories
- Search videos

---

## Tech Stack

- **React**
- **TypeScript**
- **CSS Modules**
- **json-server** (mock REST API)
- **Fetch API**

## Possible Improvements

Add loading states

Replace window.confirm with a modal

Add toast notifications

Add unit tests for utils and reducers

\***\*NOTES\*\***

- In this assignment, pagination and server-side search are intentionally not implemented.
  The dataset is small, the backend uses json-server, and videos are nested under authors, which makes API-based pagination and search impractical.
  Therefore, I chose client-side filtering with debounce for better UX while keeping the solution simple and aligned with the requirements.
- I intentionally avoided routing and used a simple state-based view switch.
  It keeps the flow explicit and avoids unnecessary complexity while still supporting add, edit, and delete actions cleanly.
