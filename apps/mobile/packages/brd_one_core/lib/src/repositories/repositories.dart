import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../api/api_client.dart';
import '../api/endpoints.dart';
import '../auth/auth_repository.dart';
import '../models/models.dart';

final leadsRepositoryProvider = Provider<LeadsRepository>((ref) {
  return LeadsRepository(ref.watch(brdApiClientProvider));
});

final bookingsRepositoryProvider = Provider<BookingsRepository>((ref) {
  return BookingsRepository(ref.watch(brdApiClientProvider));
});

final workshopRepositoryProvider = Provider<WorkshopRepository>((ref) {
  return WorkshopRepository(ref.watch(brdApiClientProvider));
});

final aiRepositoryProvider = Provider<AiRepository>((ref) {
  return AiRepository(ref.watch(brdApiClientProvider));
});

class LeadsRepository {
  const LeadsRepository(this._apiClient);

  final ApiClient _apiClient;

  Future<List<Lead>> listLeads() {
    return _apiClient.get<List<Lead>>(
      BrdEndpoints.leads,
      decode: (json) => ApiClient.expectMapList(json)
          .map(Lead.fromJson)
          .toList(growable: false),
    );
  }

  Future<Lead> createLead(Map<String, Object?> data) {
    return _apiClient.post<Lead>(
      BrdEndpoints.leads,
      body: {'data': data},
      decode: (json) => Lead.fromJson(ApiClient.expectMap(json)),
    );
  }

  Future<JsonMap> assignLead(String leadId, Map<String, Object?> data) {
    return _apiClient.post<JsonMap>(
      BrdEndpoints.leadAssign(leadId),
      body: {'data': data},
      decode: ApiClient.expectMap,
    );
  }

  Future<AiLeadScore> scoreLead(String leadId, Map<String, Object?> data) {
    return _apiClient.post<AiLeadScore>(
      BrdEndpoints.leadScore(leadId),
      body: {'data': data},
      decode: (json) => AiLeadScore.fromJson(ApiClient.expectMap(json)),
    );
  }

  Future<List<Lead>> detectDuplicates(Map<String, Object?> data) {
    return _apiClient.post<List<Lead>>(
      BrdEndpoints.leadDuplicates,
      body: {'data': data},
      decode: (json) => ApiClient.expectMapList(json)
          .map(Lead.fromJson)
          .toList(growable: false),
    );
  }

  Future<JsonMap> convertToEnquiry(String leadId, Map<String, Object?> data) {
    return _apiClient.post<JsonMap>(
      BrdEndpoints.convertLeadToEnquiry(leadId),
      body: {'data': data},
      decode: ApiClient.expectMap,
    );
  }

  Future<JsonMap> mergeLeads(Map<String, Object?> data) {
    return _apiClient.post<JsonMap>(
      BrdEndpoints.mergeLeads,
      body: {'data': data},
      decode: ApiClient.expectMap,
    );
  }
}

class BookingsRepository {
  const BookingsRepository(this._apiClient);

  final ApiClient _apiClient;

  Future<List<Booking>> listBookings() {
    return _apiClient.get<List<Booking>>(
      BrdEndpoints.bookings,
      decode: (json) => ApiClient.expectMapList(json)
          .map(Booking.fromJson)
          .toList(growable: false),
    );
  }

  Future<Booking> createBooking(Map<String, Object?> data) {
    return _apiClient.post<Booking>(
      BrdEndpoints.bookings,
      body: {'data': data},
      decode: (json) => Booking.fromJson(ApiClient.expectMap(json)),
    );
  }

  Future<Booking> confirmBooking(String bookingId, Map<String, Object?> data) {
    return _bookingCommand(BrdEndpoints.bookingConfirm(bookingId), data);
  }

  Future<Booking> cancelBooking(String bookingId, Map<String, Object?> data) {
    return _bookingCommand(BrdEndpoints.bookingCancel(bookingId), data);
  }

  Future<Booking> collectAmount(String bookingId, Map<String, Object?> data) {
    return _bookingCommand(BrdEndpoints.bookingCollectAmount(bookingId), data);
  }

  Future<Booking> createRetailCommitment(
      String bookingId, Map<String, Object?> data) {
    return _bookingCommand(
        BrdEndpoints.bookingRetailCommitment(bookingId), data);
  }

  Future<List<PipelineBooking>> listPipelineBookings({
    String? stage,
    String? status,
    String? branch,
    String? query,
  }) {
    return _apiClient.get<List<PipelineBooking>>(
      BrdEndpoints.pipelineBookings,
      queryParameters: {
        'stage': stage,
        'status': status,
        'branch': branch,
        'query': query,
      },
      decode: (json) => ApiClient.expectMapList(json)
          .map(PipelineBooking.fromJson)
          .toList(growable: false),
    );
  }

  Future<PipelineBooking> getPipelineBooking(String bookingId) {
    return _apiClient.get<PipelineBooking>(
      BrdEndpoints.pipelineBooking(bookingId),
      decode: (json) => PipelineBooking.fromJson(ApiClient.expectMap(json)),
    );
  }

  Future<PipelineBooking> advancePipelineStage(
    String bookingId, {
    String action = 'advance',
    Map<String, Object?>? actor,
  }) {
    return _apiClient.post<PipelineBooking>(
      BrdEndpoints.pipelineAdvance(bookingId),
      body: {
        'action': action,
        if (actor != null) 'actor': actor,
      },
      decode: (json) => PipelineBooking.fromJson(ApiClient.expectMap(json)),
    );
  }

  Future<JsonMap> getPipelineStageWorkspace(
      String bookingId, String stageCode) {
    return _apiClient.get<JsonMap>(
      BrdEndpoints.pipelineStageWorkspace(bookingId, stageCode),
      decode: ApiClient.expectMap,
    );
  }

  Future<Booking> _bookingCommand(String path, Map<String, Object?> data) {
    return _apiClient.post<Booking>(
      path,
      body: {'data': data},
      decode: (json) => Booking.fromJson(ApiClient.expectMap(json)),
    );
  }
}

class WorkshopRepository {
  const WorkshopRepository(this._apiClient);

  final ApiClient _apiClient;

  Future<JsonMap> getDashboard() {
    return _apiClient.get<JsonMap>(
      BrdEndpoints.workshopDashboard,
      decode: ApiClient.expectMap,
    );
  }

  Future<List<JsonMap>> listAppointments({String? branch, String? status}) {
    return _apiClient.get<List<JsonMap>>(
      BrdEndpoints.workshopAppointments,
      queryParameters: {
        'branch': branch,
        'status': status,
      },
      decode: ApiClient.expectMapList,
    );
  }

  Future<List<JobCard>> listJobCards({String? branch, String? status}) {
    return _apiClient.get<List<JobCard>>(
      BrdEndpoints.workshopJobCards,
      queryParameters: {
        'branch': branch,
        'status': status,
      },
      decode: (json) => ApiClient.expectMapList(json)
          .map(JobCard.fromJson)
          .toList(growable: false),
    );
  }

  Future<JobCard> getJobCard(String jobCardId) {
    return _apiClient.get<JobCard>(
      BrdEndpoints.workshopJobCard(jobCardId),
      decode: (json) => JobCard.fromJson(ApiClient.expectMap(json)),
    );
  }

  Future<List<JsonMap>> listBays() {
    return _apiClient.get<List<JsonMap>>(
      BrdEndpoints.workshopBays,
      decode: ApiClient.expectMapList,
    );
  }

  Future<List<JsonMap>> listWarrantyClaims() {
    return _apiClient.get<List<JsonMap>>(
      BrdEndpoints.workshopWarranty,
      decode: ApiClient.expectMapList,
    );
  }
}

class AiRepository {
  const AiRepository(this._apiClient);

  final ApiClient _apiClient;

  Future<JsonMap> answerRagQuestion({
    required String question,
    String? collection,
  }) {
    return _apiClient.post<JsonMap>(
      BrdEndpoints.aiRag,
      body: {
        'question': question,
        if (collection != null) 'collection': collection,
      },
      decode: ApiClient.expectMap,
    );
  }

  Future<List<AiLeadScore>> listLeadScores({
    String? branch,
    String? model,
    double? minScore,
    int limit = 50,
  }) {
    return _apiClient.get<List<AiLeadScore>>(
      BrdEndpoints.aiLeadScores,
      queryParameters: {
        'branch': branch,
        'model': model,
        'minScore': minScore,
        'limit': limit,
      },
      decode: (json) => ApiClient.expectMapList(json)
          .map(AiLeadScore.fromJson)
          .toList(growable: false),
    );
  }

  Future<List<EmployeeLite>> listEmployees({
    String? branch,
    String? department,
    String? status,
    int limit = 50,
  }) {
    return _apiClient.get<List<EmployeeLite>>(
      BrdEndpoints.hrEmployees,
      queryParameters: {
        'branch': branch,
        'department': department,
        'status': status,
        'limit': limit,
      },
      decode: (json) => ApiClient.expectMapList(json)
          .map(EmployeeLite.fromJson)
          .toList(growable: false),
    );
  }
}
