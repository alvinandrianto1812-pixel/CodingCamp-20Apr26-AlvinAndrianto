---
title: To-Do List Life Dashboard
status: completed
---

# To-Do List Life Dashboard

## Overview
A simple, interactive dashboard that helps users organize their day with time display, to-do list management, focus timer, and quick links to favorite websites.

## Technical Constraints

### TC-1: Technology Stack
- HTML for structure
- CSS for styling
- Vanilla JavaScript (no frameworks like React, Vue, etc.)
- No backend server required

### TC-2: Data Storage
- Use browser Local Storage API
- All data stored client-side only

### TC-3: Browser Compatibility
- Must work in modern browsers (Chrome, Firefox, Edge, Safari)
- Can be used as standalone web app or browser extension

## Non-Functional Requirements

### NFR-1: Simplicity
- Clean, minimal interface
- Easy to understand and use
- No complex setup required
- No test setup required

### NFR-2: Performance
- Fast load time
- Responsive UI interactions
- No noticeable lag when updating data

### NFR-3: Visual Design
- User-friendly aesthetic
- Clear visual hierarchy
- Readable typography

## Folder Structure
- Only 1 CSS file inside css/
- Only 1 JavaScript file inside js/
- Keep code clean and readable

## Features

### Required Features (MVP)

#### 1. Greeting Section
- [ ] Show current time (HH:MM format, updates every second)
- [ ] Show current date (full format with day, month, year)
- [ ] Show greeting based on time of day (Good Morning/Afternoon/Evening)

#### 2. Focus Timer
- [ ] 25-minute default timer
- [ ] Start button to begin countdown
- [ ] Stop button to pause timer
- [ ] Reset button to restore to initial time
- [ ] Display timer in MM:SS format

#### 3. To-Do List
- [ ] Add new tasks via input field
- [ ] Edit existing tasks
- [ ] Mark tasks as done (checkbox)
- [ ] Delete tasks
- [ ] Save all tasks to Local Storage
- [ ] Load tasks from Local Storage on page load

#### 4. Quick Links
- [ ] Add favorite website links with name and URL
- [ ] Display links as clickable buttons
- [ ] Open links in new tab
- [ ] Delete links
- [ ] Save links to Local Storage
- [ ] Load links from Local Storage on page load

### Challenge Features (Choose 3)

#### Challenge 1: Light/Dark Mode ✓
- [ ] Toggle button to switch between themes
- [ ] Save theme preference to Local Storage
- [ ] Apply theme on page load
- [ ] Smooth transition between themes

#### Challenge 2: Custom Name in Greeting ✓
- [ ] Prompt user for name on first visit
- [ ] Display personalized greeting with user's name
- [ ] Allow user to edit name
- [ ] Save name to Local Storage

#### Challenge 3: Change Pomodoro Time ✓
- [ ] Input field to customize timer duration
- [ ] Save custom duration to Local Storage
- [ ] Apply custom duration when timer resets

#### Challenge 4: Prevent Duplicate Tasks ✓
- [ ] Check for duplicate task names (case-insensitive)
- [ ] Show alert if duplicate detected
- [ ] Prevent adding duplicate tasks

#### Challenge 5: Sort Tasks
- [ ] Sort tasks alphabetically
- [ ] Sort by completion status
- [ ] Toggle sort order

## Implementation Tasks

### Task 1: Project Setup
**Status:** completed
**Description:** Set up basic project structure with HTML, CSS, and JavaScript files

**Acceptance Criteria:**
- Create index.html with proper structure
- Create css/style.css file
- Create js/script.js file
- Link CSS and JS files to HTML

---

### Task 2: HTML Structure
**Status:** completed
**Description:** Build the complete HTML structure for all dashboard components

**Acceptance Criteria:**
- Header section with time, date, and greeting
- Theme toggle button
- Focus timer card with display and controls
- To-do list card with input and list container
- Quick links card with input fields and grid container
- Name input modal

---

### Task 3: CSS Styling
**Status:** completed
**Description:** Style all components with responsive design and theme support

**Acceptance Criteria:**
- CSS variables for light and dark themes
- Responsive grid layout for dashboard cards
- Styled buttons with hover effects
- Styled input fields and form elements
- Mobile-responsive design
- Smooth transitions and animations

---

### Task 4: Theme Toggle (Challenge 1)
**Status:** completed
**Description:** Implement light/dark mode toggle functionality

**Acceptance Criteria:**
- Toggle button switches between light and dark themes
- Theme preference saved to Local Storage
- Theme applied on page load
- Icon changes based on current theme

---

### Task 5: Date and Time Display
**Status:** completed
**Description:** Display current time and date with auto-update

**Acceptance Criteria:**
- Time displays in HH:MM format
- Date displays in full format (Day, Month DD, YYYY)
- Time updates every second
- Greeting changes based on time of day (morning/afternoon/evening)

---

### Task 6: Custom Name Greeting (Challenge 2)
**Status:** completed
**Description:** Allow users to set and edit their name for personalized greeting

**Acceptance Criteria:**
- Modal prompts for name on first visit
- Name displayed in greeting message
- Edit button allows changing name
- Name saved to Local Storage
- Name persists across sessions

---

### Task 7: Focus Timer
**Status:** completed
**Description:** Implement Pomodoro-style focus timer with controls

**Acceptance Criteria:**
- Timer displays in MM:SS format
- Start button begins countdown
- Stop button pauses timer
- Reset button restores to initial time
- Alert notification when timer reaches 00:00
- Timer state managed properly

---

### Task 8: Custom Timer Duration (Challenge 3)
**Status:** completed
**Description:** Allow users to customize timer duration

**Acceptance Criteria:**
- Input field for setting minutes (1-60)
- Custom duration saved to Local Storage
- Timer resets to custom duration
- Default is 25 minutes

---

### Task 9: To-Do List - Add Tasks
**Status:** completed
**Description:** Implement functionality to add new tasks

**Acceptance Criteria:**
- Input field for task text
- Add button creates new task
- Enter key also adds task
- Input clears after adding
- Task appears in list immediately

---

### Task 10: To-Do List - Display Tasks
**Status:** completed
**Description:** Display all tasks with proper styling

**Acceptance Criteria:**
- Tasks displayed in list format
- Each task shows checkbox, text, and action buttons
- Completed tasks have strikethrough styling
- List is scrollable if many tasks

---

### Task 11: To-Do List - Edit Tasks
**Status:** completed
**Description:** Allow users to edit existing tasks

**Acceptance Criteria:**
- Edit button opens prompt with current text
- User can modify task text
- Changes saved immediately
- Updated task displays in list

---

### Task 12: To-Do List - Complete Tasks
**Status:** completed
**Description:** Allow users to mark tasks as done

**Acceptance Criteria:**
- Checkbox toggles completion status
- Completed tasks have visual indication (strikethrough)
- Completion state saved to Local Storage

---

### Task 13: To-Do List - Delete Tasks
**Status:** completed
**Description:** Allow users to remove tasks

**Acceptance Criteria:**
- Delete button removes task from list
- Task removed from Local Storage
- List updates immediately

---

### Task 14: Prevent Duplicate Tasks (Challenge 4)
**Status:** completed
**Description:** Prevent adding duplicate tasks to the list

**Acceptance Criteria:**
- Check for duplicates when adding (case-insensitive)
- Check for duplicates when editing
- Show alert if duplicate detected
- Prevent duplicate from being added

---

### Task 15: To-Do List - Local Storage
**Status:** completed
**Description:** Persist to-do list data using Local Storage

**Acceptance Criteria:**
- Save tasks array to Local Storage on every change
- Load tasks from Local Storage on page load
- Handle empty/missing storage gracefully

---

### Task 16: Quick Links - Add Links
**Status:** completed
**Description:** Allow users to add favorite website links

**Acceptance Criteria:**
- Input fields for link name and URL
- Add button creates new link
- Basic URL validation (must start with http:// or https://)
- Inputs clear after adding

---

### Task 17: Quick Links - Display Links
**Status:** completed
**Description:** Display all saved links as clickable buttons

**Acceptance Criteria:**
- Links displayed in grid layout
- Each link shows name and delete button
- Clicking link opens URL in new tab
- Responsive grid adjusts to screen size

---

### Task 18: Quick Links - Delete Links
**Status:** completed
**Description:** Allow users to remove links

**Acceptance Criteria:**
- Delete button (×) appears on hover
- Clicking delete removes link
- Link removed from Local Storage
- Grid updates immediately

---

### Task 19: Quick Links - Local Storage
**Status:** completed
**Description:** Persist quick links data using Local Storage

**Acceptance Criteria:**
- Save links array to Local Storage on every change
- Load links from Local Storage on page load
- Handle empty/missing storage gracefully

---

### Task 20: Testing and Polish
**Status:** completed
**Description:** Test all features and polish user experience

**Acceptance Criteria:**
- All features work correctly
- No console errors
- Responsive on mobile and desktop
- Smooth animations and transitions
- Clean, readable code
- All Local Storage operations work correctly

---

## Deployment

### GitHub Repository
- Repository name format: CodingCamp-20Apr26-[yourname]
- Include .kiro folder in repository
- Push all source code to GitHub

### GitHub Pages
- Enable GitHub Pages in repository settings
- Publish from main branch
- Verify site is accessible via GitHub Pages URL

## Submission Requirements
1. AWS Builder ID
2. GitHub Repository URL
3. Published website URL (GitHub Pages)
4. .kiro folder included in repository

## Success Criteria
- All required MVP features implemented
- 3 challenge features implemented (Light/Dark mode, Custom name, Prevent duplicates)
- Clean, responsive UI
- All data persists using Local Storage
- Code is clean and well-organized
- Successfully deployed to GitHub Pages
