import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { mockUsers, mockSuppliers, mockPurchaseRequisitions, mockApprovals, mockPurchaseOrders, mockGoodsReceipts, mockInvoices, mockLeaveRequests, mockExpenseClaims, mockNotifications } from './types';

const app: Express = express();
const JWT_SECRET = 'procureflow-secret-key-2024';

app.use(cors());
app.use(express.json());

interface AuthRequest extends Request {
  user?: any;
}

const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Missing authorization header' });
  }

  const token = authHeader.replace('Bearer ', '');
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};

app.post('/api/auth/login', (req: Request, res: Response) => {
  const { username, password } = req.body;
  const userEntry = mockUsers[username];

  if (!userEntry || userEntry.password !== password) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const token = jwt.sign(userEntry.user, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, user: userEntry.user });
});

app.post('/api/auth/logout', (req: Request, res: Response) => {
  res.json({ message: 'Logged out successfully' });
});

app.get('/api/dashboard/stats', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json({
    openRequests: mockPurchaseRequisitions.filter((r) => r.status === 'Draft').length,
    pendingApprovals: mockApprovals.filter((a) => a.status === 'Pending').length,
    purchaseOrders: mockPurchaseOrders.length,
    suppliers: mockSuppliers.length,
  });
});

app.get('/api/purchase-requisitions', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(mockPurchaseRequisitions);
});

app.post('/api/purchase-requisitions', authMiddleware, (req: AuthRequest, res: Response) => {
  const newPR = { id: uuidv4(), ...req.body, createdDate: new Date().toISOString(), updatedDate: new Date().toISOString() };
  mockPurchaseRequisitions.push(newPR);
  res.json(newPR);
});

app.put('/api/purchase-requisitions/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  const pr = mockPurchaseRequisitions.find((r) => r.id === req.params.id);
  if (!pr) return res.status(404).json({ error: 'Not found' });
  Object.assign(pr, req.body, { updatedDate: new Date().toISOString() });
  res.json(pr);
});

app.post('/api/purchase-requisitions/:id/submit', authMiddleware, (req: AuthRequest, res: Response) => {
  const pr = mockPurchaseRequisitions.find((r) => r.id === req.params.id);
  if (!pr) return res.status(404).json({ error: 'Not found' });
  pr.status = 'Submitted';
  res.json(pr);
});

app.get('/api/approvals', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(mockApprovals);
});

app.post('/api/approvals/:id/approve', authMiddleware, (req: AuthRequest, res: Response) => {
  const approval = mockApprovals.find((a) => a.id === req.params.id);
  if (!approval) return res.status(404).json({ error: 'Not found' });
  approval.status = 'Approved';
  res.json(approval);
});

app.post('/api/approvals/:id/reject', authMiddleware, (req: AuthRequest, res: Response) => {
  const approval = mockApprovals.find((a) => a.id === req.params.id);
  if (!approval) return res.status(404).json({ error: 'Not found' });
  approval.status = 'Rejected';
  res.json(approval);
});

app.get('/api/suppliers', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(mockSuppliers);
});

app.get('/api/suppliers/search', authMiddleware, (req: AuthRequest, res: Response) => {
  const query = (req.query.q as string)?.toLowerCase() || '';
  const results = mockSuppliers.filter((s) => s.name.toLowerCase().includes(query));
  res.json(results);
});

app.get('/api/purchase-orders', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(mockPurchaseOrders);
});

app.post('/api/purchase-orders', authMiddleware, (req: AuthRequest, res: Response) => {
  const newPO = { id: uuidv4(), ...req.body, createdDate: new Date().toISOString() };
  mockPurchaseOrders.push(newPO);
  res.json(newPO);
});

app.put('/api/purchase-orders/:id', authMiddleware, (req: AuthRequest, res: Response) => {
  const po = mockPurchaseOrders.find((o) => o.id === req.params.id);
  if (!po) return res.status(404).json({ error: 'Not found' });
  Object.assign(po, req.body);
  res.json(po);
});

app.get('/api/goods-receipts', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(mockGoodsReceipts);
});

app.post('/api/goods-receipts', authMiddleware, (req: AuthRequest, res: Response) => {
  const newGR = { id: uuidv4(), ...req.body };
  mockGoodsReceipts.push(newGR);
  res.json(newGR);
});

app.get('/api/invoices', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(mockInvoices);
});

app.post('/api/invoices', authMiddleware, (req: AuthRequest, res: Response) => {
  const newInvoice = { id: uuidv4(), ...req.body };
  mockInvoices.push(newInvoice);
  res.json(newInvoice);
});

app.post('/api/invoices/:id/approve', authMiddleware, (req: AuthRequest, res: Response) => {
  const invoice = mockInvoices.find((i) => i.id === req.params.id);
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  invoice.status = 'Approved';
  res.json(invoice);
});

app.get('/api/leave-requests', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(mockLeaveRequests);
});

app.post('/api/leave-requests', authMiddleware, (req: AuthRequest, res: Response) => {
  const newLeave = { id: uuidv4(), ...req.body, createdDate: new Date().toISOString() };
  mockLeaveRequests.push(newLeave);
  res.json(newLeave);
});

app.get('/api/expenses', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(mockExpenseClaims);
});

app.post('/api/expenses', authMiddleware, (req: AuthRequest, res: Response) => {
  const newExpense = { id: uuidv4(), ...req.body, createdDate: new Date().toISOString() };
  mockExpenseClaims.push(newExpense);
  res.json(newExpense);
});

app.get('/api/notifications', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(mockNotifications);
});

app.post('/api/notifications/:id/read', authMiddleware, (req: AuthRequest, res: Response) => {
  const notification = mockNotifications.find((n) => n.id === req.params.id);
  if (!notification) return res.status(404).json({ error: 'Not found' });
  notification.read = true;
  res.json(notification);
});

app.get('/api/profile', authMiddleware, (req: AuthRequest, res: Response) => {
  res.json(req.user);
});

export default app;
