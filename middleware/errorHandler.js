const errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;

  if (err.name === "ValidationError" || err.name === "CastError") {
    status = 400;
  }
  if (err.code === 11000) {
    status = 409;
    message = "Sellise slug väärtusega artikkel on juba olemas";
  }
  if (status === 500) {
    console.error(err);
    message = "Serveri sisemine viga";
  }

  res.status(status).json({ error: { message, status } });
};

module.exports = errorHandler;