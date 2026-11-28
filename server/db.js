const sql = require("mssql");

const config = {
  server: "127.0.01",
  port:1433,
  database: "studentsDetails",
  user: "Aduragbemi",
  password: "Adura123",
  options: {
    encrypt:false,
    trustedServerCertificate: true,
    enableArithAbort: true
    
  }
};

module.exports = {
  connect: () => sql.connect(config),
  sql,
};