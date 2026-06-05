const checkDate = (req, res, next) => {
  const date = new Date();
  const day = date.getDate(); // 0 sunday - 6 saturday
  const hour = date.getHours(); // 0 - 23;
  if (day === 0 || day === 6 || hour < 9 || hour >20 ) {
    res.send(
      "sorry this web application is only available during working monday at friday and 9-17",
    );
  } else {
    next();
  }
};
module.exports = checkDate;
