# ProcureFlow Mobile - Architecture Documentation

## System Architecture

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                      ProcureFlow Mobile App                      │
│                    (React Native + TypeScript)                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Presentation Layer                                       │   │
│  │ ├─ Screens (13+ feature screens)                         │   │
│  │ ├─ Components (40+ reusable components)                  │   │
│  │ ├─ Navigation (React Navigation v6)                      │   │
│  │ └─ Material Design 3 UI (React Native Paper)            │   │
│  └──────────────────────────────────────────────────────────┘   │
│                              │                                    │
│  ┌──────────────────────────┼──────────────────────────────┐   │
│  │ State Management Layer   │                              │   │
│  │ (Redux Toolkit)          ▼                              │   │
│  │ ├─ 12 feature slices                                    │   │
│  │ ├─ Async thunks for API calls                           │   │
│  │ ├─ Redux Persist (AsyncStorage)                         │   │
│  │ └─ Thunk middleware                                     │   │
│  └──────────────────────────┼──────────────────────────────┘   │
│                              │                                    │
│  ┌──────────────────────────┼──────────────────────────────┐   │
│  │ Business Logic Layer     │                              │   │
│  │                          ▼                              │   │
│  │ ├─ Services (13 API services)                           │   │
│  │ ├─ Custom Hooks (useAuth, useUser, etc.)                │   │
│  │ └─ Utilities (validation, formatting, tracking)         │   │
│  └──────────────────────────┼──────────────────────────────┘   │
│                              │                                    │
│  ┌──────────────────────────┼──────────────────────────────┐   │
│  │ API Integration Layer    │                              │   │
│  │ (Axios)                  ▼                              │   │
│  │ ├─ Request interceptors (JWT token injection)           │   │
│  │ ├─ Response interceptors (error handling)               │   │
│  │ ├─ Error handling middleware                            │   │
│  │ └─ Base URL configuration                               │   │
│  └──────────────────────────┼──────────────────────────────┘   │
│                              │                                    │
│  ┌──────────────────────────┼──────────────────────────────┐   │
│  │ Native Integration Layer │                              │   │
│  │                          ▼                              │   │
│  │ ├─ WalkMe Mobile SDK (Native Module)                    │   │
│  │ ├─ Screen Tracking Utility                              │   │
│  │ ├─ AsyncStorage Bridge                                  │   │
│  │ └─ Native Permissions                                   │   │
│  └──────────────────────────┼──────────────────────────────┘   │
│                              │                                    │
└──────────────────────────────┼────────────────────────────────────┘
                               │ HTTP/REST (Axios)
                ┌──────────────┴──────────────┐
                │                             │
        ┌───────▼─────────┐          ┌────────▼───────┐
        │ Backend API     │          │  WalkMe        │
        │ (Express)       │          │  Mobile SDK    │
        │ Port: 3000      │          │  (Native)      │
        │                 │          │                │
        │ ├─ Auth Routes  │          │ ├─ Guidance    │
        │ ├─ 40+ API      │          │ ├─ Analytics   │
        │ │   Endpoints   │          │ └─ Tracking    │
        │ ├─ JWT Auth     │          │                │
        │ └─ Mock Data    │          └────────────────┘
        │                 │
        └─────────────────┘
```

## Layer Details

### 1. Presentation Layer

**Responsibility**: Render UI and handle user interactions

**Key Files**:
- `frontend/src/screens/*/` - Feature screens
- `frontend/src/components/` - Reusable UI components
- `frontend/src/navigation/` - Navigation configuration

**Architecture Pattern**: Screen container pattern

```typescript
// Screen Component Structure
export function MyScreen() {
  // 1. Redux hooks
  const dispatch = useAppDispatch();
  const data = useAppSelector(state => state.module.data);
  
  // 2. Local state
  const [localState, setLocalState] = useState();
  
  // 3. Side effects
  useEffect(() => {
    dispatch(fetchData());
  }, []);
  
  // 4. Render
  return <View>...</View>;
}
```

**Components**:
- **Smart Components**: Connected to Redux, handle data fetching
- **Dumb Components**: Pure components for reusability
- **Layout Components**: AppBar, BottomNav, DrawerMenu

### 2. State Management Layer

**Responsibility**: Centralized state management

**Architecture Pattern**: Redux Toolkit with features

**Key Concepts**:

```
Action → Reducer → Store → Component
  │        │         │         │
  └────────┴─────────┴─────────┘
       (Redux Flow)
```

**Redux Structure**:

```typescript
// Slice (combined reducer + actions)
authSlice.ts
├─ initialState
├─ reducers (synchronous)
│  ├─ setRememberMe
│  └─ clearError
└─ extraReducers (async)
   ├─ login.pending/fulfilled/rejected
   └─ logout.fulfilled

// Store Configuration
store.ts
├─ Combine all slices
├─ Configure middleware (thunk)
├─ Set up persist config
└─ Export typed hooks
```

**Async Data Flow**:

```
User Action
    │
    ▼
dispatch(asyncThunk(data))
    │
    ├─→ Thunk interceptor
    ├─→ API call (Axios)
    ├─→ Handle response/error
    │
    ▼
extraReducer processes result
    │
    ▼
State updates
    │
    ▼
Component re-renders (via selector)
```

**Slices**:
- `authSlice`: User authentication, session
- `dashboardSlice`: Dashboard statistics
- `purchaseRequisitionSlice`: PR management
- `approvalsSlice`: Approval workflows
- `suppliersSlice`: Supplier data
- `purchaseOrderSlice`: PO management
- `goodsReceiptSlice`: MRN/GR tracking
- `invoiceSlice`: Invoice management
- `leaveRequestSlice`: Leave requests
- `expenseClaimSlice`: Expense claims
- `profileSlice`: User profile
- `notificationSlice`: Notifications

### 3. Business Logic Layer

**Responsibility**: Application logic and data transformation

**Services Pattern**:

```typescript
class ServiceClass {
  // Abstraction over API calls
  async getAll(): Promise<Entity[]>
  async getById(id: string): Promise<Entity>
  async create(data): Promise<Entity>
  async update(id, data): Promise<Entity>
  async delete(id): Promise<void>
  
  // Domain-specific methods
  async submit(id): Promise<Entity>
  async approve(id, comment): Promise<Entity>
  async search(query): Promise<Entity[]>
}
```

**Custom Hooks**:

```typescript
// Hook for authenticated state
export function useAuth() {
  const auth = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
  return { auth, dispatch };
}

// Hook for role checking
export function useIsAdmin() {
  const user = useAppSelector(state => state.auth.user);
  return user?.role === 'admin';
}
```

**Utilities**:

- `walkmeScreenTracking.ts`: WalkMe event tracking
- Form validators: Yup schemas
- Formatters: Date, currency, status
- Error handlers: Centralized error mapping

### 4. API Integration Layer

**Responsibility**: HTTP communication with backend

**Architecture Pattern**: HTTP Client with interceptors

```typescript
// API Client (Axios instance)
class APIClient {
  private client: AxiosInstance;
  
  constructor() {
    this.setupInterceptors();
  }
  
  private setupInterceptors() {
    // Request: Add JWT token
    client.interceptors.request.use(config => {
      const token = store.getState().auth.token;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });
    
    // Response: Handle errors
    client.interceptors.response.use(
      response => response,
      error => {
        if (error.response?.status === 401) {
          // Handle token expiration
        }
        return Promise.reject(error);
      }
    );
  }
}
```

**Request/Response Flow**:

```
Component
    │
    ▼
Service method
    │
    ▼
API Client (Axios)
    │
    ├─→ Request interceptor (add token)
    ├─→ Network request
    ├─→ Response interceptor (error handling)
    │
    ▼
Promise (Success/Error)
    │
    ▼
Service returns data
    │
    ▼
Redux thunk processes
    │
    ▼
State updates
    │
    ▼
Component re-renders
```

### 5. Native Integration Layer

**Responsibility**: Bridge between React Native and native Android code

**WalkMe SDK Integration**:

```
React Native App
        │
        ▼
walkmeScreenTracking.ts (JS utility)
        │
        ├─ Screen tracking calls
        ├─ Event tracking calls
        └─ User property setting
        │
        ▼
WalkMe React Native SDK (Bridge)
        │
        ├─ Native module interface
        └─ Communication bridge
        │
        ▼
Native Android Code
        │
        ├─ ProcureFlowApplication.kt (Initialize)
        ├─ MainActivity.kt (Integration)
        └─ WalkMe SDK (Native Module)
```

## Data Flow Examples

### Authentication Flow

```
1. User enters credentials on LoginScreen
                │
2. Calls form.handleSubmit(onSubmit)
                │
3. dispatch(login({ username, password }))
                │
4. Redux Thunk: login async thunk
                │
5. Calls authService.login(username, password)
                │
6. Axios makes POST /api/auth/login
                │
7. Request interceptor adds Bearer token (if exists)
                │
8. Backend validates, returns { token, user }
                │
9. Response interceptor processes response
                │
10. Redux extraReducer: login.fulfilled
                │
11. Updates state:
    - auth.user = response.user
    - auth.token = response.token
    - auth.isLoading = false
                │
12. Redux Persist saves to AsyncStorage
                │
13. Component selector detects change
                │
14. Navigation switches to App stack
                │
15. RootNavigator renders Dashboard
```

### Purchase Requisition Creation

```
1. User navigates to PurchaseRequisition screen
   └─ trackPurchaseRequisition('create')
                │
2. User fills form (React Hook Form)
                │
3. Form validation (Yup schema)
                │
4. User clicks Submit
   └─ trackUserAction('pr_submitted')
                │
5. dispatch(createPurchaseRequisition(formData))
                │
6. Redux Thunk: createPurchaseRequisition
                │
7. Calls purchaseRequisitionService.create(data)
                │
8. Axios POST /api/purchase-requisitions
   ├─ Request interceptor adds auth header
   ├─ Backend validates and saves
   └─ Returns created PR with ID
                │
9. Response interceptor processes
                │
10. Redux extraReducer: createPurchaseRequisition.fulfilled
                │
11. Updates state:
    - purchaseRequisition.items.push(newPR)
    - purchaseRequisition.isLoading = false
                │
12. Redux Persist saves to AsyncStorage
                │
13. Component selector detects array change
                │
14. Component re-renders with new PR
                │
15. Navigation shows success message
                │
16. Optional: Navigate to PR detail screen
```

### Approval Workflow

```
Manager opens ApprovalInbox
        │
        ▼
trackApprovalInbox('Pending')
        │
        ▼
dispatch(fetchApprovals())
        │
        ├─ approvalsService.getAll()
        ├─ GET /api/approvals
        ├─ Returns array of Approval objects
        │
        ▼
Redux state updated:
    approvals.items = [...]
    approvals.isLoading = false
        │
        ▼
Component renders approval list with:
    - Requester name
    - PR details
    - Amount
    - Status
    - Approve/Reject buttons
        │
        ▼
Manager clicks "Approve" on specific approval
        │
        ├─ trackUserAction('approval_decided', {...})
        │
        ├─ dispatch(approveApproval(approvalId, comment))
        │
        ├─ approvalsService.approve(id, comment)
        ├─ POST /api/approvals/:id/approve
        │
        ▼
Response returns updated Approval with status='Approved'
        │
        ▼
Redux extraReducer updates:
    - Find approval in array
    - Update status
    - Update with new timestamp
        │
        ▼
Component re-renders:
    - Approval moves from Pending to Approved
    - StatusBadge color changes
    - Action buttons disabled
```

## Type System

**TypeScript Strictness**: Enabled globally

```typescript
// Base types (frontend/src/types/index.ts)
type UserRole = 'employee' | 'manager' | 'admin';

interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  department: string;
  costCenter: string;
}

interface PurchaseRequisition {
  id: string;
  prNumber: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  costCenter: string;
  supplier: string;
  businessJustification: string;
  status: 'Draft' | 'Submitted' | 'Approved' | 'Rejected';
  createdBy: string;
  createdDate: string;
  updatedDate: string;
}

// Usage in components
import { User, PurchaseRequisition } from '@types';

export function UserCard({ user }: { user: User }) {
  return <View>...</View>;
}
```

## Error Handling Strategy

**Multi-Layer Error Handling**:

```
Level 1: Service Layer
    └─ Try/catch API calls
    └─ Return error response

Level 2: Redux Thunk
    └─ Handle rejectWithValue
    └─ Set state.error

Level 3: Component Layer
    └─ Check state.error
    └─ Display error UI

Level 4: Global Error Handler
    └─ Catch unhandled errors
    └─ Show toast notification
```

**Example**:

```typescript
// Service
try {
  const response = await apiClient.post('/login', data);
  return response.data;
} catch (error) {
  throw new Error(error.response?.data?.message || 'Login failed');
}

// Redux Thunk
try {
  return await authService.login(username, password);
} catch (error) {
  return rejectWithValue(error.message);
}

// Component
function LoginScreen() {
  const { error } = useAppSelector(state => state.auth);
  
  return (
    <>
      {error && <ErrorBanner message={error} />}
      ...
    </>
  );
}
```

## Performance Optimizations

### 1. Redux Selectors

```typescript
// ❌ Bad: Creates new object every render
const data = useAppSelector(state => ({
  user: state.auth.user,
  items: state.module.items,
}));

// ✅ Good: Memoized, only re-renders on actual change
const user = useAppSelector(state => state.auth.user);
const items = useAppSelector(state => state.module.items);
```

### 2. Lazy Loading

```typescript
// Screens loaded on demand
const DashboardScreen = lazy(() => 
  import('./screens/Dashboard/DashboardScreen')
);

<Suspense fallback={<LoadingState />}>
  <DashboardScreen />
</Suspense>
```

### 3. Memoization

```typescript
// Prevent unnecessary re-renders
const ItemCard = memo(({ item, onPress }) => (
  <Card onPress={onPress}>
    <Card.Content>{item.name}</Card.Content>
  </Card>
));
```

### 4. Redux Thunk Batching

```typescript
// Batch multiple updates
dispatch(fetchDashboardStats());
dispatch(fetchNotifications());
dispatch(fetchRecentActivity());
// All resolve before component re-render
```

## Security Considerations

### 1. JWT Token Management

```typescript
// Token stored in Redux (not localStorage)
// Sent via Authorization header in interceptor
// Expires after 24 hours (server-side)
```

### 2. HTTPS in Production

```bash
# Update API URL for HTTPS
const API_BASE_URL = process.env.API_URL || 'https://api.procureflow.com';
```

### 3. Input Validation

```typescript
// Yup schema validation before submission
const schema = yup.object({
  username: yup.string().required(),
  password: yup.string().min(8).required(),
});
```

### 4. Error Message Sanitization

```typescript
// Don't expose sensitive info
❌ "Invalid password"
✅ "Invalid username or password"
```

## Testing Strategy

### Unit Tests

```typescript
// Redux reducer test
it('should handle login.fulfilled', () => {
  const action = { payload: { user, token } };
  const newState = authReducer(initialState, action);
  expect(newState.user).toEqual(user);
});
```

### Integration Tests

```typescript
// Service test with mock API
it('should fetch all suppliers', async () => {
  const suppliers = await suppliersService.getAll();
  expect(suppliers).toHaveLength(20);
});
```

### E2E Tests

```typescript
// Flow test
it('should complete purchase requisition flow', async () => {
  // 1. Login
  // 2. Navigate to PR
  // 3. Create PR
  // 4. Submit PR
  // 5. Verify success
});
```

## Deployment Pipeline

```
1. Code Commit
    │
    ▼
2. Git Hooks (ESLint, Prettier)
    │
    ▼
3. CI/CD Pipeline
    ├─ Run tests
    ├─ Type check
    ├─ Lint
    └─ Build
    │
    ▼
4. Build APK
    ├─ Generate signing key
    ├─ Run gradle assembleRelease
    └─ Output: app-release.apk
    │
    ▼
5. Test Deployment
    ├─ Install on test device
    └─ Smoke tests
    │
    ▼
6. Deploy to Production
    └─ Upload to Google Play Store
```

---

**Architecture Version**: 1.0.0
**Last Updated**: 2024
**Status**: Production Ready
