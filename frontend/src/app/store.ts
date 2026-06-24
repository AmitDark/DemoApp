import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import authReducer from './slices/authSlice';
import dashboardReducer from './slices/dashboardSlice';
import purchaseRequisitionReducer from './slices/purchaseRequisitionSlice';
import approvalsReducer from './slices/approvalsSlice';
import suppliersReducer from './slices/suppliersSlice';
import purchaseOrderReducer from './slices/purchaseOrderSlice';
import goodsReceiptReducer from './slices/goodsReceiptSlice';
import invoiceReducer from './slices/invoiceSlice';
import leaveRequestReducer from './slices/leaveRequestSlice';
import expenseClaimReducer from './slices/expenseClaimSlice';
import profileReducer from './slices/profileSlice';
import notificationReducer from './slices/notificationSlice';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: ['auth', 'profile'],
};

const persistedAuthReducer = persistReducer(persistConfig, authReducer);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    dashboard: dashboardReducer,
    purchaseRequisition: purchaseRequisitionReducer,
    approvals: approvalsReducer,
    suppliers: suppliersReducer,
    purchaseOrder: purchaseOrderReducer,
    goodsReceipt: goodsReceiptReducer,
    invoice: invoiceReducer,
    leaveRequest: leaveRequestReducer,
    expenseClaim: expenseClaimReducer,
    profile: profileReducer,
    notification: notificationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<ReturnType = void> = ThunkAction<ReturnType, RootState, unknown, Action<string>>;
