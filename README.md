# 🤖 Event Feedback Generator

## AI-Powered Google Form Creation Platform

Event Feedback Generator is a full-stack web application that automatically creates professional event feedback forms using Artificial Intelligence and Google Forms integration.

The platform analyzes event details and learning outcomes, generates relevant feedback questions using Google Gemini AI, and instantly creates a shareable Google Form for collecting participant responses.

---

## 🚀 Features

### 🧠 AI-Powered Question Generation

Generate intelligent feedback questions based on:

* Event Type
* Event Objectives
* Learning Outcomes
* Technical Descriptions
* Workshop Content

Questions are automatically customized to match the event context.

---

### 📋 Automatic Google Form Creation

The platform automatically:

* Creates Google Forms
* Adds generated questions
* Structures feedback sections
* Generates shareable form links

No manual form creation required.

---

### 🎯 Smart Feedback Design

Supports multiple question formats:

#### Rating Scale Questions

Example:

* Rate your understanding of the concepts covered.
* Rate the effectiveness of the session.

#### Multiple Choice Questions

Example:

* Can you apply the learned concepts in practice?
* Was the session content relevant?

#### Open-Ended Questions

Example:

* What was the most valuable part of the event?
* Suggestions for improvement.

---

### 📊 Event-Based Form Customization

Generate feedback forms for:

* Technical Workshops
* Seminars
* Webinars
* Training Programs
* Conferences
* Hackathons
* Educational Sessions
* College Events

---

### 🔗 Instant Form Sharing

After generation:

* Google Form link is created
* Shareable URL is provided
* Ready for participant distribution

---

## 🏗️ System Workflow

```text
User Input
    │
    ▼
Event Details
    │
    ▼
Gemini AI Analysis
    │
    ▼
Question Generation
    │
    ▼
Google Forms API
    │
    ▼
Form Creation
    │
    ▼
Shareable Feedback Link
```

---

## 🛠 Tech Stack

### Frontend

* React 19
* Vite
* CSS3
* JavaScript (ES6+)

### Backend

* Node.js
* Express.js

### AI Integration

* Google Gemini AI
* Gemini 2.5 Flash Lite

### APIs

* Google Forms API
* Google Authentication API

### Development Tools

* Nodemon
* REST APIs
* Environment Variables

---

## 📂 Project Structure

```text
event-feedback-generator
│
├── frontend
│   ├── React Application
│   ├── Event Forms
│   ├── Form Generator UI
│   └── Result Dashboard
│
├── backend
│   ├── Express Server
│   ├── API Routes
│   ├── Gemini AI Service
│   ├── Google Forms Service
│   └── Authentication Services
│
└── Google APIs
    ├── Forms API
    └── OAuth Authentication
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/event-feedback-generator.git
```

### Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Install Backend Dependencies

```bash
cd ../backend
npm install
```

---

## 🔑 Environment Variables

Create a `.env` file inside the backend directory.

```env
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
```

---

## ▶️ Running the Application

### Start Backend

```bash
cd backend
npm run dev
```

Runs on:

```text
http://localhost:5000
```

### Start Frontend

```bash
cd frontend
npm run dev
```

Runs on:

```text
http://localhost:5173
```

---

## 🎯 Use Cases

### Educational Institutions

* Workshop Feedback
* Seminar Evaluation
* Faculty Training Feedback
* Student Event Surveys

### Corporate Organizations

* Training Feedback
* Employee Workshops
* Team Building Events
* Conference Evaluation

### Event Organizers

* Event Assessment
* Attendee Satisfaction Surveys
* Performance Evaluation

---

## 🌟 Benefits

* Eliminates manual form creation
* Saves time for organizers
* Generates professional questions
* Produces event-specific feedback
* Improves feedback quality
* Automates Google Form setup

---

## 🔮 Future Enhancements

* Multi-language Feedback Forms
* Sentiment Analysis
* Analytics Dashboard
* Response Visualization
* PDF Report Generation
* Event Performance Scoring
* QR Code Generation
* Email Distribution Integration

---

## 👨‍💻 Developer

Joel Joy

---

## 📜 License

Licensed under the MIT License.
