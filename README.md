# User Management Application

This project is a **React.js-based User Management Application** that allows administrators to manage users efficiently with a clean and intuitive interface. It leverages **Local Storage** for data persistence and **React Hooks** for state management.

---

## Table of Contents
- [Overview](#overview)
- [User Interface](#user-interface)
- [Features](#features)
- [Component Breakdown](#component-breakdown)
- [Architecture](#architecture)
- [CRUD Operations Flow](#crud-operations-flow)
- [Screenshots](#screenshots)

---

## Overview
The application provides a simple and interactive interface to **create, read, update, and delete (CRUD)** user profiles.  
Users can manage personal information, while admins can assign roles and permissions.

![Overview Screenshot](./images/overview.png)

---

## User Interface
The UI is designed for clarity and ease of use:

- **Sidebar Navigation:** Access main sections like Dashboard, Users, and Settings.  
- **Top Navigation Bar:** Contains user actions like Search, Notifications, and Profile options.  
- **User Cards:** Display each user’s profile photo, name, role, email, with Edit and Delete buttons for direct management.

![User Interface Screenshot](./images/ui.png)

---

## Features
- Create new users with profile photo, role, and secure details.  
- Edit or delete existing users directly from the UI.  
- Assign roles and granular permissions like Admin, Editor, Viewer.  
- Manage and filter user roles and statuses efficiently.  
- Update personal details seamlessly with Save and Cancel options.  
- Data persistence via **Local Storage**, ensuring immediate UI updates.

![Features Screenshot](./images/features.png)

---

## Component Breakdown

### 1. User Card Component
Displays an individual user profile:
- Profile photo  
- Name and email  
- Role  
- Edit & Delete buttons  

**Functionality:** Enables direct editing or deletion of users.

![User Card Screenshot](./images/user-card.png)

---

### 2. User Form Component
Form for creating or updating users:
- Input fields for name, email, password, and role  
- Profile picture upload  
- Validation-ready fields  

**Functionality:** Supports secure user creation and updates.

![User Form Screenshot](./images/user-form.png)

---

### 3. Roles & Permissions Component
Allows admins to define access levels and permissions:
- Roles: Administrator, Editor, Viewer  
- Permissions: Write, Delete, View across Users, Settings, Content, Billing  

**Functionality:** Ensures controlled access across the application.

![Roles & Permissions Screenshot](./images/roles-permissions.png)

---

### 4. Profile Update Component
Enables users to update personal information:
- Edit name and email  
- Upload or update profile picture  
- Save or cancel changes  

![Profile Update Screenshot](./images/profile-update.png)

---

## Architecture
The application follows a **React.js Frontend Architecture**:

- **Navbar:** Reads initial data from Local Storage and displays user info.  
- **Dashboard:** Provides an overview of users and system status.  
- **UserList:** Manages CRUD operations for all users, directly interfacing with Local Storage.  
- **UserForm:** Handles creation and updating of user profiles.  

**Data Flow:**
1. On app load, Local Storage data is read into the Navbar component.  
2. UserList displays all users and manages CRUD operations.  
3. UserForm handles Create & Update operations.  
4. UI updates occur instantly via **React Hooks** state management.

![Architecture Diagram](./images/react-architecture.png)

---

## CRUD Operations Flow
This diagram illustrates how **Create, Read, Update, and Delete** operations are handled:

- **Create:** New users added via UserForm → Stored in Local Storage → UI updates instantly.  
- **Read:** User data loaded from Local Storage on app initialization.  
- **Update:** Changes in UserForm or User Card → Local Storage updated → UI refreshed.  
- **Delete:** User removed from UserList → Local Storage updated → Card removed from UI.  

![CRUD Flow Diagram](./images/crud-flow.png)


