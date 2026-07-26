# Hospital Management System API

## 📌 Overview
A backend REST API for managing hospital operations including patients, doctors, appointments, and admin controls — with JWT authentication and role-based access control.

## 🚀 Features
- User Signup & Login (JWT Authentication)
- Role-based access control (Admin, Doctor, Patient, Receptionist)
- Patient profile management with medical history
- Doctor profile with specialization, availability and time slots
- Appointment booking, cancellation and prescription management
- Admin dashboard with stats and full CRUD control
- Input validation & sanitization
- Pagination & search
- Rate limiting

## 🛠️ Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs
- express-validator
- express-rate-limit

## ⚙️ Setup Instructions

1. **Clone the repo**
```bash
git clone https://github.com/SAIGANESH7569/hospital-management-system.git
cd hospital-management-system
```

2. **Install dependencies**
```bash
npm install
```

3. **Create `.env` file**
```bash
cp .env.example .env
```
Fill in your MongoDB URI and JWT secret.

4. **Run server**
```bash
npm run dev
```
Server runs at `http://localhost:5000`

## 🌐 API Endpoints

### Auth Routes
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /api/auth/register | Register new user | Public |
| POST | /api/auth/login | Login | Public |
| GET | /api/auth/me | Get current user | Private |
| PUT | /api/auth/change-password | Change password | Private |

### Patient Routes
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /api/patient/profile | Get own profile | Patient |
| PATCH | /api/patient/profile | Update own profile | Patient |
| GET | /api/patient/appointments | Get own appointments | Patient |

### Doctor Routes
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /api/doctor/all | Get all doctors | Public |
| GET | /api/doctor/:id | Get doctor by ID | Public |
| GET | /api/doctor/profile/me | Get own profile | Doctor |
| PATCH | /api/doctor/profile/me | Update availability | Doctor |
| GET | /api/doctor/appointments/me | Get own appointments | Doctor |
| PATCH | /api/doctor/appointment/:id | Add prescription/complete | Doctor |

### Appointment Routes
| Method | Endpoint | Description | Access |
|---|---|---|---|
| POST | /api/appointment/book | Book appointment | Patient |
| PATCH | /api/appointment/cancel/:id | Cancel appointment | Patient |
| GET | /api/appointment/:id | Get appointment details | Private |

### Admin Routes
| Method | Endpoint | Description | Access |
|---|---|---|---|
| GET | /api/admin/stats | Dashboard stats | Admin |
| GET | /api/admin/users | Get all users | Admin |
| DELETE | /api/admin/user/:id | Deactivate user | Admin |
| GET | /api/admin/patients | Get all patients | Admin |
| GET | /api/admin/patient/:id | Get patient by ID | Admin |
| POST | /api/admin/doctor | Create doctor | Admin |
| PUT | /api/admin/doctor/:id | Update doctor | Admin |
| GET | /api/admin/appointments | Get all appointments | Admin |

## 🧠 Models

### User
- name, email, password, role, phone, isActive

### Patient
- patientId, dateOfBirth, gender, bloodGroup, address, emergencyContact, medicalHistory, allergies, insuranceProvider

### Doctor
- doctorId, specialization, department, qualification, experience, licenseNumber, consultationFee, availableDays, availableTimeSlots, rating

### Appointment
- appointmentId, patient, doctor, appointmentDate, timeSlot, status, type, symptoms, prescription, consultationFee, paymentStatus

## 🔐 Security Features
- Password hashing using bcryptjs
- JWT-based authentication
- Protected routes middleware
- Role-based access control (Admin / Doctor / Patient / Receptionist)
- Input validation & sanitization
- Rate limiting (100 requests per 15 minutes)

## 📌 Assumptions
- Patients can update only their own personal details
- Doctors can manage their own availability and update appointments
- Admin has full control over all records
- Auto-generated IDs for patients (PAT00001), doctors (DOC00001), appointments (APT00001)

---
*Built by Sai Ganesh | SASTRA Deemed University*
