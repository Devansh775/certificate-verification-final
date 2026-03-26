const crypto = require('crypto');

async function test() {
  console.log("Testing API...");
  // 1. Upload hash
  const testHash = crypto.createHash('sha256').update('dummy-pdf-content').digest('hex');
  const uploadRes = await fetch('http://localhost:5000/api/upload', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ certificateHash: testHash })
  });
  console.log("Upload:", await uploadRes.json());
  
  // 2. Verify hash
  const verifyRes = await fetch('http://localhost:5000/api/verify', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ certificateHash: testHash })
  });
  console.log("Verify:", await verifyRes.json());

  // 3. Chain
  const chainRes = await fetch('http://localhost:5000/api/chain');
  console.log("Chain length:", (await chainRes.json()).chain.length);

  // 4. Tamper
  const tamperRes = await fetch('http://localhost:5000/api/tamper', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ blockIndex: 1, newHash: 'busted' })
  });
  console.log("Tamper:", await tamperRes.json());

  // 5. Verify again (should fail)
  const verifyRes2 = await fetch('http://localhost:5000/api/verify', {
     method: 'POST',
     headers: { 'Content-Type': 'application/json' },
     body: JSON.stringify({ certificateHash: testHash })
  });
  console.log("Verify after tamper:", await verifyRes2.json());
}
test();
