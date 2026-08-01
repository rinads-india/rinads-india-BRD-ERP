import 'package:equatable/equatable.dart';
import 'package:intl/intl.dart';

import '../api/api_client.dart';

class Money extends Equatable {
  const Money({required this.currency, required this.paise});

  factory Money.fromJson(JsonMap json) {
    return Money(
      currency: json['currency']?.toString() ?? 'INR',
      paise: int.tryParse(json['paise']?.toString() ?? '') ?? 0,
    );
  }

  final String currency;
  final int paise;

  double get rupees => paise / 100;

  String format({String locale = 'en_IN'}) {
    return NumberFormat.simpleCurrency(locale: locale, name: currency)
        .format(rupees);
  }

  JsonMap toJson() => {'currency': currency, 'paise': paise.toString()};

  @override
  List<Object?> get props => [currency, paise];
}

class Lead extends Equatable {
  const Lead({
    required this.id,
    required this.firstName,
    required this.mobile,
    required this.source,
    required this.status,
    this.email,
    this.raw = const {},
  });

  factory Lead.fromJson(JsonMap json) {
    return Lead(
      id: _readString(json, 'id'),
      firstName: _readString(json, 'firstName',
          fallbackKeys: const ['customer', 'name']),
      mobile: _readString(json, 'mobile', fallbackKeys: const ['phone']),
      email: _readNullableString(json, 'email'),
      source: _readString(json, 'source'),
      status: _readString(json, 'status'),
      raw: json,
    );
  }

  final String id;
  final String firstName;
  final String mobile;
  final String? email;
  final String source;
  final String status;
  final JsonMap raw;

  JsonMap toJson() => {
        'id': id,
        'firstName': firstName,
        'mobile': mobile,
        if (email != null) 'email': email,
        'source': source,
        'status': status,
      };

  @override
  List<Object?> get props => [id, firstName, mobile, email, source, status];
}

class Booking extends Equatable {
  const Booking({
    required this.id,
    required this.bookingNumber,
    required this.status,
    this.bookedAmount,
    this.raw = const {},
  });

  factory Booking.fromJson(JsonMap json) {
    return Booking(
      id: _readString(json, 'id'),
      bookingNumber: _readString(json, 'bookingNumber',
          fallbackKeys: const ['bookingNo', 'number']),
      status: _readString(json, 'status'),
      bookedAmount: json['bookedAmount'] == null
          ? null
          : Money.fromJson(ApiClient.expectMap(json['bookedAmount'])),
      raw: json,
    );
  }

  final String id;
  final String bookingNumber;
  final String status;
  final Money? bookedAmount;
  final JsonMap raw;

  JsonMap toJson() => {
        'id': id,
        'bookingNumber': bookingNumber,
        'status': status,
        if (bookedAmount != null) 'bookedAmount': bookedAmount!.toJson(),
      };

  @override
  List<Object?> get props => [id, bookingNumber, status, bookedAmount];
}

class PipelineBooking extends Equatable {
  const PipelineBooking({
    required this.id,
    required this.customer,
    required this.vehicle,
    required this.currentStage,
    required this.status,
    this.branch,
    this.amount,
    this.raw = const {},
  });

  factory PipelineBooking.fromJson(JsonMap json) {
    return PipelineBooking(
      id: _readString(json, 'id'),
      customer: _readString(json, 'customer'),
      vehicle: _readString(json, 'vehicle'),
      branch: _readNullableString(json, 'branch'),
      amount: _readDouble(json, 'amount'),
      currentStage: _readString(json, 'currentStage'),
      status: _readString(json, 'status'),
      raw: json,
    );
  }

  final String id;
  final String customer;
  final String vehicle;
  final String? branch;
  final double? amount;
  final String currentStage;
  final String status;
  final JsonMap raw;

  JsonMap toJson() => {
        'id': id,
        'customer': customer,
        'vehicle': vehicle,
        if (branch != null) 'branch': branch,
        if (amount != null) 'amount': amount,
        'currentStage': currentStage,
        'status': status,
      };

  @override
  List<Object?> get props =>
      [id, customer, vehicle, branch, amount, currentStage, status];
}

class JobCard extends Equatable {
  const JobCard({
    required this.id,
    required this.roNumber,
    required this.customer,
    required this.vehicle,
    required this.status,
    this.regNo,
    this.advisor,
    this.technician,
    this.bay,
    this.estimate,
    this.raw = const {},
  });

  factory JobCard.fromJson(JsonMap json) {
    return JobCard(
      id: _readString(json, 'id'),
      roNumber: _readString(json, 'roNumber'),
      customer: _readString(json, 'customer'),
      vehicle: _readString(json, 'vehicle'),
      regNo: _readNullableString(json, 'regNo'),
      advisor: _readNullableString(json, 'advisor'),
      technician: _readNullableString(json, 'technician'),
      bay: _readNullableString(json, 'bay'),
      status: _readString(json, 'status'),
      estimate: _readDouble(json, 'estimate'),
      raw: json,
    );
  }

  final String id;
  final String roNumber;
  final String customer;
  final String vehicle;
  final String? regNo;
  final String? advisor;
  final String? technician;
  final String? bay;
  final String status;
  final double? estimate;
  final JsonMap raw;

  JsonMap toJson() => {
        'id': id,
        'roNumber': roNumber,
        'customer': customer,
        'vehicle': vehicle,
        if (regNo != null) 'regNo': regNo,
        if (advisor != null) 'advisor': advisor,
        if (technician != null) 'technician': technician,
        if (bay != null) 'bay': bay,
        'status': status,
        if (estimate != null) 'estimate': estimate,
      };

  @override
  List<Object?> get props => [
        id,
        roNumber,
        customer,
        vehicle,
        regNo,
        advisor,
        technician,
        bay,
        status,
        estimate
      ];
}

class EmployeeLite extends Equatable {
  const EmployeeLite({
    required this.id,
    required this.name,
    required this.branch,
    required this.department,
    required this.role,
    required this.status,
    this.employeeCode,
    this.manager,
    this.raw = const {},
  });

  factory EmployeeLite.fromJson(JsonMap json) {
    return EmployeeLite(
      id: _readString(json, 'id'),
      employeeCode: _readNullableString(json, 'employeeCode'),
      name: _readString(json, 'name'),
      branch: _readString(json, 'branch'),
      department: _readString(json, 'department'),
      role: _readString(json, 'role'),
      manager: _readNullableString(json, 'manager'),
      status: _readString(json, 'status'),
      raw: json,
    );
  }

  final String id;
  final String? employeeCode;
  final String name;
  final String branch;
  final String department;
  final String role;
  final String? manager;
  final String status;
  final JsonMap raw;

  JsonMap toJson() => {
        'id': id,
        if (employeeCode != null) 'employeeCode': employeeCode,
        'name': name,
        'branch': branch,
        'department': department,
        'role': role,
        if (manager != null) 'manager': manager,
        'status': status,
      };

  @override
  List<Object?> get props =>
      [id, employeeCode, name, branch, department, role, manager, status];
}

class AiLeadScore extends Equatable {
  const AiLeadScore({
    required this.id,
    required this.leadId,
    required this.customerName,
    required this.branch,
    required this.source,
    required this.model,
    required this.score,
    required this.conversionProbability,
    this.scoreLift,
    this.recommendedAction,
    this.owner,
    this.raw = const {},
  });

  factory AiLeadScore.fromJson(JsonMap json) {
    return AiLeadScore(
      id: _readString(json, 'id'),
      leadId: _readString(json, 'leadId'),
      customerName: _readString(json, 'customerName'),
      branch: _readString(json, 'branch'),
      source: _readString(json, 'source'),
      model: _readString(json, 'model'),
      score: _readDouble(json, 'score') ?? 0,
      scoreLift: _readDouble(json, 'scoreLift'),
      conversionProbability: _readDouble(json, 'conversionProbability') ?? 0,
      recommendedAction: _readNullableString(json, 'recommendedAction'),
      owner: _readNullableString(json, 'owner'),
      raw: json,
    );
  }

  final String id;
  final String leadId;
  final String customerName;
  final String branch;
  final String source;
  final String model;
  final double score;
  final double? scoreLift;
  final double conversionProbability;
  final String? recommendedAction;
  final String? owner;
  final JsonMap raw;

  JsonMap toJson() => {
        'id': id,
        'leadId': leadId,
        'customerName': customerName,
        'branch': branch,
        'source': source,
        'model': model,
        'score': score,
        if (scoreLift != null) 'scoreLift': scoreLift,
        'conversionProbability': conversionProbability,
        if (recommendedAction != null) 'recommendedAction': recommendedAction,
        if (owner != null) 'owner': owner,
      };

  @override
  List<Object?> get props => [
        id,
        leadId,
        customerName,
        branch,
        source,
        model,
        score,
        scoreLift,
        conversionProbability,
        recommendedAction,
        owner,
      ];
}

String _readString(JsonMap json, String key,
    {List<String> fallbackKeys = const []}) {
  for (final candidate in [key, ...fallbackKeys]) {
    final value = json[candidate];
    if (value != null) {
      return value.toString();
    }
  }
  return '';
}

String? _readNullableString(JsonMap json, String key) {
  final value = json[key];
  return value?.toString();
}

double? _readDouble(JsonMap json, String key) {
  final value = json[key];
  if (value is num) {
    return value.toDouble();
  }
  return value == null ? null : double.tryParse(value.toString());
}
