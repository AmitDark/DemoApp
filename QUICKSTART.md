# ProcureFlow Mobile - Quick Start Guide

Get the application up and running in 10 minutes.

## Prerequisites

- Node.js 16+
- Android SDK
- Java Development Kit (JDK) 11+
- npm or yarn

## Installation (5 minutes)

### Step 1: Install Dependencies

```bash
# Frontend
cd frontend
npm install
cd ..

# Backend
cd backend
npm install
cd ..
```

### Step 2: Install Additional Packages

```bash
cd frontend
npm install @react-native-async-storage/async-storage
cd ..
```

## Running the Application (3 minutes)

Open three terminal windows:

### Terminal 1: Start Backend API Server

```bash
cd backend
npm run dev
```

**Expected Output:**
```
ProcureFlow Mock API Server running on http://localhost:3000
API available at http://localhost:3000/api
```

### Terminal 2: Start React Native Metro Server

```bash
cd frontend
npm start
```

**Expected Output:**
```
Welcome to Metro bundler...
To reload the app press r
To open developer menu press d
```

### Terminal 3: Build & Run on Android

```bash
cd frontend
npm run android
```

**Expected Output:**
```
BUILD SUCCESSFUL
Starting app on emulator/device...
```

## Login to the App

The application is now running! Use these demo credentials:

### Option 1: Employee View
- **Username:** `employee`
- **Password:** `employee123`

**Available Features:**
- Dashboard with open requisitions
- Create and manage purchase requisitions
- Submit leave requests
- Submit expense claims
- View profile

### Option 2: Manager View
- **Username:** `manager`
- **Password:** `manager123`

**Available Features:**
- Dashboard with approval stats
- View and approve purchase requisitions
- Add comments to approvals
- All employee features

### Option 3: Admin View
- **Username:** `admin`
- **Password:** `admin123`

**Available Features:**
- Complete system dashboard
- Manage suppliers and search
- Create purchase orders
- Process invoices
- All features

## Project Structure

```
ProcureFlow/
├── frontend/                # React Native App
│   ├── src/
│   │   ├── screens/        # UI Screens (13+ modules)
│   │   ├── components/     # Reusable components
│   │   ├── services/       # API services
│   │   ├── redux/          # State management
│   │   ├── navigation/     # Routing
│   │   └── App.tsx         # Entry point
│   ├── package.json
│   └── index.tsx
│
├── backend/                # Express Mock Server
│   ├── src/
│   │   ├── app.ts          # Express server
│   │   ├── types/          # Mock data
│   │   └── server.ts       # Entry point
│   └── package.json
│
├── README.md              # Full documentation
├── ARCHITECTURE.md        # Architecture details
└── WALKME_SETUP.md        # WalkMe integration guide
```

## Available Modules

1. **Authentication** - Login with role-based credentials
2. **Dashboard** - Role-specific KPI overview
3. **Purchase Requisition** - Create and manage PRs
4. **Approval Inbox** - Approve/reject requisitions (Manager)
5. **Supplier Management** - Search and compare suppliers (Admin)
6. **Purchase Orders** - Create and send POs (Admin)
7. **Goods Receipt** - Track received items
8. **Invoice Processing** - Approve invoices (Admin)
9. **Leave Request** - Submit and track leave
10. **Expense Claim** - Submit and track expenses
11. **Profile** - View and edit profile
12. **Notifications** - Notification center
13. **Settings** - App settings and logout

## API Endpoints

All endpoints are prefixed with `http://localhost:3000/api`

### Key Endpoints

- `POST /auth/login` - Authenticate user
- `GET /dashboard/stats` - Dashboard statistics
- `GET /purchase-requisitions` - List PRs
- `POST /purchase-requisitions` - Create PR
- `GET /approvals` - List approvals
- `POST /approvals/:id/approve` - Approve PR
- `GET /suppliers` - List suppliers
- `GET /purchase-orders` - List POs
- `POST /purchase-orders` - Create PO
- `GET /invoices` - List invoices
- `POST /invoices/:id/approve` - Approve invoice
- `GET /notifications` - List notifications

See `README.md` for full API documentation.

## WalkMe Mobile SDK

WalkMe SDK is configured and ready for guidance creation.

### Current Configuration

- **System GUID:** `4ab4e9ce938e4ac288c5f88b822d8ed2`
- **Data Center:** PROD
- **Environment:** Test

### Screen Tracking

All screens are automatically tracked for WalkMe. Example tracked screens:

- Login
- Dashboard (role-specific)
- PurchaseRequisition_create/edit/submit
- ApprovalInbox_Pending/Approved
- SupplierManagement_search/compare
- And more...

### Next Steps with WalkMe

1. Log into WalkMe console at https://console.walkme.com
2. Create walkthroughs for procurement workflows
3. Add smart tips for complex processes
4. Create surveys for user feedback
5. Monitor adoption metrics

See `WALKME_SETUP.md` for detailed integration guide.

## Common Tasks

### Add a New Feature

1. Create Redux slice: `frontend/src/redux/slices/featureSlice.ts`
2. Create service: `frontend/src/services/featureService.ts`
3. Create screen: `frontend/src/screens/Feature/FeatureScreen.tsx`
4. Add route to navigation
5. Add backend endpoint: `backend/src/app.ts`
6. Add WalkMe tracking

### Run Tests

```bash
cd frontend
npm test

cd ../backend
npm test
```

### Build for Production

```bash
cd frontend
npm run build:android
```

Output: `android/app/build/outputs/apk/release/app-release.apk`

### Lint Code

```bash
npm run lint
npm run format
```

### Clear Cache

```bash
npm start -- --reset-cache
```

## Troubleshooting

### App Won't Start

```bash
# Clear cache
npm start -- --reset-cache

# Rebuild Android
npm run android -- --reset-cache
```

### Can't Connect to Backend

```bash
# Check backend is running
curl http://localhost:3000/api/auth/login

# For device testing, update API URL to machine IP
# frontend/src/services/apiClient.ts
```

### Redux State Not Persisting

```bash
# Uninstall and reinstall app
adb uninstall com.procureflow
npm run android
```

### WalkMe Not Showing

Check logcat for initialization:
```bash
adb logcat | grep -i walkme
```

## Key Files to Know

- **App Entry:** `frontend/src/App.tsx`
- **Store Setup:** `frontend/src/app/store.ts`
- **Navigation:** `frontend/src/navigation/RootNavigator.tsx`
- **API Client:** `frontend/src/services/apiClient.ts`
- **Backend Server:** `backend/src/app.ts`
- **WalkMe Tracking:** `frontend/src/utils/walkmeScreenTracking.ts`
- **Android WalkMe Init:** `frontend/android/app/src/main/java/com/procureflow/ProcureFlowApplication.kt`

## Development Workflow

```
1. Make code changes
   ↓
2. Metro bundler auto-refreshes (press 'r' to reload)
   ↓
3. Test on emulator/device
   ↓
4. Check Redux state (React Native DevTools)
   ↓
5. Monitor network (Network tab in DevTools)
   ↓
6. Commit changes
```

## React Native DevTools

Open in app:
- Press `d` key to open DevTools menu
- Select "Debug remote JS" to use Chrome DevTools
- View Redux state and dispatch actions
- Monitor network requests
- View console logs

## Next Steps

1. **Explore the Code**: Browse the project structure and understand the architecture
2. **Create WalkMe Content**: Build walkthroughs for key processes
3. **Customize UI**: Update colors, fonts, and branding
4. **Connect Real Backend**: Replace mock API with actual services
5. **Deploy to Production**: Build signed APK for Play Store

## Resources

- **Full README:** `README.md` - Comprehensive project documentation
- **Architecture Guide:** `ARCHITECTURE.md` - System design and patterns
- **WalkMe Integration:** `WALKME_SETUP.md` - WalkMe Mobile SDK setup
- **React Native Docs:** https://reactnative.dev
- **Redux Toolkit:** https://redux-toolkit.js.org
- **WalkMe Mobile SDK:** https://support.walkme.com/mobile-sdk

## Support

For issues or questions:
1. Check the README.md troubleshooting section
2. Review ARCHITECTURE.md for design patterns
3. Check logcat for Android errors
4. Inspect network requests in DevTools

---

**Version:** 1.0.0  
**Last Updated:** 2024  
**Ready for Demo:** ✅ Yes
