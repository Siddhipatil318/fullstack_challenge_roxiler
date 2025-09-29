require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const bcrypt = require('bcrypt');
const { sequelize, User, Store, Rating } = require('../src/models');

async function main() {
  await sequelize.sync();
  // create admin if missing
  const adminHash = await bcrypt.hash('AdminPass1!', 10);
  const [admin] = await User.findOrCreate({
    where:{email:'admin@example.com'},
    defaults:{ name:'Administrator Very Long Name Example', email:'admin@example.com', passwordHash: adminHash, role:'admin' }
  });
  // create owner user
  const ownerHash = await bcrypt.hash('OwnerPass1!', 10);
  const [owner] = await User.findOrCreate({
    where:{email:'owner@example.com'},
    defaults:{ name:'Store Owner Very Long Name Example', email:'owner@example.com', passwordHash: ownerHash, role:'store_owner' }
  });
  // create store for owner
  const [store] = await Store.findOrCreate({
    where:{ name:'Owner Sample Store' },
    defaults:{ name:'Owner Sample Store', email:'ownerstore@example.com', address:'1 Owner Rd', ownerId: owner.id }
  });
  // sample rating
  await Rating.findOrCreate({
    where: { userId: admin.id, storeId: store.id },
    defaults: { value: 5, userId: admin.id, storeId: store.id }
  });
  console.log('Seed done');
  process.exit(0);
}
main().catch(e=>{ console.error(e); process.exit(1); });
