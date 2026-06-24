export type UserRole = 'employee' | 'manager' | 'admin';

export interface User {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  department: string;
  costCenter: string;
  imageUrl?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  rememberMe: boolean;
}

export interface PurchaseRequisition {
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
  comments?: string;
}

export interface Approval {
  id: string;
  prId: string;
  prNumber: string;
  requesterName: string;
  amount: number;
  description: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  createdDate: string;
  comments: ApprovalComment[];
  itemName: string;
}

export interface ApprovalComment {
  id: string;
  author: string;
  content: string;
  createdDate: string;
}

export interface Supplier {
  id: string;
  name: string;
  rating: number;
  deliveryScore: number;
  complianceScore: number;
  totalOrders: number;
  onTimeDelivery: number;
  email: string;
  phone: string;
  address: string;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  items: POItem[];
  totalAmount: number;
  status: 'Draft' | 'Approved' | 'Sent' | 'Completed';
  createdDate: string;
  estimatedDelivery: string;
}

export interface POItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface GoodsReceipt {
  id: string;
  mrnNumber: string;
  poNumber: string;
  poId: string;
  items: GRItem[];
  receivedDate: string;
  receivedBy: string;
  status: 'Pending' | 'Received' | 'Rejected';
}

export interface GRItem {
  id: string;
  description: string;
  quantityOrdered: number;
  quantityReceived: number;
  condition: 'Good' | 'Damaged' | 'Pending';
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  amount: number;
  gstAmount: number;
  totalAmount: number;
  status: 'Pending' | 'Approved' | 'Paid';
  invoiceDate: string;
  dueDate: string;
  uploadedDate: string;
  comments?: string;
}

export interface LeaveRequest {
  id: string;
  requestId: string;
  leaveType: 'Annual' | 'Sick' | 'Casual' | 'Unpaid';
  startDate: string;
  endDate: string;
  numberOfDays: number;
  reason: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  approverName?: string;
  approverComments?: string;
  createdDate: string;
}

export interface ExpenseClaim {
  id: string;
  claimId: string;
  expenseType: 'Travel' | 'Food' | 'Accommodation' | 'Miscellaneous';
  amount: number;
  currency: string;
  description: string;
  date: string;
  status: 'Submitted' | 'Approved' | 'Paid' | 'Rejected';
  receiptUrl?: string;
  createdDate: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  read: boolean;
  createdDate: string;
  actionUrl?: string;
}

export interface DashboardStats {
  openRequests: number;
  pendingApprovals: number;
  purchaseOrders: number;
  suppliers: number;
}
