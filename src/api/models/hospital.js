export class HospitalModel {
  static fromJson(json) {
    return {
      id: json._id || json.id || '',
      name: json.name || '',
      type: json.type || '',
      address: json.address || '',
      city: json.city || '',
      code: json.code || '',
    };
  }

  static toJson(hospital) {
    return {
      id: hospital.id,
      name: hospital.name,
      type: hospital.type,
      address: hospital.address,
      city: hospital.city,
      code: hospital.code,
    };
  }
}

export default HospitalModel;