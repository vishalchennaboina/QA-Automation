function logInfo(message) {
console.log(`[INFO] ${message}`);
}

function logAction(message) {
console.log(`[ACTION] ${message}`);
}

function logPass(message) {
console.log(`[PASS] ${message}`);
}

function logError(message) {
console.log(`[ERROR] ${message}`);
}

module.exports = {
logInfo,
logAction,
logPass,
logError
};
