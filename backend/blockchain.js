const crypto = require('crypto');

class Block {
  constructor(index, timestamp, certificateHash, previousHash = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.certificateHash = certificateHash; // The hash of the PDF
    this.previousHash = previousHash;
    this.hash = this.calculateHash();
  }

  calculateHash() {
    return crypto.createHash('sha256').update(this.index + this.timestamp + this.certificateHash + this.previousHash).digest('hex');
  }
}

class Blockchain {
  constructor() {
    this.chain = [this.createGenesisBlock()];
  }

  createGenesisBlock() {
    return new Block(0, new Date().toISOString(), 'genesis-hash-00000', '0');
  }

  getLatestBlock() {
    return this.chain[this.chain.length - 1];
  }

  addBlock(certificateHash) {
    const latestBlock = this.getLatestBlock();
    const newBlock = new Block(
      this.chain.length,
      new Date().toISOString(),
      certificateHash,
      latestBlock.hash
    );
    this.chain.push(newBlock);
    return newBlock;
  }

  verifyCertificate(certificateHash) {
    // Check if the certificateHash is present in any block
    const block = this.chain.find(b => b.certificateHash === certificateHash);
    if (!block) return { valid: false, message: 'Certificate not found in blockchain' };
    
    // Validate the integrity of the chain
    if (!this.isChainValid()) {
       return { valid: false, message: 'Blockchain integrity is compromised' };
    }
    
    return { valid: true, block };
  }

  isChainValid() {
    for (let i = 1; i < this.chain.length; i++) {
        const currentBlock = this.chain[i];
        const previousBlock = this.chain[i - 1];

        if (currentBlock.hash !== currentBlock.calculateHash()) {
            return false;
        }

        if (currentBlock.previousHash !== previousBlock.hash) {
            return false;
        }
    }
    return true;
  }
  
  // Method to simulate tampering
  tamperBlock(index, newCertificateHash) {
    if(index > 0 && index < this.chain.length) {
       this.chain[index].certificateHash = newCertificateHash;
       // We DO NOT recalculate hash, simulating a broken chain!
       return true;
    }
    return false;
  }
}

module.exports = { Block, Blockchain };
