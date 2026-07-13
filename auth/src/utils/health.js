let ready = false;

function setReady() {
  ready = true;
}

function isReady() {
  return ready;
}

function healthHandler(req, res) {
  if (ready) {
    return res.sendStatus(200);
  }
  return res.sendStatus(503);
}

module.exports = { setReady, isReady, healthHandler };
