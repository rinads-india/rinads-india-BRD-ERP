class BrdEndpoints {
  const BrdEndpoints._();

  static const authLogin = '/api/v1/auth/login';
  static const authMfa = '/api/v1/auth/mfa';
  static const authRefresh = '/api/v1/auth/refresh';
  static const authLogout = '/api/v1/auth/logout';

  static const leads = '/api/v1/leads';
  static String leadAssign(String leadId) => '/api/v1/crm/leads/$leadId/assign';
  static String leadScore(String leadId) => '/api/v1/crm/leads/$leadId/score';
  static const leadDuplicates = '/api/v1/crm/leads/detect-duplicates';
  static String convertLeadToEnquiry(String leadId) =>
      '/api/v1/crm/leads/$leadId/convert-to-enquiry';
  static const mergeLeads = '/api/v1/crm/leads/merge';

  static const bookings = '/api/v1/bookings';
  static String bookingConfirm(String bookingId) =>
      '/api/v1/sales/bookings/$bookingId/confirm';
  static String bookingCancel(String bookingId) =>
      '/api/v1/sales/bookings/$bookingId/cancel';
  static String bookingCollectAmount(String bookingId) =>
      '/api/v1/sales/bookings/$bookingId/collect-amount';
  static String bookingRetailCommitment(String bookingId) =>
      '/api/v1/sales/bookings/$bookingId/retail-commitment';

  static const pipelineBookings = '/api/v1/bookings/pipeline';
  static String pipelineBooking(String bookingId) =>
      '/api/v1/bookings/pipeline/$bookingId';
  static String pipelineAdvance(String bookingId) =>
      '/api/v1/bookings/pipeline/$bookingId/advance';
  static String pipelineStageWorkspace(String bookingId, String stageCode) {
    return '/api/v1/bookings/pipeline/$bookingId/stages/$stageCode';
  }

  static const workshopDashboard = '/api/v1/workshop/dashboard';
  static const workshopAppointments = '/api/v1/workshop/appointments';
  static const workshopJobCards = '/api/v1/workshop/job-cards';
  static String workshopJobCard(String jobCardId) =>
      '/api/v1/workshop/job-cards/$jobCardId';
  static const workshopBays = '/api/v1/workshop/bays';
  static const workshopWarranty = '/api/v1/workshop/warranty';

  static const aiRag = '/api/v1/ai/rag';
  static const aiLeadScores = '/api/v1/ai/lead-scores';
  static const aiAllocations = '/api/v1/ai/allocations';
  static const aiChurn = '/api/v1/ai/churn';
  static const aiForecasts = '/api/v1/ai/forecasts';
  static const aiAnomalies = '/api/v1/ai/anomalies';
  static const aiRecommendations = '/api/v1/ai/recommendations';

  static const hrEmployees = '/api/v1/hr/employees';
}
