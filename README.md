# 🏥 MedCare Full Stack Hospital Management System (HMS)

A complete, full-stack Hospital Management System built with **Python (FastAPI)**, **SQLite**, **JWT Authentication**, and **React.js (Vite)**. The system digitizes key clinical and administrative operations across **Admin**, **Doctor**, **Receptionist/Staff**, and **Patient** roles.

---

## 💻 Tech Stack Used

* **Frontend**: React.js (Vite), React Router DOM (Routing), Axios (HTTP Client), Lucide Icons, Plus Jakarta Sans (Typography), Custom CSS3.
* **Backend**: Python 3.13, FastAPI (REST API Framework), Uvicorn (ASGI Server), SQLAlchemy 2.0 (ORM), Pydantic v2 (Validation), PyJWT (JWT Auth Tokens), Hashlib/Passlib.
* **Database**: SQLite3 (`hospital.db`).

---

## 📦 Required Packages & Dependencies to Install

### 🔹 A) Backend Python Packages
Open your terminal and install the following Python packages:
```bash
python -m pip install fastapi uvicorn sqlalchemy pydantic pyjwt email-validator python-multipart
```

### 🔹 B) Frontend Node.js Packages
Navigate to the `frontend` folder and install the Node packages:
```bash
npm install react react-dom react-router-dom axios lucide-react
```

---

## 🚀 Step-by-Step Instructions to Run

### STEP 1: Run the Backend (Terminal 1)
1. Open Terminal 1 and navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install Python dependencies:
   ```bash
   python -m pip install fastapi uvicorn sqlalchemy pydantic pyjwt email-validator python-multipart
   ```
3. Seed the database with demo accounts, departments, and doctors:
   ```bash
   python seed.py
   ```
4. Start the FastAPI backend server:
   ```bash
   python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
   ```
   * **Backend API Base URL**: `http://127.0.0.1:8000`
   * **Health Check**: `http://127.0.0.1:8000/health`
   * **Interactive Swagger Docs**: `http://127.0.0.1:8000/docs`

---

### STEP 2: Run the Frontend (Terminal 2)
1. Open Terminal 2 and navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install frontend npm dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm run dev
   ```
   * **Frontend Website URL**: `http://localhost:5173`

---

## 🔑 Demo Quick-Login Credentials

The system includes pre-seeded demo accounts. On the Login page, you can click the **1-Click Quick Demo Login** buttons to sign in instantly as any role:

| Role | Name | Email | Password |
|---|---|---|---|
| 👤 **Patient** | John Doe | `patient@hospital.com` | `patient123` |
| 🩺 **Doctor** | Dr. Sarah Jenkins | `dr.sarah@hospital.com` | `doctor123` |
| 📋 **Receptionist** | Jane Smith | `staff@hospital.com` | `staff123` |
| 🛡️ **Admin** | Hospital Admin | `admin@hospital.com` | `admin123` |

---

## 🔄 End-to-End Mandatory Workflow (1-Minute Test)

1. Open `http://localhost:5173` and click the **Patient** quick-login button (`patient@hospital.com`).
2. Click **Book Appointment** ➔ Choose *Cardiology* & *Dr. Sarah Jenkins* ➔ Select Date & *10:00 AM* slot ➔ Submit.
3. Click **Logout** ➔ Quick-login as **Receptionist** (`staff@hospital.com`). Find the appointment in the list ➔ Click **Confirm**.
4. Click **Logout** ➔ Quick-login as **Doctor** (`dr.sarah@hospital.com`). Click **Start Consultation** ➔ Enter Symptoms, Diagnosis (*Mild Angina*), Vitals (*BP: 120/80*) ➔ Add Prescription item (*Paracetamol / Aspirin*) ➔ Click **Complete Consultation & Generate Rx**.
5. Click **Logout** ➔ Quick-login as **Receptionist**. Go to **Hospital Billing & Payments** ➔ Click **Collect Payment** ➔ Select Payment Method (*Cash / Card*) ➔ Confirm Payment.
6. Click **Logout** ➔ Quick-login back as **Patient**. Verify appointment status displays **Completed**, view prescribed medicines under **Prescriptions**, view diagnosis under **Medical Records**, and confirm bill is **Paid**.

---

## ✨ Features by User Role

### 🛡️ Admin
- Dashboard overview with total patients, total doctors, today's appointments & revenue analytics.
- Create & manage hospital **Departments** (Cardiology, Pediatrics, Neurology, Orthopedics, General Medicine).
- Register & manage **Doctors** (Specialization, qualification, contact, consultation fee, schedule availability).

### 🩺 Doctor
- Clinical Workbench showing today's & upcoming patient appointments.
- Interactive Consultation modal with prescription builder & medical record auto-creation.

### 📋 Receptionist / Front Desk Staff
- Patient Intake registration & appointment status confirmation (`Scheduled` ➔ `Confirmed`).
- Generate invoices & collect payments (`Cash`, `Credit Card`, `Insurance`, `UPI`).

### 👤 Patient
- Book appointments with doctor schedule conflict prevention.
- Access digital prescriptions, medical records, and billing receipts.

---

## 📄 License
This project is open-source and intended for educational and healthcare management demonstration purposes.
