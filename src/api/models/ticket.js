export class TicketModel {
  static fromJson(json) {
    const normalizeStatus = (status) => (status || '').replaceAll('-', '_');
    
    const getDisplayStatus = (status) => {
      const normalized = normalizeStatus(status);
      switch (normalized) {
        case 'pending': return 'Pending';
        case 'assigned': return 'Assigned';
        case 'in_progress': return 'In Progress';
        case 'resolved': return 'Resolved';
        case 'closed': return 'Closed';
        default: return status;
      }
    };

    const getPatientName = (patient) => {
      if (typeof patient === 'object' && patient !== null) return patient.name || patient._id;
      return patient || '';
    };

    const getPatientEmail = (patient) => {
      if (typeof patient === 'object' && patient !== null) return patient.email || '';
      return '';
    };

    const parseId = (value) => {
      if (typeof value === 'object' && value !== null) return value._id || value.id;
      return value || '';
    };

    return {
      id: json._id || json.id || '',
      caseNumber: json.caseNumber || '',
      patientId: parseId(json.patientId),
      patient: typeof json.patientId === 'object' ? json.patientId : null,
      assignedAdminId: parseId(json.assignedAdminId),
      assignedAdmin: typeof json.assignedAdminId === 'object' ? json.assignedAdminId : null,
      hospitalId: parseId(json.hospitalId),
      hospital: typeof json.hospitalId === 'object' ? json.hospitalId : null,
      issueTitle: json.issueTitle || '',
      description: json.description || '',
      status: json.status || 'pending',
      priority: json.priority || 'medium',
      category: json.category || 'general_inquiry',
      lastActivityAt: json.lastActivityAt ? new Date(json.lastActivityAt) : null,
      lastActivityBy: typeof json.lastActivityBy === 'object' ? json.lastActivityBy : null,
      history: Array.isArray(json.history) ? json.history.map(h => TicketHistory.fromJson(h)) : null,
      reply: json.reply ? TicketReply.fromJson(json.reply) : null,
      createdAt: new Date(json.createdAt || Date.now()),
      updatedAt: new Date(json.updatedAt || Date.now()),
      normalizedStatus: normalizeStatus(json.status),
      displayStatus: getDisplayStatus(json.status),
      patientName: getPatientName(json.patientId),
      patientEmail: getPatientEmail(json.patientId),
    };
  }

  static toJson(ticket) {
    return {
      id: ticket.id,
      patientId: ticket.patientId,
      assignedAdminId: ticket.assignedAdminId,
      hospitalId: ticket.hospitalId,
      issueTitle: ticket.issueTitle,
      description: ticket.description,
      status: ticket.status,
      priority: ticket.priority,
      category: ticket.category,
      lastActivityAt: ticket.lastActivityAt?.toISOString(),
      lastActivityBy: ticket.lastActivityBy,
      history: ticket.history?.map(h => TicketHistory.toJson(h)),
      reply: ticket.reply ? TicketReply.toJson(ticket.reply) : null,
      createdAt: ticket.createdAt?.toISOString(),
      updatedAt: ticket.updatedAt?.toISOString(),
    };
  }
}

export class TicketHistory {
  static fromJson(json) {
    const parseId = (value) => {
      if (typeof value === 'object' && value !== null) return value._id || value.id;
      return value || '';
    };

    return {
      action: json.action || '',
      actorId: parseId(json.actorId),
      actorRole: json.actorRole || '',
      actorName: json.actorName || '',
      description: json.description || '',
      previousStatus: json.previousStatus || null,
      newStatus: json.newStatus || null,
      timestamp: new Date(json.timestamp || Date.now()),
    };
  }

  static toJson(history) {
    return {
      action: history.action,
      actorId: history.actorId,
      actorRole: history.actorRole,
      actorName: history.actorName,
      description: history.description,
      previousStatus: history.previousStatus,
      newStatus: history.newStatus,
      timestamp: history.timestamp.toISOString(),
    };
  }
}

export class TicketReply {
  static fromJson(json) {
    const parseId = (value) => {
      if (typeof value === 'object' && value !== null) return value._id || value.id;
      return value || '';
    };

    return {
      doctorName: json.doctorName || '',
      doctorPhone: json.doctorPhone || '',
      specialization: json.specialization || '',
      replyMessage: json.replyMessage || '',
      repliedBy: parseId(json.repliedBy),
      repliedAt: new Date(json.repliedAt || Date.now()),
    };
  }

  static toJson(reply) {
    return {
      doctorName: reply.doctorName,
      doctorPhone: reply.doctorPhone,
      specialization: reply.specialization,
      replyMessage: reply.replyMessage,
      repliedBy: reply.repliedBy,
      repliedAt: reply.repliedAt.toISOString(),
    };
  }
}

export default TicketModel;