const { success, error } = require("../../utils/response")
const {
  loginSuperAdmin,
  loginAdmin,
  loginGuru,
  loginSiswa
} = require("./service")
const { SystemLog, Admin, Guru, Siswa } = require("../../db/models")

const recordLogin = async (req, user, role) => {
  const ipAddress = req.ip || req.connection.remoteAddress;
  const userAgent = req.get('User-Agent');
  
  // Update user model
  const models = { admin: Admin, guru: Guru, siswa: Siswa, super_admin: Admin };
  const Model = models[role];
  
  if (Model) {
    await Model.update({ 
      lastLogin: new Date(),
    }, { 
      where: { id: user.id } 
    });
  }

  await SystemLog.create({
    userId: user.id,
    role: role,
    action: 'LOGIN',
    module: 'auth',
    description: `User ${user.email || user.name} logged in as ${role}`,
    ipAddress,
    userAgent
  });
}

const loginSuperAdminController = async (req, res) => {
  try {
    const { email, password } = req.body
    const data = await loginSuperAdmin(email, password)
    await recordLogin(req, data.user, 'super_admin');
    return success(res, "Login Super Admin berhasil", data)
  } catch (err) {
    return error(res, err.message, 400)
  }
}

const loginAdminController = async (req, res) => {
  try {
    const { email, name, password } = req.body
    const data = await loginAdmin(email, name, password)
    await recordLogin(req, data.user, 'admin');
    return success(res, "Login Admin berhasil", data)
  } catch (err) {
    return error(res, err.message, 400)
  }
}

const loginGuruController = async (req, res) => {
  try {
    const { email, name, password } = req.body
    const data = await loginGuru(email, name, password)
    await recordLogin(req, data.user, 'guru');
    return success(res, "Login Guru berhasil", data)
  } catch (err) {
    return error(res, err.message, 400)
  }
}

const loginSiswaController = async (req, res) => {
  try {
    const { email, name, password } = req.body
    const data = await loginSiswa(email, name, password)
    await recordLogin(req, data.user, 'siswa');
    return success(res, "Login Siswa berhasil", data)
  } catch (err) {
    return error(res, err.message, 400)
  }
}

module.exports = {
  loginSuperAdminController,
  loginAdminController,
  loginGuruController,
  loginSiswaController
}