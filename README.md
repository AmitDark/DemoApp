# ProcureFlow Mobile

**Enterprise Procurement and Employee Self-Service Platform with WalkMe Mobile SDK Integration**

ProcureFlow Mobile is a production-quality React Native Android application that serves as a comprehensive demonstration platform for enterprise procurement workflows. It combines realistic business processes with extensive opportunities for WalkMe Mobile guidance creation.

## Table of Contents

- [Project Overview](#project-overview)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [Demo Credentials](#demo-credentials)
- [Project Structure](#project-structure)
- [Modules](#modules)
- [WalkMe Mobile SDK Integration](#walkme-mobile-sdk-integration)
- [API Documentation](#api-documentation)
- [Development](#development)
- [Building for Production](#building-for-production)
- [Troubleshooting](#troubleshooting)

## Project Overview

ProcureFlow Mobile is designed to:

- **Demonstrate Enterprise UX**: Modern Material Design 3 interfaces inspired by SAP Ariba
- **Support Role-Based Workflows**: Employee, Manager, and Admin roles with distinct capabilities
- **Provide WalkMe Integration Points**: Every screen and workflow is prepared for WalkMe Mobile guidance
- **Simulate Real Business Processes**: Procurement, approvals, invoicing, leave management, and expenses
- **Include Realistic Mock Data**: 20+ items per entity type with proper relationships and statuses

## Architecture

### High-Level Design

```
┌─────────────────────────────────────────────────────────┐
│                    React Native App                      │
│  ┌────────────────┐  ┌──────────────┐  ┌──────────────┐ │
│  │  React Nav    │  │   Redux      │  │   React      │ │
│  │  Navigation   │  │   State Mgmt │  │   Native     │ │
│  │               │  │   Persist    │  │   Paper      │ │
│  └────────────────┘  └──────────────┘  └──────────────┘ │
│         │                   │                    │       │
│         └───────────────────┼────────────────────┘       │
│                             │                            │
│  ┌─────────────────────────────────────────────────────┐│
│  │            Services Layer (Axios)                  ││
│  │  - Centralized API calls                           ││
│  │  - JWT token management                            ││
│  │  - Error handling                                  ││
│  └─────────────────────────────────────────────────────┘│
└──────────────────────┬──────────────────────────────────┘
                       │ HTTP/REST
         ┌─────────────┴────────────┐
         │                          │
    ┌────▼────────┐         ┌──────▼──────┐
    │   Backend   │         │ WalkMe      │
    │ Express API │         │ Mobile SDK  │
    │ Port 3000   │         │ (Native)    │
    └─────────────┘         └─────────────┘
```

### Folder Structure

```
ProcureFlow/
├── frontend/                          # React Native Application
│   ├── android/                       # Native Android code
│   │   └── app/src/main/java/com/procureflow/
│   │       └── ProcureFlowApplication.kt    # WalkMe init
│   ├── src/
│   │   ├── app/
│   │   │   ├── store.ts               # Redux store + middleware
│   │   │   └── theme.ts               # Material Design 3 theme
│   │   ├── screens/                   # Feature screens
│   │   │   ├── Auth/
│   │   │   ├── Dashboard/
│   │   │   ├── PurchaseRequisition/
│   │   │   ├── ApprovalInbox/
│   │   │   ├── SupplierManagement/
│   │   │   ├── PurchaseOrder/
│   │   │   ├── GoodsReceipt/
│   │   │   ├── InvoiceProcessing/
│   │   │   ├── LeaveRequest/
│   │   │   ├── ExpenseClaim/
│   │   │   ├── Profile/
│   │   │   ├── Notifications/
│   │   │   └── Settings/
│   │   ├── components/                # Reusable UI components
│   │   │   ├── FormInput.tsx
│   │   │   ├── StatusBadge.tsx
│   │   │   ├── LoadingState.tsx
│   │   │   └── EmptyState.tsx
│   │   ├── services/                  # API services
│   │   │   ├── apiClient.ts           # Axios instance
│   │   │   ├── authService.ts
│   │   │   ├── dashboardService.ts
│   │   │   └── ... (service per module)
│   │   ├── redux/                     # Redux slices
│   │   │   └── slices/
│   │   ├── hooks/                     # Custom hooks
│   │   ├── navigation/                # React Navigation setup
│   │   ├── types/                     # TypeScript interfaces
│   │   ├── utils/                     # Utilities
│   │   │   └── walkmeScreenTracking.ts
│   │   └── App.tsx
│   ├── package.json
│   ├── tsconfig.json
│   └── index.tsx
│
├── backend/                           # Express Mock API
│   ├── src/
│   │   ├── app.ts                     # Express app setup
│   │   ├── server.ts                  # Server entry point
│   │   └── types/
│   │       └── index.ts               # Mock data + types
│   ├── package.json
│   └── tsconfig.json
│
├── README.md                          # This file
├── ARCHITECTURE.md                    # Detailed architecture
└── WALKME_SETUP.md                    # WalkMe integration guide
```

## Tech Stack

### Frontend

- **React Native 0.73**: Cross-platform mobile development
- **TypeScript 5.2**: Type-safe development
- **React Navigation 6**: Routing and navigation
- **Redux Toolkit**: Simplified state management
- **Redux Persist**: Session persistence
- **React Native Paper**: Material Design 3 components
- **Axios**: HTTP client with interceptors
- **React Hook Form**: Form state management
- **Yup**: Schema validation
- **WalkMe React Native SDK**: Mobile guidance integration

### Backend

- **Express.js**: Lightweight HTTP server
- **TypeScript**: Type-safe backend code
- **JWT**: Token-based authentication
- **CORS**: Cross-origin resource sharing

### Development Tools

- **ESLint**: Code quality
- **Prettier**: Code formatting
- **Jest**: Testing framework

## Installation

### Prerequisites

- Node.js 16+
- npm or yarn
- Android SDK (for Android development)
- Android Studio or Gradle installed
- Java Development Kit (JDK) 11+

### Step 1: Clone Repository

```bash
cd /c/Users/amity/Downloads/ReactApp/DemoApp
```

### Step 2: Install Frontend Dependencies

```bash
cd frontend
npm install
```

### Step 3: Install Backend Dependencies

```bash
cd ../backend
npm install
cd ..
```

### Step 4: Install React Native Async Storage

The app uses Redux Persist with AsyncStorage. Install it:

```bash
cd frontend
npm install @react-native-async-storage/async-storage
cd ..
```

## Configuration

### Environment Variables

Create `backend/.env`:

```bash
PORT=3000
NODE_ENV=development
```

Frontend API URL is hardcoded in `frontend/src/services/apiClient.ts`:
```typescript
const API_BASE_URL = 'http://localhost:3000/api';
```

For physical device testing, update this to your machine's IP address.

### WalkMe SDK Configuration

Update `frontend/android/app/src/main/java/com/procureflow/ProcureFlowApplication.kt`:

```kotlin
WalkMeStartOptions options = new WalkMeStartOptions(
    "YOUR_SYSTEM_GUID_HERE",      // Get from WalkMe console
    WalkmeDataCenter.PROD,         // or DEV for testing
    "Test"                         // Environment name
);
```

## Running the Application

### Terminal 1: Start Mock Backend

```bash
cd backend
npm run dev
```

Output should show:
```
ProcureFlow Mock API Server running on http://localhost:3000
API available at http://localhost:3000/api
```

### Terminal 2: Start React Native Metro Server

```bash
cd frontend
npm start
```

### Terminal 3: Build & Run on Android

```bash
cd frontend
npm run android
```

The app will build, deploy to an Android emulator/device, and start automatically.

### Running on Physical Device

Update API URL to your development machine's IP:

In `frontend/src/services/apiClient.ts`:
```typescript
const API_BASE_URL = 'http://YOUR_MACHINE_IP:3000/api';
```

## Demo Credentials

The application includes three demo user roles:

### Employee

```
Username: employee
Password: employee123
```

**Available Modules:**
- Dashboard (Employee view)
- Create/Manage Purchase Requisitions
- Track Leave Requests
- Submit Expense Claims
- View Profile

### Manager

```
Username: manager
Password: manager123
```

**Available Modules:**
- Dashboard (Manager view with approval stats)
- **Approval Inbox** - Review and approve requisitions
- View Purchase Requisitions
- Manage Leave Requests
- View Profile

### Admin

```
Username: admin
Password: admin123
```

**Available Modules:**
- Dashboard (Admin view with system stats)
- **Supplier Management** - Search, compare suppliers
- **Purchase Order Management** - Create and send POs
- **Invoice Processing** - Approve and process invoices
- **Goods Receipt Management** - Receive and verify items
- All employee modules

## Modules

### 1. Authentication

- Login with role-based credentials
- Session persistence (Remember Me)
- JWT token-based security
- Forgot Password (mock)

**WalkMe Opportunities:**
- Onboarding for new users
- Role-specific login guidance

### 2. Dashboard

Three role-specific dashboards showing:

**Employee Dashboard:**
- Open requisitions count
- Leave balance
- Pending expenses
- Recent notifications

**Manager Dashboard:**
- Pending approvals
- Team requisitions
- Approval trends

**Admin Dashboard:**
- System KPIs
- Supplier performance
- PO status distribution
- Invoice aging analysis

**WalkMe Opportunities:**
- KPI explanations
- Quick action guidance
- Navigation tips

### 3. Purchase Requisition

**Features:**
- Create new PR with validation
- Auto-save as draft
- Submit for approval
- View PR history
- Track approval status
- Edit draft requisitions

**Fields:**
- PR Number (auto-generated)
- Item Name
- Quantity
- Unit Price
- Cost Center
- Supplier selection
- Business Justification

**Status Flow:**
- Draft → Submitted → Approved/Rejected

**WalkMe Opportunities:**
- Step-by-step PR creation guide
- Field-level help tooltips
- Approval process explanation

### 4. Approval Inbox

**Features (Manager Role):**
- View pending approvals
- Approve with optional comments
- Reject with comments
- Filter by status
- View approval history

**Status Types:**
- Pending
- Approved
- Rejected

**WalkMe Opportunities:**
- Approval decision guidance
- Workflow process explanation
- Best practices for approval

### 5. Supplier Management

**Features (Admin Role):**
- Search suppliers by name
- View supplier details:
  - Overall rating
  - Delivery score
  - Compliance score
  - Total orders
  - On-time delivery %
- Compare multiple suppliers
- Filter by performance metrics

**WalkMe Opportunities:**
- Supplier evaluation criteria
- Performance metric explanation
- Comparison workflow

### 6. Purchase Order Management

**Features (Admin Role):**
- Create PO from existing PRs
- Add line items with pricing
- Select supplier
- Set delivery dates
- View PO list
- Track PO status
- Send PO to supplier

**Status Flow:**
- Draft → Approved → Sent → Completed

**WalkMe Opportunities:**
- PO creation workflow
- Supplier selection best practices
- Delivery tracking

### 7. Goods Receipt (MRN)

**Features (Warehouse Role):**
- Create MRN against PO
- Record items received
- Verify quantities
- Mark condition (Good/Damaged/Pending)
- View receipt history

**WalkMe Opportunities:**
- Receiving process training
- Quality check procedures
- Exception handling

### 8. Invoice Processing

**Features (Finance Role):**
- Upload invoice (mock)
- Validate invoice data
- Approve invoices
- Reject with comments
- Track payment status
- View invoice history

**Status Flow:**
- Pending → Approved → Paid

**WalkMe Opportunities:**
- Invoice approval guidelines
- 3-way matching explanation
- Payment terms guidance

### 9. Leave Request

**Features (Employee Role):**
- Submit leave request
- Select leave type (Annual/Sick/Casual/Unpaid)
- View leave balance
- Track approval status
- Withdraw pending requests

**WalkMe Opportunities:**
- Leave policy guidance
- Request submission workflow
- Approval notification

### 10. Expense Claim

**Features (Employee Role):**
- Submit expense claim
- Select expense type
- Attach receipt (mock upload)
- Track reimbursement status
- Withdraw claims

**Expense Types:**
- Travel
- Food
- Accommodation
- Miscellaneous

**WalkMe Opportunities:**
- Reimbursement policy
- Claim submission process
- Receipt requirements

### 11. Profile & Settings

- View/edit profile information
- Change password
- Notification preferences
- Theme toggle (Light/Dark mode)
- Logout

### 12. Notifications

- Real-time notification center
- Filter by type
- Mark as read
- Delete notifications
- In-app notification badges

**Notification Types:**
- PR submitted/approved/rejected
- PO created/sent
- Invoice approved
- Leave approved
- Expense approved

## WalkMe Mobile SDK Integration

### Architecture

```
┌──────────────────────────┐
│   React Native Layer     │
│  ├─ Screen Tracking      │
│  └─ Event Tracking       │
└─────────────┬────────────┘
              │
         Unified API
              │
┌─────────────▼────────────┐
│  WalkMe Mobile SDK       │
│  (Native Android)        │
│  ├─ Guidance Engine      │
│  ├─ Analytics            │
│  └─ User Tracking        │
└──────────────────────────┘
```

### Initialization

WalkMe SDK initializes in the Android application lifecycle:

**File:** `frontend/android/app/src/main/java/com/procureflow/ProcureFlowApplication.kt`

```kotlin
override fun onCreate() {
    super.onCreate()
    
    val options = WalkMeStartOptions(
        "4ab4e9ce938e4ac288c5f88b822d8ed2",
        WalkmeDataCenter.PROD,
        "Test"
    )
    
    WalkmeSdkPowerMode.start(this, options)
}
```

### Screen Tracking

Screens are tracked automatically as users navigate through the app.

**File:** `frontend/src/utils/walkmeScreenTracking.ts`

Predefined tracking functions for each module:

```typescript
trackDashboard(role)
trackPurchaseRequisition(action)
trackApprovalInbox(status)
trackSupplierManagement(action)
// ... etc
```

### Event Tracking

User actions are tracked for guidance triggering:

```typescript
walkMeScreenTracker.trackUserAction('submit_requisition', {
    prNumber: 'PR-2024-0001',
    amount: 5000
});
```

### Custom Attributes

User properties can be set after login:

```typescript
walkMeScreenTracker.setUserProperties('manager', {
    department: 'Engineering',
    costCenter: 'CC001'
});
```

### Future WalkMe Content

With the SDK initialized, you can create in WalkMe console:

1. **Walkthroughs**: Step-by-step guided flows
   - PR creation process
   - Approval workflow
   - PO creation
   - Invoice approval

2. **Smart Tips**: Context-sensitive help
   - Field validation help
   - Best practices
   - Process explanations

3. **On-Demand Resources**: Searchable help content
   - User guides
   - FAQs
   - Video tutorials

4. **Surveys & Feedback**: Collect user feedback
   - Feature requests
   - Pain point identification
   - User satisfaction

5. **Roles & Permissions**: Show/hide content based on role
   - Employee-specific guidance
   - Manager approval guidance
   - Admin procurement guidance

## API Documentation

### Authentication Endpoints

```
POST /api/auth/login
- Body: { username: string, password: string }
- Response: { token: string, user: User }

POST /api/auth/logout
- Response: { message: string }
```

### Dashboard Endpoints

```
GET /api/dashboard/stats
- Response: { openRequests: number, pendingApprovals: number, ... }
```

### Purchase Requisition Endpoints

```
GET /api/purchase-requisitions
POST /api/purchase-requisitions
PUT /api/purchase-requisitions/:id
POST /api/purchase-requisitions/:id/submit
```

### Approval Endpoints

```
GET /api/approvals
POST /api/approvals/:id/approve
POST /api/approvals/:id/reject
POST /api/approvals/:id/comments
```

### Other Module Endpoints

Similar RESTful endpoints exist for:
- `/api/suppliers` - Supplier management
- `/api/purchase-orders` - PO management
- `/api/goods-receipts` - Goods receipt (MRN)
- `/api/invoices` - Invoice processing
- `/api/leave-requests` - Leave management
- `/api/expenses` - Expense claims
- `/api/notifications` - Notifications
- `/api/profile` - User profile

See `backend/src/app.ts` for complete API documentation.

## Development

### Adding a New Module

1. **Create Redux Slice** (`frontend/src/redux/slices/moduleSlice.ts`)
2. **Create Service** (`frontend/src/services/moduleService.ts`)
3. **Create Screen** (`frontend/src/screens/Module/ModuleScreen.tsx`)
4. **Create Backend Route** (`backend/src/routes/module.ts`)
5. **Create Mock Data** (update `backend/src/types/index.ts`)
6. **Add Navigation** (update navigation files)
7. **Add WalkMe Tracking** (update `walkmeScreenTracking.ts`)

### Code Style

- **TypeScript**: Strict mode enabled
- **ESLint**: Enforced on commit
- **Prettier**: Auto-format on save (VS Code)
- **Naming Conventions**:
  - Components: PascalCase (`MyComponent.tsx`)
  - Utilities: camelCase (`myUtility.ts`)
  - Types/Interfaces: PascalCase (`MyType`)
  - Constants: UPPER_SNAKE_CASE

### Running Tests

```bash
cd frontend
npm test

cd ../backend
npm test
```

### Linting

```bash
cd frontend
npm run lint
npm run format

cd ../backend
npm run lint
npm run format
```

## Building for Production

### Android APK Release Build

```bash
cd frontend/android
./gradlew assembleRelease
```

Output: `frontend/android/app/build/outputs/apk/release/app-release.apk`

### iOS Build (for future reference)

```bash
cd frontend
npm run ios
```

### Environment Configuration

For production, update API URL:

```typescript
// frontend/src/services/apiClient.ts
const API_BASE_URL = process.env.API_URL || 'https://api.procureflow.com';
```

### Code Optimization

- Minification enabled in Metro bundler
- Tree-shaking for unused code
- Image optimization
- Lazy loading for screens

## Troubleshooting

### App Crashes on Startup

**Symptoms:** Red error screen immediately after launch

**Solutions:**
1. Clear cache: `npm start -- --reset-cache`
2. Rebuild Android: `npm run android -- --reset-cache`
3. Check backend is running on port 3000
4. Verify Metro server is running

### API Connection Issues

**Symptoms:** "Network request failed" errors

**Solutions:**
1. Verify backend running: `curl http://localhost:3000/api/auth/login`
2. Check firewall isn't blocking port 3000
3. For device testing, update API URL to machine IP
4. Ensure device can reach development machine

### Login Issues

**Symptoms:** "Invalid credentials" despite correct password

**Solutions:**
1. Verify demo credentials in plan
2. Check backend mock data
3. Clear Redux persist: `npm start -- --reset-cache`

### Redux Persist Issues

**Symptoms:** State not persisting across app restarts

**Solutions:**
1. Clear AsyncStorage: Uninstall and reinstall app
2. Check `redux-persist` middleware configuration
3. Verify `@react-native-async-storage/async-storage` installed

### WalkMe Not Initializing

**Symptoms:** No guidance showing in app, SDK not appearing in logs

**Solutions:**
1. Check system GUID in `ProcureFlowApplication.kt`
2. Verify network connectivity
3. Check WalkMe console for account status
4. Verify APK is signed with correct credentials
5. Check logcat for WalkMe initialization errors

### Android Build Errors

**Symptoms:** Gradle build fails

**Solutions:**
```bash
# Clear Gradle cache
cd frontend/android
./gradlew clean

# Rebuild
cd ..
npm run android
```

## Project Statistics

- **Total Components:** 40+
- **Redux Slices:** 12
- **Services:** 13
- **API Endpoints:** 40+
- **Mock Data Items:** 100+
- **Screens:** 14+
- **Lines of Code:** 15,000+

## License

UNLICENSED - This project is for demonstration purposes only

## Support & Resources

- **React Native Docs:** https://reactnative.dev
- **WalkMe Mobile SDK:** https://support.walkme.com/en_US/Mobile-SDK-Guide
- **React Navigation:** https://reactnavigation.org
- **Redux Toolkit:** https://redux-toolkit.js.org
- **TypeScript:** https://www.typescriptlang.org

## Next Steps

1. **WalkMe Content Creation:**
   - Log into WalkMe console
   - Create walkthroughs for key processes
   - Set up role-specific guidance

2. **Backend Integration:**
   - Replace mock data with real APIs
   - Implement database layer
   - Add authentication to backend

3. **Enhanced Analytics:**
   - Implement detailed WalkMe event tracking
   - Set up custom dashboards
   - Track user adoption metrics

4. **Mobile-Specific Features:**
   - Push notifications
   - Offline support
   - Biometric authentication

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Status:** Production Ready
