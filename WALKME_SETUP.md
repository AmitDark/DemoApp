# WalkMe Mobile SDK Integration Guide

Complete guide for setting up and using WalkMe Mobile SDK with ProcureFlow Mobile application.

## Table of Contents

- [Overview](#overview)
- [Pre-Integration Setup](#pre-integration-setup)
- [Native Android Integration](#native-android-integration)
- [JavaScript Layer Integration](#javascript-layer-integration)
- [Screen & Event Tracking](#screen--event-tracking)
- [Creating Guidance in WalkMe Console](#creating-guidance-in-walkme-console)
- [Testing & Debugging](#testing--debugging)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)

## Overview

WalkMe Mobile SDK enables in-app guidance, analytics, and user engagement for mobile applications. In ProcureFlow, it provides:

1. **User Onboarding** - Guided walkthroughs for new users
2. **Process Guidance** - Step-by-step guidance for business workflows
3. **Contextual Help** - Smart tips and on-demand resources
4. **Analytics** - Track user adoption and engagement
5. **Surveys** - Collect user feedback and insights

### Architecture

```
ProcureFlow Mobile App
        │
        ├─── React Native Layer
        │    └─ Screen & Event Tracking
        │
        ├─── React Native Wrapper
        │    └─ WalkMe Mobile SDK integration
        │
        └─── Native Android Layer
             ├─ WalkMe SDK (Native Module)
             ├─ ProcureFlowApplication.kt (Initialization)
             └─ MainActivity.kt (Integration Point)
             
        ↓ (Network)
        
WalkMe SaaS Platform
├─ Content Console (Design guidance)
├─ Analytics Dashboard
├─ User Targeting
└─ Campaign Management
```

## Pre-Integration Setup

### 1. WalkMe Account

- Create WalkMe account at https://www.walkme.com
- Get your **System GUID** from WalkMe console
- Note your **Data Center** (PROD or DEV)
- Create an environment identifier (e.g., "Test", "Staging", "Production")

### 2. React Native Environment

Ensure following are installed:

```bash
npm install react-native          # ✓ Already installed
npm install @walkme/react-native-sdk  # Install WalkMe SDK
npm install @react-native-async-storage/async-storage  # For persist
```

### 3. Android Setup

WalkMe requires certain Android permissions and configurations.

## Native Android Integration

### File: `frontend/android/app/src/main/java/com/procureflow/ProcureFlowApplication.kt`

This file handles native WalkMe initialization:

```kotlin
package com.procureflow;

import android.app.Application;
import com.walkme.mobile.WalkmeSdkPowerMode;
import com.walkme.mobile.WalkMeStartOptions;
import com.walkme.mobile.WalkmeDataCenter;

public class ProcureFlowApplication extends Application {
    @Override
    public void onCreate() {
        super.onCreate();

        // Initialize WalkMe Mobile SDK
        try {
            WalkMeStartOptions options = new WalkMeStartOptions(
                "4ab4e9ce938e4ac288c5f88b822d8ed2",  // ← Your System GUID
                WalkmeDataCenter.PROD,                 // ← Data center
                "Test"                                 // ← Environment
            );

            WalkmeSdkPowerMode.start(this, options);

            System.out.println("[WalkMe] SDK initialized successfully");
        } catch (Exception e) {
            System.err.println("[WalkMe] Failed to initialize SDK: " + e.getMessage());
        }
    }
}
```

**Key Components:**

| Component | Description | Example |
|-----------|-------------|---------|
| System GUID | Unique identifier from WalkMe console | `4ab4e9ce938e4ac288c5f88b822d8ed2` |
| Data Center | Server region for your account | `WalkmeDataCenter.PROD` or `.DEV` |
| Environment | Internal identifier for tracking | `"Test"`, `"Staging"`, `"Production"` |

### Integration with MainActivity

Ensure `MainActivity.java` references the Application class:

```java
// In AndroidManifest.xml
<application
    android:name="com.procureflow.ProcureFlowApplication"
    ...>
</application>
```

## JavaScript Layer Integration

### File: `frontend/src/utils/walkmeScreenTracking.ts`

This utility module handles screen and event tracking:

```typescript
export class WalkMeScreenTracker {
  // Track screen views
  trackScreenView(screenName: string, screenClass: string, properties?: any)
  
  // Track user actions
  trackUserAction(actionName: string, actionDetails?: any)
  
  // Set user properties for personalization
  setUserProperties(userRole: string, attributes: any)
}

// Exported convenience functions for each module
export const trackPurchaseRequisition = (action) => { ... }
export const trackApprovalInbox = (status) => { ... }
// ... etc
```

### Screen Tracking Usage

```typescript
import { trackDashboard, trackPurchaseRequisition } from '@/utils/walkmeScreenTracking';

// In Dashboard screen
useEffect(() => {
  const user = useAppSelector(state => state.auth.user);
  trackDashboard(user?.role);
}, []);

// In PR creation flow
function onCreatePR() {
  trackPurchaseRequisition('create');
  // ... create logic
}

function onSubmitPR() {
  trackPurchaseRequisition('submit');
  // ... submit logic
}
```

### File: `frontend/src/App.tsx`

Main app initialization:

```typescript
export function App() {
  useEffect(() => {
    initializeWalkMe();
  }, []);

  const initializeWalkMe = () => {
    // Called when app starts
    // Native SDK already initialized in ProcureFlowApplication
    console.log('[WalkMe] SDK ready for tracking');
  };

  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingState />} persistor={persistor}>
        <RootNavigator />
      </PersistGate>
    </Provider>
  );
}
```

## Screen & Event Tracking

### Tracked Screens

ProcureFlow tracks the following screens for guidance creation:

#### Authentication Module

```typescript
trackLoginScreen()
// Properties: username, loginMethod
```

#### Dashboard Module

```typescript
trackDashboard('employee')  // role: employee|manager|admin
trackDashboard('manager')
trackDashboard('admin')
```

#### Procurement Module

```typescript
trackPurchaseRequisition('view')
trackPurchaseRequisition('create')
trackPurchaseRequisition('edit')
trackPurchaseRequisition('submit')

trackPurchaseOrderManagement('create')
trackPurchaseOrderManagement('approve')
trackPurchaseOrderManagement('send')
```

#### Approval Module

```typescript
trackApprovalInbox('Pending')
trackApprovalInbox('Approved')
trackApprovalInbox('Rejected')
```

#### Supplier Module

```typescript
trackSupplierManagement('search')
trackSupplierManagement('view_details')
trackSupplierManagement('compare')
```

#### Fulfillment Module

```typescript
trackGoodsReceipt('create')
trackGoodsReceipt('receive')
trackGoodsReceipt('verify')
```

#### Finance Module

```typescript
trackInvoiceProcessing('view')
trackInvoiceProcessing('approve')
trackInvoiceProcessing('reject')
trackInvoiceProcessing('pay')
```

#### HR Module

```typescript
trackLeaveRequest('submit')
trackLeaveRequest('track')
trackLeaveRequest('withdraw')

trackExpenseClaim('submit')
trackExpenseClaim('track')
trackExpenseClaim('withdraw')
```

#### User Module

```typescript
trackProfileSettings()
trackNotifications()
```

### Event Properties

When tracking screens, include relevant properties:

```typescript
// User Context
{
  userId: string;
  userRole: 'employee' | 'manager' | 'admin';
  department: string;
  costCenter: string;
}

// Business Context
{
  prNumber?: string;
  poNumber?: string;
  supplierName?: string;
  amount?: number;
  status?: string;
}

// Action Context
{
  action: string;
  timestamp: string;
  duration?: number;
  success?: boolean;
  errorMessage?: string;
}
```

### Example: Complete Tracking Flow

```typescript
// User logs in
trackLoginScreen();

// Navigates to dashboard
useEffect(() => {
  trackDashboard(user?.role);
  
  // Set user properties for guidance personalization
  walkMeScreenTracker.setUserProperties(user?.role, {
    department: user?.department,
    costCenter: user?.costCenter,
  });
}, [user?.role]);

// Creates purchase requisition
const handleCreatePR = async () => {
  trackPurchaseRequisition('create');
  
  try {
    const result = await dispatch(createPurchaseRequisition(formData));
    walkMeScreenTracker.trackUserAction('pr_created', {
      prNumber: result.payload.prNumber,
      amount: result.payload.quantity * result.payload.unitPrice,
    });
  } catch (error) {
    walkMeScreenTracker.trackUserAction('pr_creation_failed', {
      errorMessage: error.message,
    });
  }
};

// Submits for approval
const handleSubmitPR = async () => {
  trackPurchaseRequisition('submit');
  
  try {
    await dispatch(submitPurchaseRequisition(prId));
    walkMeScreenTracker.trackUserAction('pr_submitted', {
      prId,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    // Handle error
  }
};

// Manager approves
const handleApprovePR = async () => {
  trackApprovalInbox('Pending');
  walkMeScreenTracker.trackUserAction('approval_decided', {
    approvalId,
    decision: 'Approved',
    timestamp: new Date().toISOString(),
  });
};
```

## Creating Guidance in WalkMe Console

### Step 1: Access WalkMe Console

1. Log in to WalkMe at https://console.walkme.com
2. Select your account
3. Navigate to "Mobile" > "Mobile Apps"
4. Select "ProcureFlow" app

### Step 2: Create Walkthroughs

**Example: Purchase Requisition Creation Walkthrough**

1. Click "Create" > "Walkthrough"
2. Set targeting:
   - **Screen**: "PurchaseRequisition_create"
   - **Role**: "employee"
   - **Condition**: First time user
3. Add steps:
   - **Step 1**: Highlight "Create PR" button
     - Content: "Click here to create a new purchase requisition"
   - **Step 2**: Highlight item name field
     - Content: "Enter the item you need to purchase"
   - **Step 3**: Highlight quantity field
     - Content: "Specify the quantity needed"
   - **Step 4**: Highlight supplier field
     - Content: "Select your preferred supplier"
   - **Step 5**: Highlight justification field
     - Content: "Explain why this purchase is needed"
   - **Step 6**: Highlight submit button
     - Content: "Click Submit to send for approval"
4. Publish

### Step 3: Create Smart Tips

**Example: Supplier Rating Explanation**

1. Click "Create" > "Smart Tip"
2. Set targeting:
   - **Screen**: "SupplierManagement"
   - **Element**: Supplier Rating badge
3. Add content:
   - **Title**: "What is Supplier Rating?"
   - **Body**: "Rating combines delivery performance, compliance, and quality metrics. Higher ratings indicate more reliable suppliers."
   - **Actions**: Link to supplier guidelines
4. Publish

### Step 4: Create Surveys

**Example: Procurement Process Feedback**

1. Click "Create" > "Survey"
2. Add questions:
   - "How easy was the purchase requisition process?" (Scale 1-5)
   - "What was most confusing?" (Open-ended)
   - "Would you like training?" (Yes/No)
3. Set frequency: Every 10th interaction
4. Publish

### Step 5: Create On-Demand Resources

**Example: Help Center**

1. Click "Create" > "Resource"
2. Add sections:
   - Purchase Requisition Process
   - Approval Workflow
   - Supplier Management
   - Invoice Processing
3. Add articles, videos, documents
4. Publish

### Step 6: Analytics & Reports

Monitor:

1. **Adoption Metrics**:
   - Walkthrough completion rate
   - Tip views vs. interactions
   - Feature usage by role

2. **User Engagement**:
   - Time spent per screen
   - Funnel analysis (drop-off points)
   - Feature adoption curve

3. **ROI Metrics**:
   - Support ticket reduction
   - Process efficiency gains
   - User satisfaction

## Testing & Debugging

### Enable Debug Logging

Add to `ProcureFlowApplication.kt`:

```kotlin
if (BuildConfig.DEBUG) {
    WalkmeSdk.setDebugMode(true);
}
```

### Check Logcat

Monitor WalkMe SDK logs:

```bash
adb logcat | grep -i walkme
```

Output examples:

```
[WalkMe] SDK initialized successfully
[WalkMe] Screen tracked: Dashboard
[WalkMe] User action tracked: pr_created
[WalkMe] Connecting to WalkMe servers...
```

### Test Tracking

After building and deploying:

1. **Monitor Console**: Open WalkMe analytics in real-time
2. **Verify Screens**: Navigate through app, check screen tracking
3. **Verify Events**: Perform actions, check event tracking
4. **Check Properties**: Verify user and context properties

### Debugging Tools

Use Chrome DevTools for React Native:

```bash
npm start
# Press 'd' to open DevTools
```

Monitor network requests to WalkMe API:

```
POST https://analytics.walkme.com/analytics
POST https://api.walkme.com/mobile/...
```

## Best Practices

### 1. Comprehensive Screen Tracking

Track every meaningful screen:

✅ **Good**:
```typescript
useEffect(() => {
  trackPurchaseRequisition('create');
  walkMeScreenTracker.setUserProperties(user.role, {
    prNumber: pr?.prNumber,
    amount: pr?.totalAmount,
  });
}, [pr, user]);
```

❌ **Bad**:
```typescript
// No tracking at all
```

### 2. Meaningful Event Names

Use clear, descriptive event names:

✅ **Good**:
```typescript
trackUserAction('pr_submitted_for_approval', {
  prNumber: 'PR-2024-0001',
  amount: 5000,
  approvers: ['manager1', 'manager2'],
});
```

❌ **Bad**:
```typescript
trackUserAction('action', { data: 'something' });
```

### 3. Property Context

Include sufficient context:

✅ **Good**:
```typescript
walkMeScreenTracker.setUserProperties(user.role, {
  userId: user.id,
  department: user.department,
  costCenter: user.costCenter,
  isFirstTime: isNewUser,
  loginMethod: 'password',
});
```

❌ **Bad**:
```typescript
walkMeScreenTracker.setUserProperties(user.role, {});
```

### 4. Error Handling

Track both success and failure:

✅ **Good**:
```typescript
try {
  const result = await submitPR();
  trackUserAction('pr_submitted_success', {
    prNumber: result.prNumber,
    duration: Date.now() - startTime,
  });
} catch (error) {
  trackUserAction('pr_submission_failed', {
    errorType: error.name,
    errorMessage: error.message,
  });
}
```

### 5. Role-Based Targeting

Create different guidance for different roles:

✅ **Good**:
```typescript
if (user?.role === 'manager') {
  trackApprovalInbox('view');
} else if (user?.role === 'admin') {
  trackSupplierManagement('search');
}
```

### 6. Performance Monitoring

Track key performance metrics:

✅ **Good**:
```typescript
trackUserAction('pr_creation_time', {
  duration: endTime - startTime, // milliseconds
  stepCount: 6,
});
```

## Troubleshooting

### WalkMe Not Initializing

**Problem**: SDK not appearing in logs, no guidance showing

**Solutions**:

1. **Verify System GUID**:
   ```kotlin
   // Check console for correct GUID
   WalkMeStartOptions options = new WalkMeStartOptions(
       "4ab4e9ce938e4ac288c5f88b822d8ed2",  // ← Verify this
   ```

2. **Check Network**:
   ```bash
   # Verify device can reach WalkMe servers
   adb shell ping analytics.walkme.com
   ```

3. **Check Permissions**:
   ```xml
   <!-- AndroidManifest.xml -->
   <uses-permission android:name="android.permission.INTERNET" />
   <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />
   ```

4. **Check logcat**:
   ```bash
   adb logcat | grep -i walkme
   ```

### Screen Tracking Not Working

**Problem**: Screens tracked but not appearing in analytics

**Solutions**:

1. **Verify tracking calls**:
   ```typescript
   console.log('[WalkMe] Tracking:', screenName);
   ```

2. **Check properties**:
   ```typescript
   // Properties must be serializable
   const properties = {
     screenName: 'Dashboard',
     timestamp: new Date().toISOString(),
     // ❌ Avoid: Functions, circular refs
   };
   ```

3. **Verify SDK started**:
   ```bash
   adb logcat | grep "SDK initialized"
   ```

### Analytics Not Updating

**Problem**: Console shows no data, but app is tracking

**Solutions**:

1. **Wait for sync**: Analytics updates every 5-10 minutes
2. **Check filters**: Verify date range and account filters
3. **Verify environment**: Check you're viewing correct environment
4. **Force sync**:
   ```bash
   # Restart app
   adb shell am force-stop com.procureflow
   adb shell am start -n com.procureflow/.MainActivity
   ```

### Guidance Not Showing

**Problem**: Guidance created but not appearing in app

**Solutions**:

1. **Check targeting**:
   - Verify screen name matches exact tracking name
   - Check user role filters
   - Verify date/time filters

2. **Check conditions**:
   ```walkme
   Screen: "PurchaseRequisition_create"  // ← Must match exactly
   Role: "employee"
   Frequency: "First time" or "Every time"
   ```

3. **Test with browser extension**:
   - Install WalkMe Admin Extension
   - Enable preview mode
   - View guidance as it would appear

4. **Check app version**:
   - Guidance targets specific app versions
   - Verify targeting includes current version

---

## Additional Resources

- **WalkMe Mobile SDK Docs**: https://support.walkme.com/hc/en-us/articles/mobile-sdk
- **WalkMe API Reference**: https://support.walkme.com/hc/en-us/articles/api
- **ProcureFlow Architecture**: See `ARCHITECTURE.md`
- **React Native Integration**: See `README.md`

---

**Version**: 1.0.0
**Last Updated**: 2024
**Status**: Production Ready
