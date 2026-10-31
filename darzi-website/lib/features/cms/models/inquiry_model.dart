import 'dart:convert';

/// Represents a customer/atelier inquiry received via the Contact Us form.
class InquiryModel {
  final String id;
  final String name;
  final String atelierName;
  final String email;
  final String phone;
  final String atelierSize;
  final String garments;
  final String message;
  final DateTime submittedAt;
  final String status; // 'new', 'in_progress', 'contacted', 'closed'
  final String adminNotes;

  InquiryModel({
    required this.id,
    required this.name,
    required this.atelierName,
    required this.email,
    required this.phone,
    required this.atelierSize,
    required this.garments,
    required this.message,
    required this.submittedAt,
    this.status = 'new',
    this.adminNotes = '',
  });

  InquiryModel copyWith({
    String? id,
    String? name,
    String? atelierName,
    String? email,
    String? phone,
    String? atelierSize,
    String? garments,
    String? message,
    DateTime? submittedAt,
    String? status,
    String? adminNotes,
  }) {
    return InquiryModel(
      id: id ?? this.id,
      name: name ?? this.name,
      atelierName: atelierName ?? this.atelierName,
      email: email ?? this.email,
      phone: phone ?? this.phone,
      atelierSize: atelierSize ?? this.atelierSize,
      garments: garments ?? this.garments,
      message: message ?? this.message,
      submittedAt: submittedAt ?? this.submittedAt,
      status: status ?? this.status,
      adminNotes: adminNotes ?? this.adminNotes,
    );
  }

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'name': name,
      'atelierName': atelierName,
      'email': email,
      'phone': phone,
      'atelierSize': atelierSize,
      'garments': garments,
      'message': message,
      'submittedAt': submittedAt.toIso8601String(),
      'status': status,
      'adminNotes': adminNotes,
    };
  }

  factory InquiryModel.fromMap(Map<String, dynamic> map) {
    return InquiryModel(
      id: map['id'] ?? '',
      name: map['name'] ?? '',
      atelierName: map['atelierName'] ?? '',
      email: map['email'] ?? '',
      phone: map['phone'] ?? '',
      atelierSize: map['atelierSize'] ?? '',
      garments: map['garments'] ?? '',
      message: map['message'] ?? '',
      submittedAt: DateTime.tryParse(map['submittedAt'] ?? '') ?? DateTime.now(),
      status: map['status'] ?? 'new',
      adminNotes: map['adminNotes'] ?? '',
    );
  }

  String toJson() => json.encode(toMap());

  factory InquiryModel.fromJson(String source) =>
      InquiryModel.fromMap(json.decode(source));
}

