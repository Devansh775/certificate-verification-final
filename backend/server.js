const express = require('express');
const cors = require('cors');
const { Blockchain } = require('./blockchain');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const myBlockchain = new Blockchain();

// Upload to blockchain
app.post('/api/upload', (req, res) => {
  const { certificateHash } = req.body;
  
  if (!certificateHash) {
    return res.status(400).json({ error: 'Certificate hash is required' });
  }

  const newBlock = myBlockchain.addBlock(certificateHash);
  res.status(201).json({ message: 'Certificate securely added to blockchain', block: newBlock });
});

// Verify hash
app.post('/api/verify', (req, res) => {
  const { certificateHash } = req.body;
  if (!certificateHash) {
    return res.status(400).json({ error: 'Certificate hash is required' });
  }

  const result = myBlockchain.verifyCertificate(certificateHash);
  if (result.valid) {
    return res.json({ valid: true, message: 'Certificate is valid and untampered.', data: result.block });
  } else {
    // Return 200 but valid = false
    return res.json({ valid: false, message: result.message });
  }
});

// Get whole chain
app.get('/api/chain', (req, res) => {
  res.json({
    chain: myBlockchain.chain,
    isValid: myBlockchain.isChainValid()
  });
});

// Simulate Tampering
app.post('/api/tamper', (req, res) => {
  const { blockIndex, newHash } = req.body;
  const success = myBlockchain.tamperBlock(blockIndex, newHash || 'TAMPERED_HASH');
  if (success) {
     res.json({ message: `Block ${blockIndex} tampered successfully` });
  } else {
     res.status(400).json({ error: 'Failed to tamper block' });
  }
});

app.listen(PORT, () => {
  console.log(`Blockchain backend running on port ${PORT}`);
});
