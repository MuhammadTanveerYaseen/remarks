const dns = require('dns');

const srvRecord = '_mongodb._tcp.cluster0.bofyrsg.mongodb.net';

dns.resolveSrv(srvRecord, (err, addresses) => {
    if (err) {
        console.error('❌ DNS SRV Resolution Failed:', err.code);
        console.log('This means your internet provider or router is blocking MongoDB DNS records.');
        console.log('Try changing your Windows DNS to Google (8.8.8.8) or Cloudflare (1.1.1.1).');
        return;
    }

    console.log('✅ Found Shards:');
    addresses.forEach(addr => {
        console.log(`- ${addr.name}:${addr.port}`);
    });
    console.log('\nCopy one of these and use it in your connection string!');
});
