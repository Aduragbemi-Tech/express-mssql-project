const express = require('express');
const db = require('./db.js');
const app = express();
const port = 3333;
app.use(express.json());

app.get('/', async (req, res) => {
  try {
    await db.connect();
    const result = await db.sql.query`SELECT GETDATE() as t`;
    res.send(`✅ Connected to studentsDetails! Time: ${result.recordset[0].t}`);
  } catch (e) { res.send(e.message); }
});

// INSERT
app.post('/students', async (req, res) => {
  try {
    await db.connect();
    const { fname, lname, age, parentName, phoneNum, gender, address, stateoforigin, dateofbirth } = req.body;
    const result = await db.sql.query`
      INSERT INTO student (fname, lname, age, parentName, phoneNum, gender, address, stateoforigin, dateofbirth)
      VALUES (${fname}, ${lname}, ${age}, ${parentName}, ${phoneNum}, ${gender}, ${address}, ${stateoforigin}, ${dateofbirth});
      SELECT SCOPE_IDENTITY() as id;
    `;
    res.json({ message: 'Inserted!', id: result.recordset[0].id });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// READ
app.get('/students', async (req, res) => {
  try {
    await db.connect();
    const result = await db.sql.query`SELECT * FROM student`;
    res.json(result.recordset);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// UPDATE
app.put('/students/:id', async (req, res) => {
  try {
    await db.connect();
    const { id } = req.params;
    const { fname, lname, age, parentName, phoneNum, gender, address, stateoforigin, dateofbirth } = req.body;
    await db.sql.query`
      UPDATE student SET fname=${fname}, lname=${lname}, age=${age}, parentName=${parentName}, phoneNum=${phoneNum}, gender=${gender}, address=${address}, stateoforigin=${stateoforigin}, dateofbirth=${dateofbirth}
      WHERE id=${id}
    `;
    res.json({ message: 'Updated!' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// DELETE
app.delete('/students/:id', async (req, res) => {
  try {
    await db.connect();
    await db.sql.query`DELETE FROM student WHERE id=${req.params.id}`;
    res.json({ message: 'Deleted!' });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.listen(port, () => console.log(`http://localhost:${port}`));