require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const bcrypt = require('bcrypt');
const { sequelize, User } = require('../src/models');

async function main() {
  await sequelize.authenticate();
  const args = process.argv.slice(2);
  if (args.length < 3) {
    console.log('Usage: node createAdmin.js "Full Long Name (20-60 chars)" email@example.com Password1!');
    process.exit(1);
  }
  const [name, email, password] = args;
  if (name.length < 20 || name.length > 60) {
    console.error('Name must be 20-60 chars');
    process.exit(1);
  }
  const hash = await bcrypt.hash(password, 10);
  const [user, created] = await User.findOrCreate({
    where: { email },
    defaults: { name, email, passwordHash: hash, role: 'admin'}
  });
  console.log(created ? 'Admin created:' : 'Admin exists:', user.toJSON());
  process.exit(0);
}
main().catch(e => { console.error(e); process.exit(1); });
