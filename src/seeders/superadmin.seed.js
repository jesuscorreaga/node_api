const Usuario = require('../models/usuarios.models');
const { encriptarPassword } = require('../utils/bcrypt');

const crearSuperAdmin = async () => {
  try {
    const existe = await Usuario.findOne({
      where: { correo: process.env.SUPERADMIN_EMAIL }
    });
    if (existe) {
      console.log('SuperAdmin ya existe');
      return;
    }

    const passwordHash = await encriptarPassword(process.env.SUPERADMIN_PASSWORD);
    await Usuario.create({
      nombre: 'SUPER',
      apellido: 'ADMINS',
      correo: process.env.SUPERADMIN_EMAIL,
      password: passwordHash,
      rol: 'ADMIN'
    });
    console.log('SUPERADMIN creado.');
  } catch (error) {
    console.log(error);
  }
}

module.exports = { crearSuperAdmin };