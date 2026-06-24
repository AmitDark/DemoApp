import { v4 as uuidv4 } from 'uuid';
import {
  User,
  PurchaseRequisition,
  Approval,
  Supplier,
  PurchaseOrder,
  GoodsReceipt,
  Invoice,
  LeaveRequest,
  ExpenseClaim,
  Notification,
} from '../types';

export const mockUsers: Record<string, { user: User; password: string }> = {
  employee: {
    password: 'employee123',
    user: {
      id: 'emp-001',
      username: 'employee',
      email: 'employee@procureflow.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'employee',
      department: 'Engineering',
      costCenter: 'CC001',
    },
  },
  manager: {
    password: 'manager123',
    user: {
      id: 'mgr-001',
      username: 'manager',
      email: 'manager@procureflow.com',
      firstName: 'Jane',
      lastName: 'Smith',
      role: 'manager',
      department: 'Engineering',
      costCenter: 'CC001',
    },
  },
  admin: {
    password: 'admin123',
    user: {
      id: 'adm-001',
      username: 'admin',
      email: 'admin@procureflow.com',
      firstName: 'Bob',
      lastName: 'Johnson',
      role: 'admin',
      department: 'Procurement',
      costCenter: 'CC000',
    },
  },
};

export const mockSuppliers: Supplier[] = Array.from({ length: 20 }, (_, i) => ({
  id: `sup-${String(i + 1).padStart(3, '0')}`,
  name: `Supplier ${i + 1}`,
  rating: 3.5 + Math.random() * 1.5,
  deliveryScore: 75 + Math.random() * 25,
  complianceScore: 80 + Math.random() * 20,
  totalOrders: 50 + Math.floor(Math.random() * 200),
  onTimeDelivery: 75 + Math.floor(Math.random() * 25),
  email: `supplier${i + 1}@vendors.com`,
  phone: `+1-${Math.floor(Math.random() * 9000000000 + 1000000000)}`,
  address: `${i + 1} Business Lane, Commerce City, ST 12345`,
}));

export const mockPurchaseRequisitions: PurchaseRequisition[] = Array.from({ length: 20 }, (_, i) => ({
  id: `pr-${String(i + 1).padStart(3, '0')}`,
  prNumber: `PR-2024-${String(i + 1).padStart(4, '0')}`,
  itemName: `Item ${i + 1}`,
  quantity: 10 + Math.floor(Math.random() * 100),
  unitPrice: 50 + Math.floor(Math.random() * 500),
  costCenter: `CC00${Math.floor(Math.random() * 5)}`,
  supplier: mockSuppliers[Math.floor(Math.random() * mockSuppliers.length)].name,
  businessJustification: `Business justification for item ${i + 1}`,
  status: ['Draft', 'Submitted', 'Approved', 'Rejected'][Math.floor(Math.random() * 4)] as any,
  createdBy: 'emp-001',
  createdDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  updatedDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
}));

export const mockApprovals: Approval[] = Array.from({ length: 15 }, (_, i) => ({
  id: `app-${String(i + 1).padStart(3, '0')}`,
  prId: mockPurchaseRequisitions[i % mockPurchaseRequisitions.length].id,
  prNumber: mockPurchaseRequisitions[i % mockPurchaseRequisitions.length].prNumber,
  requesterName: 'John Doe',
  amount: 1000 + Math.floor(Math.random() * 50000),
  description: `Item ${i + 1} purchase request`,
  status: ['Pending', 'Approved', 'Rejected'][Math.floor(Math.random() * 3)] as any,
  createdDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  comments: [],
  itemName: `Item ${i + 1}`,
}));

export const mockPurchaseOrders: PurchaseOrder[] = Array.from({ length: 20 }, (_, i) => ({
  id: `po-${String(i + 1).padStart(3, '0')}`,
  poNumber: `PO-2024-${String(i + 1).padStart(5, '0')}`,
  supplierId: mockSuppliers[i % mockSuppliers.length].id,
  supplierName: mockSuppliers[i % mockSuppliers.length].name,
  items: [
    {
      id: uuidv4(),
      description: `Item ${i + 1}`,
      quantity: 10,
      unitPrice: 100,
      lineTotal: 1000,
    },
  ],
  totalAmount: 1000 + Math.floor(Math.random() * 50000),
  status: ['Draft', 'Approved', 'Sent', 'Completed'][Math.floor(Math.random() * 4)] as any,
  createdDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  estimatedDelivery: new Date(2024, Math.floor(Math.random() * 12) + 1, Math.floor(Math.random() * 28) + 1).toISOString(),
}));

export const mockGoodsReceipts: GoodsReceipt[] = Array.from({ length: 20 }, (_, i) => ({
  id: `gr-${String(i + 1).padStart(3, '0')}`,
  mrnNumber: `MRN-2024-${String(i + 1).padStart(5, '0')}`,
  poNumber: mockPurchaseOrders[i % mockPurchaseOrders.length].poNumber,
  poId: mockPurchaseOrders[i % mockPurchaseOrders.length].id,
  items: [
    {
      id: uuidv4(),
      description: `Item ${i + 1}`,
      quantityOrdered: 10,
      quantityReceived: 10,
      condition: 'Good',
    },
  ],
  receivedDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  receivedBy: 'Warehouse Team',
  status: ['Pending', 'Received', 'Rejected'][Math.floor(Math.random() * 3)] as any,
}));

export const mockInvoices: Invoice[] = Array.from({ length: 20 }, (_, i) => ({
  id: `inv-${String(i + 1).padStart(3, '0')}`,
  invoiceNumber: `INV-2024-${String(i + 1).padStart(5, '0')}`,
  poNumber: mockPurchaseOrders[i % mockPurchaseOrders.length].poNumber,
  supplierId: mockSuppliers[i % mockSuppliers.length].id,
  supplierName: mockSuppliers[i % mockSuppliers.length].name,
  amount: 5000 + Math.floor(Math.random() * 50000),
  gstAmount: 1000 + Math.floor(Math.random() * 10000),
  totalAmount: 6000 + Math.floor(Math.random() * 60000),
  status: ['Pending', 'Approved', 'Paid'][Math.floor(Math.random() * 3)] as any,
  invoiceDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  dueDate: new Date(2024, Math.floor(Math.random() * 12) + 1, Math.floor(Math.random() * 28) + 1).toISOString(),
  uploadedDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
}));

export const mockLeaveRequests: LeaveRequest[] = Array.from({ length: 20 }, (_, i) => ({
  id: `leave-${String(i + 1).padStart(3, '0')}`,
  requestId: `LR-2024-${String(i + 1).padStart(4, '0')}`,
  leaveType: ['Annual', 'Sick', 'Casual', 'Unpaid'][Math.floor(Math.random() * 4)] as any,
  startDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  endDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 5).toISOString(),
  numberOfDays: Math.floor(Math.random() * 10) + 1,
  reason: `Leave reason ${i + 1}`,
  status: ['Pending', 'Approved', 'Rejected'][Math.floor(Math.random() * 3)] as any,
  createdDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
}));

export const mockExpenseClaims: ExpenseClaim[] = Array.from({ length: 20 }, (_, i) => ({
  id: `exp-${String(i + 1).padStart(3, '0')}`,
  claimId: `EC-2024-${String(i + 1).padStart(4, '0')}`,
  expenseType: ['Travel', 'Food', 'Accommodation', 'Miscellaneous'][Math.floor(Math.random() * 4)] as any,
  amount: 50 + Math.floor(Math.random() * 500),
  currency: 'USD',
  description: `Expense description ${i + 1}`,
  date: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
  status: ['Submitted', 'Approved', 'Paid', 'Rejected'][Math.floor(Math.random() * 4)] as any,
  createdDate: new Date(2024, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1).toISOString(),
}));

export const mockNotifications: Notification[] = [
  {
    id: uuidv4(),
    type: 'info',
    title: 'Purchase Requisition Submitted',
    message: 'Your purchase requisition PR-2024-0001 has been submitted for approval',
    read: false,
    createdDate: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    type: 'success',
    title: 'Purchase Order Approved',
    message: 'Purchase Order PO-2024-00001 has been approved',
    read: false,
    createdDate: new Date().toISOString(),
  },
];
