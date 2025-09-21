const cron = require('node-cron');
const redis = require('../config/redis');

cron.schedule('*/10 * * * *', async () => {
  console.log('Running OTP cleanup job...');
  try {
    const keys = await redis.keys('otp:*');
    for (const key of keys) {
      const ttl = await redis.ttl(key);
      if (ttl < 0) {
        await redis.del(key);
      }
    }
    console.log(`OTP cleanup job completed. Cleaned ${keys.length} keys.`);
  } catch (err) {
    console.error('Error during OTP cleanup job:', err);
  }
});
