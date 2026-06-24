// WalkMe Mobile SDK Screen Tracking Utility
// This module tracks navigation events for WalkMe Mobile guidance creation

interface ScreenTrackingEvent {
  screenName: string;
  screenClass: string;
  properties?: Record<string, any>;
}

class WalkMeScreenTracker {
  private trackedScreens: Set<string> = new Set();

  /**
   * Track screen view for WalkMe Mobile analytics
   * WalkMe will use these events to show contextual guidance
   *
   * @param screenName - Name of the screen (e.g., "Dashboard", "PurchaseRequisition")
   * @param screenClass - Class/category of screen (e.g., "ProcurementModule", "ApprovalModule")
   * @param properties - Optional custom properties for this screen view
   */
  trackScreenView(
    screenName: string,
    screenClass: string,
    properties?: Record<string, any>
  ): void {
    const event: ScreenTrackingEvent = {
      screenName,
      screenClass,
      properties,
    };

    // Log for debugging
    console.log('[WalkMe] Screen tracked:', event);

    // Future: Send to WalkMe Mobile SDK when API is available
    // WalkmeSdk.trackEvent('screen_view', event);

    this.trackedScreens.add(screenName);
  }

  /**
   * Track user interaction (button clicks, form submissions, etc.)
   * WalkMe uses these events to trigger contextual guidance
   */
  trackUserAction(
    actionName: string,
    actionDetails?: Record<string, any>
  ): void {
    console.log('[WalkMe] User action tracked:', { actionName, actionDetails });

    // Future: Send to WalkMe Mobile SDK
    // WalkmeSdk.trackEvent('user_action', { actionName, ...actionDetails });
  }

  /**
   * Set user properties for personalized guidance
   * These properties help WalkMe show role-specific content
   */
  setUserProperties(userRole: string, userAttributes: Record<string, any>): void {
    console.log('[WalkMe] User properties set:', { userRole, userAttributes });

    // Future: Send to WalkMe Mobile SDK
    // WalkmeSdk.setUserAttribute('role', userRole);
    // Object.keys(userAttributes).forEach(key => {
    //   WalkmeSdk.setUserAttribute(key, userAttributes[key]);
    // });
  }

  /**
   * Get all tracked screens (for debugging)
   */
  getTrackedScreens(): string[] {
    return Array.from(this.trackedScreens);
  }
}

export const walkMeScreenTracker = new WalkMeScreenTracker();

// Predefined screen tracking functions for common flows
export const trackLoginScreen = () => walkMeScreenTracker.trackScreenView('Login', 'Auth');
export const trackDashboard = (role: string) =>
  walkMeScreenTracker.trackScreenView('Dashboard', 'Dashboard', { userRole: role });
export const trackPurchaseRequisition = (action: 'view' | 'create' | 'edit' | 'submit') =>
  walkMeScreenTracker.trackScreenView(`PurchaseRequisition_${action}`, 'Procurement', { action });
export const trackApprovalInbox = (status: string) =>
  walkMeScreenTracker.trackScreenView('ApprovalInbox', 'Approval', { filterStatus: status });
export const trackSupplierManagement = (action: string) =>
  walkMeScreenTracker.trackScreenView('SupplierManagement', 'Supplier', { action });
export const trackPurchaseOrderManagement = (action: string) =>
  walkMeScreenTracker.trackScreenView('PurchaseOrder', 'Procurement', { action });
export const trackGoodsReceipt = (action: string) =>
  walkMeScreenTracker.trackScreenView('GoodsReceipt', 'Fulfillment', { action });
export const trackInvoiceProcessing = (action: string) =>
  walkMeScreenTracker.trackScreenView('InvoiceProcessing', 'Finance', { action });
export const trackLeaveRequest = (action: string) =>
  walkMeScreenTracker.trackScreenView('LeaveRequest', 'HRModule', { action });
export const trackExpenseClaim = (action: string) =>
  walkMeScreenTracker.trackScreenView('ExpenseClaim', 'Finance', { action });
export const trackProfileSettings = () =>
  walkMeScreenTracker.trackScreenView('ProfileSettings', 'User');
export const trackNotifications = () =>
  walkMeScreenTracker.trackScreenView('Notifications', 'User');
