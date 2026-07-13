let ready = false;

function setReady() {
  ready = true;
}

function healthHandler(req, res) {
  if (ready) {
    return res.sendStatus(200);
  }
  return res.sendStatus(503);
}

module.exports = { setReady, healthHandler };
