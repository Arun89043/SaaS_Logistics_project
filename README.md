🚀 Logistics Multi-Tenant SaaS Platform
📌 Project Overview

This is a Multi-Tenant SaaS Logistics Management Platform built using:

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication

REST API Architecture

The system manages:

Shipment lifecycle

Driver management

Parcel management

Delivery attempts

Earnings & wallet system

Payout system

Audit logging

Webhook integration

Multi-tenant data isolation

🏗 Architecture
Multi-Tenant SaaS Design

Each user belongs to a tenant.
All data (shipments, drivers, logs, webhooks) are isolated using:

tenant: req.user.tenant

This ensures strict tenant-level separation.

🔐 Authentication & Authorization

JWT-based authentication

Role-based access control

Roles:

Admin

Driver

Protected routes using middleware

Token-based API access

📦 Core Modules Implemented
1️⃣ Shipment Management

Create shipment (with transaction)

Auto-generate tracking number

Assign driver

Controlled status flow

Prevent backward state transitions

Status Workflow:
Created → Assigned → PickedUp → InTransit → OutForDelivery → Delivered

Failure states:

RTO
Delivery Failed
2️⃣ Parcel System

Multiple parcels per shipment

Weight validation

Transaction-based creation

3️⃣ Driver Management

Driver creation

KYC verification

Online / Offline availability

Driver linked to user account

4️⃣ Delivery Attempt System

Record delivery attempts

Failure reason capture

Auto RTO after 3 failed attempts

Attempt counter logic

5️⃣ Earnings & Wallet System

20% earning per delivered shipment

Auto wallet credit

Wallet balance tracking

Transactional updates

6️⃣ Payout System

Driver payout request

Wallet deduction

Payout tracking

Balance validation

7️⃣ Webhook System

Tenant-level webhook registration

Trigger on shipment delivery

Success & failure logging

Retry mechanism structure

8️⃣ Audit Logging

Logs critical actions:

ASSIGN_DRIVER

UPDATE_STATUS

DELIVERY_ATTEMPT

Each log stores:

Entity type

Entity ID

User ID

Metadata

Timestamp

Audit logs are immutable.

🎨 Frontend

Basic Admin Dashboard built using:

HTML

CSS (card-based layout)

Fetch API

Features:

Login

Create Shipment

Assign Driver

Update Status

Record Delivery Attempt

Track Shipment

🛠 Technologies Used
Technology	Purpose
Node.js	Backend runtime
Express.js	API framework
MongoDB	Database
Mongoose	ODM
JWT	Authentication
Axios	Webhook requests
🚀 How To Run Project
1️⃣ Install Dependencies
npm install
2️⃣ Setup .env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/logistics
JWT_SECRET=your_secret_key
3️⃣ Start Server
node index.js

Server runs on:

http://localhost:3000
🧠 What I Achieved In This Project

Built full multi-tenant SaaS backend

Implemented real logistics workflow engine

Designed state-machine based status validation

Created financial earning & wallet logic

Implemented audit logging system

Built webhook integration system

Used database transactions

Designed enterprise-grade architecture

📈 Project Level

This is:

✅ Mid-Level Backend Project
✅ SaaS Architecture Implementation
✅ Workflow Engine Design
✅ Financial Logic System

🔮 Future Enhancements

Redis caching

Background job queue (BullMQ)

Invoice PDF generation

Shipment analytics dashboard

Docker containerization

CI/CD pipeline

Role-based frontend UI

React-based admin dashboard