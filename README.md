# 🎓 Grader : SGPA Calculator

A modern, responsive web application to help students calculate their semester grade goals and predict SGPA.

![SGPA Calculator](https://img.shields.io/badge/SGPA-Calculator-blue)
![React](https://img.shields.io/badge/React-18.x-61dafb)
![Vite](https://img.shields.io/badge/Vite-5.x-646cff)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.x-38bdf8)

## ✨ Features

- 📚 **Multi-User Support** - Add and manage multiple student profiles
- 📊 **Subject Management** - Add regular subjects and RMS in table format
- 🎯 **Grade Predictions** - See required SEE marks for target grades
- 📈 **SGPA Prediction** - Calculate predicted SGPA based on goals
- 💾 **Local Storage** - All data saved in browser (no server needed)
- 🔍 **Smart Autocomplete** - Subject name suggestions
- 📱 **Mobile Responsive** - Bottom navigation for mobile devices
- 🎨 **Modern UI** - Clean, intuitive interface with Tailwind CSS

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ and npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Kartik-Dumadiya/grader.git
cd grader
```

2. Install dependencies:
```bash
npm install
```

3. Run development server:
```bash
npm run dev
```

4. Open browser at `http://localhost:5173`

## 📖 How to Use

### 1. Select/Add User
- Click user selector in header
- Add new user or select existing one

### 2. Page 1: Add Subjects
- Toggle RMS if needed and enter marks
- Click "Add Subject" to add regular subjects
- Enter CE marks (Class Test, Sessional, Assignment)
- Enter LPW marks (Index, Exam)
- Edit or delete subjects anytime

### 3. Page 2: Set Goals
- View top 3 achievable grades for each subject
- See required SEE marks for each grade
- Click on target grade to set goal

### 4. Page 3: View SGPA
- See predicted SGPA based on selected goals
- View detailed breakdown by subject
- Track progress towards goals

## 🎯 Grading System

| Grade | Range     | Points | Description      |
|-------|-----------|--------|------------------|
| O     | 91-100    | 10     | Outstanding      |
| A+    | 81-90     | 9      | Excellent        |
| A     | 71-80     | 8      | Very Good        |
| B+    | 61-70     | 7      | Good             |
| B     | 51-60     | 6      | Above Average    |
| C+    | 41-50     | 5      | Average          |
| C     | 31-40     | 4      | Pass             |

## 🧮 Calculation Formula

### CE (Continuous Evaluation) - 30 marks
```
CE = (Class Test/20 + Sessional/50 × 60 + Assignment/20) / 100 × 30
```

### LPW (Lab/Practical Work) - 30 marks
```
LPW = (Index Marks/100 + Exam Marks/40) / 140 × 30
```

### SEE (Semester End Exam) - 40 marks
```
SEE = (Marks/100) × 40
```

### Final Marks
```
Total = CE + LPW + SEE (out of 100)
```

### SGPA
```
SGPA = (Sum of all grade points) / (Number of subjects)
```

## 🛠️ Tech Stack

- **Frontend Framework:** React 18.x
- **Build Tool:** Vite 5.x
- **Styling:** Tailwind CSS 3.x
- **State Management:** React Context API
- **Storage:** Browser LocalStorage
- **Language:** JavaScript (ES6+)

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── UserSelector.jsx
│   ├── SubjectTable.jsx
│   ├── SubjectAutocomplete.jsx
│   ├── RMSInput.jsx
│   ├── CompactGradePredictionCard.jsx
│   ├── CompactSGPAPrediction.jsx
│   ├── PageNavigation.jsx
│   └── BottomNavigation.jsx
├── context/            # State management
│   └── AppContext.jsx
├── hooks/              # Custom hooks
│   └── useAppState.js
├── utils/              # Helper functions
│   ├── localStorage.js
│   ├── calculations.js
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Kartik Dumadiya**

Made with ❤️ for students

## 🙏 Acknowledgments

- Inspired by the need for better academic planning tools
- Built to help students achieve their grade goals

---

⭐ Star this repo if you find it helpful!