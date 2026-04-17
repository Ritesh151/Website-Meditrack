export const UserModel = {
  id: '',
  name: '',
  email: '',
  role: 'patient',
  hospitalId: null,
  permissions: [],
  token: null,

  fromJson(json) {
    return {
      id: json._id || json.id || '',
      name: json.name || '',
      email: json.email || '',
      role: json.role || 'patient',
      hospitalId: json.hospitalId || null,
      permissions: Array.isArray(json.permissions) 
        ? json.permissions.map(p => String(p)) 
        : [],
      token: json.token || null,
    };
  },

  toJson() {
    return {
      id: this.id,
      name: this.name,
      email: this.email,
      role: this.role,
      hospitalId: this.hospitalId,
      permissions: this.permissions,
      token: this.token,
    };
  },
};

export default UserModel;