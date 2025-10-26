const express =require("express");
const cors=require("cors");
const mysql=require("mysql2");
const path = require('path');
const app=express();
app.use(cors());
app.use(express.json());
const port=8088;

// central router for all routes
const router = express.Router();

const db1=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'bharadwaj@2025',
    database:'todos1'

})

const db2=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'bharadwaj@2025',
    database:'todos1'

})

const db3=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'bharadwaj@2025',
    database:'todos1'

})

const db4=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'bharadwaj@2025',
    database:'todos1'

})

db1.connect((err)=>
{
    if(err)
    {
        console.log("error was occured in the database connection ",err);
        return;
    }
    console.log("database connected sucssefully");
})

db2.connect((err)=>
{
    if(err)
    {
        console.log("error was occured in the database connection ",err);
        return;
    }
    console.log("database connected sucssefully");
})
db3.connect((err)=>
{
    if(err)
    {
        console.log("error was occured in the database connection ",err);
        return;
    }
    console.log("database connected sucssefully");
})

db4.connect((err)=>
{
    if(err)
    {
        console.log("error was occured in the database connection ",err);
        return;
    }
    console.log("database connected sucssefully");
})




// Ensure due-date table exists (for storing optional due/completion datetimes)
const ensureDueTable = () => {
  const createSql = `CREATE TABLE IF NOT EXISTS todo_due (
    list VARCHAR(10) NOT NULL,
    item_id INT NOT NULL,
    due_at DATETIME NULL,
    completed_at DATETIME NULL,
    PRIMARY KEY (list, item_id)
  )`;
  db1.query(createSql, (err) => {
    if (err) {
      console.log('Error ensuring todo_due table:', err);
    } else {
      console.log('todo_due table is ready');
    }
  });
};
ensureDueTable();



router.get('/web',(req,res)=>
{
    db1.query('SELECT * FROM todoitems1', (err1, res1) => {
      if (err1) {
        console.log('error occured ', err1);
        return res.status(500).send('DB error');
      }
      // fetch due dates for list 'web'
      db1.query('SELECT item_id, due_at FROM todo_due WHERE list = "web"', (e2, dueRows) => {
        if (e2) {
          console.log('error fetching due rows', e2);
          // continue without due dates
          const normalized = res1.map(row => ({ id: row.id1, description: row.itemDescription1 }));
          return res.json(normalized);
        }
        const dueMap = new Map(dueRows.map(r => [String(r.item_id), r.due_at]));
        const normalized = res1.map(row => ({
          id: row.id1,
          description: row.itemDescription1,
          dueAt: dueMap.get(String(row.id1)) ? new Date(dueMap.get(String(row.id1))).toISOString() : null
        }));
        res.json(normalized);
      });
    });
});

// Debug endpoint: return raw rows from todoitems1 so frontend can inspect column names/values
router.get('/debug/web-raw', (req, res) => {
  db1.query('SELECT * FROM todoitems1', (err, rows) => {
    if (err) {
      console.log('Error fetching raw web rows:', err);
      return res.status(500).json({ error: 'DB error', details: err.message });
    }
    // return raw rows as-is
    res.json(rows);
  });
});

router.get('/aca',(req,res)=>{
  db2.query('SELECT * FROM todoitems3',(err2,res2)=>{
    if(err2){
      console.log('error occure',err2);
      return res.status(500).send('DB error');
    }
    db2.query('SELECT item_id, due_at FROM todo_due WHERE list = "aca"', (e2, dueRows) => {
      if (e2) {
        const normalized = res2.map(row => ({ id: row.id3, description: row.itemDescription3 }));
        return res.json(normalized);
      }
      const dueMap = new Map(dueRows.map(r => [String(r.item_id), r.due_at]));
      const normalized = res2.map(row => ({
        id: row.id3,
        description: row.itemDescription3,
        dueAt: dueMap.get(String(row.id3)) ? new Date(dueMap.get(String(row.id3))).toISOString() : null
      }));
      res.json(normalized);
    });
  })
});

router.get('/cre',(req,res)=>{
  db2.query('SELECT * FROM todoitems4',(err3,res3)=>{
    if(err3){
      console.log('error occure',err3);
      return res.status(500).send('DB error');
    }
    db2.query('SELECT item_id, due_at FROM todo_due WHERE list = "cre"', (e2, dueRows) => {
      if (e2) {
        const normalized = res3.map(row => ({ id: row.id4, description: row.itemDescription4 }));
        return res.json(normalized);
      }
      const dueMap = new Map(dueRows.map(r => [String(r.item_id), r.due_at]));
      const normalized = res3.map(row => ({
        id: row.id4,
        description: row.itemDescription4,
        dueAt: dueMap.get(String(row.id4)) ? new Date(dueMap.get(String(row.id4))).toISOString() : null
      }));
      res.json(normalized);
    });
  })
});

router.get('/pre',(req,res)=>{
  db2.query('SELECT * FROM todoitems5',(err4,res4)=>{
    if(err4){
      console.log('error occure',err4);
      return res.status(500).send('DB error');
    }
    db2.query('SELECT item_id, due_at FROM todo_due WHERE list = "pre"', (e2, dueRows) => {
      if (e2) {
        const normalized = res4.map(row => ({ id: row.id5, description: row.itemDescription5 }));
        return res.json(normalized);
      }
      const dueMap = new Map(dueRows.map(r => [String(r.item_id), r.due_at]));
      const normalized = res4.map(row => ({
        id: row.id5,
        description: row.itemDescription5,
        dueAt: dueMap.get(String(row.id5)) ? new Date(dueMap.get(String(row.id5))).toISOString() : null
      }));
      res.json(normalized);
    });
  })
});



router.post('/add-item/web',(req,res)=>
{
    console.log(req.body);
    const { text1, dueAt } = req.body;
    db1.query(
  'INSERT INTO todoitems1 (itemDescription1) VALUES (?)',
  [text1],
  (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      return res.status(500).send('DB error');
    }
    const newId = result.insertId;
    if (dueAt) {
      db1.query('INSERT INTO todo_due (list, item_id, due_at) VALUES ("web", ?, ?)', [newId, new Date(dueAt)], (e2) => {
        if (e2) console.log('Warning: failed to insert dueAt for web:', e2.message);
        console.log("Inserted id:", newId);
        res.json({ id: newId, description: text1, dueAt });
      });
    } else {
      console.log("Inserted id:", newId);
      res.json({ id: newId, description: text1 });
    }
  }
);
})

router.post('/add-item/acca',(req,res)=>
{
    console.log(req.body);
    const { text2, dueAt } = req.body;
    db2.query(
  'INSERT INTO todoitems3 (itemDescription3) VALUES (?)',
  [text2],
  (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      return res.status(500).send('DB error');
    }
    const newId = result.insertId;
    if (dueAt) {
      db2.query('INSERT INTO todo_due (list, item_id, due_at) VALUES ("aca", ?, ?)', [newId, new Date(dueAt)], (e2) => {
        if (e2) console.log('Warning: failed to insert dueAt for aca:', e2.message);
        console.log("Inserted id3:", newId);
        res.json({ id: newId, description: text2, dueAt });
      });
    } else {
      console.log("Inserted id3:", newId);
      res.json({ id: newId, description: text2 });
    }
  }
);
})

router.post('/add-item/creator',(req,res)=>
{
    console.log(req.body);
    const { text3, dueAt } = req.body;
    db3.query(
  'INSERT INTO todoitems4 (itemDescription4) VALUES (?)',
  [text3],
  (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      return res.status(500).send('DB error');
    }
    const newId = result.insertId;
    if (dueAt) {
      db3.query('INSERT INTO todo_due (list, item_id, due_at) VALUES ("cre", ?, ?)', [newId, new Date(dueAt)], (e2) => {
        if (e2) console.log('Warning: failed to insert dueAt for cre:', e2.message);
        console.log("Inserted id4:", newId);
        res.json({ id: newId, description: text3, dueAt });
      });
    } else {
      console.log("Inserted id4:", newId);
      res.json({ id: newId, description: text3 });
    }
  }
);
})

router.post('/add-item/personal',(req,res)=>
{
    console.log(req.body);
    const { text4, dueAt } = req.body;
    db4.query(
  'INSERT INTO todoitems5 (itemDescription5) VALUES (?)',
  [text4],
  (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      return res.status(500).send('DB error');
    }
    const newId = result.insertId;
    if (dueAt) {
      db4.query('INSERT INTO todo_due (list, item_id, due_at) VALUES ("pre", ?, ?)', [newId, new Date(dueAt)], (e2) => {
        if (e2) console.log('Warning: failed to insert dueAt for pre:', e2.message);
        console.log("Inserted id5:", newId);
        res.json({ id: newId, description: text4, dueAt });
      });
    } else {
      console.log("Inserted id5:", newId);
      res.json({ id: newId, description: text4 });
    }
  }
);
})

// Delete endpoints
router.delete('/delete-item/web/:id', (req, res) => {
  const id = req.params.id;
  console.log("DELETE /delete-item/web/:id received id=", id);
  db1.query('DELETE FROM todoitems1 WHERE id1 = ?', [id], (err, result) => {
    if (err) {
      console.log("Error occurred while deleting web item:", err);
      return res.status(500).json({ error: 'Error deleting item', details: err.message });
    }
    console.log("Delete result for web id", id, ":", result);
    // Cleanup due table for this item
    db1.query('DELETE FROM todo_due WHERE list = "web" AND item_id = ?', [id], () => {});
    if (result && result.affectedRows === 0) {
      return res.status(404).json({ deleted: false, message: 'Item not found' });
    }
    return res.json({ deleted: true, affectedRows: result.affectedRows });
  });
});

// Fallback: delete web item by its exact text value (useful when ID isn't available client-side)
router.post('/delete-item/web-by-text', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Missing text in body' });
  console.log('DELETE by text requested for web, text=', text);
  // Delete only one matching row to avoid mass-deletes for similar texts
  db1.query('DELETE FROM todoitems1 WHERE itemDescription1 = ? LIMIT 1', [text], (err, result) => {
    if (err) {
      console.log('Error deleting by text:', err);
      return res.status(500).json({ error: 'Error deleting item by text', details: err.message });
    }
    console.log('Delete by text result:', result);
    if (result && result.affectedRows === 0) return res.status(404).json({ deleted: false, message: 'Item not found' });
    return res.json({ deleted: true, affectedRows: result.affectedRows });
  });
});

router.delete('/delete-item/aca/:id', (req, res) => {
  const id = req.params.id;
  console.log("Deleting item with id3:", id);
  db2.query('DELETE FROM todoitems3 WHERE id3 = ?', [id], (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      res.status(500).send("Error deleting item");
      return;
    }
    console.log("Delete result:", result);
    db2.query('DELETE FROM todo_due WHERE list = "aca" AND item_id = ?', [id], () => {});
    res.send("Item deleted successfully");
  });
});

router.delete('/delete-item/cre/:id', (req, res) => {
  const id = req.params.id;
  console.log("Deleting item with id4:", id);
  db2.query('DELETE FROM todoitems4 WHERE id4 = ?', [id], (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      res.status(500).send("Error deleting item");
      return;
    }
    console.log("Delete result:", result);
    db2.query('DELETE FROM todo_due WHERE list = "cre" AND item_id = ?', [id], () => {});
    res.send("Item deleted successfully");
  });
});

router.delete('/delete-item/pre/:id', (req, res) => {
  const id = req.params.id;
  console.log("Deleting item with id5:", id);
  db2.query('DELETE FROM todoitems5 WHERE id5 = ?', [id], (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      res.status(500).send("Error deleting item");
      return;
    }
    console.log("Delete result:", result);
    db2.query('DELETE FROM todo_due WHERE list = "pre" AND item_id = ?', [id], () => {});
    res.send("Item deleted successfully");
  });
});

// Update endpoints
router.put('/update-item/web/:id', (req, res) => {
  const id = req.params.id;
  const { text1 } = req.body;
  db1.query('UPDATE todoitems1 SET itemDescription1 = ? WHERE id1 = ?', [text1, id], (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      res.status(500).send("Error updating item");
      return;
    }
    res.send("Item updated successfully");
  });
});

router.put('/update-item/aca/:id', (req, res) => {
  const id = req.params.id;
  const { text2 } = req.body;
  console.log("Updating item with id3:", id, "New text:", text2);
  db2.query('UPDATE todoitems3 SET itemDescription3 = ? WHERE id3 = ?', [text2, id], (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      res.status(500).send("Error updating item");
      return;
    }
    console.log("Update result:", result);
    res.send("Item updated successfully");
  });
});

router.put('/update-item/cre/:id', (req, res) => {
  const id = req.params.id;
  const { text3 } = req.body;
  console.log("Updating item with id4:", id, "New text:", text3);
  db2.query('UPDATE todoitems4 SET itemDescription4 = ? WHERE id4 = ?', [text3, id], (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      res.status(500).send("Error updating item");
      return;
    }
    console.log("Update result:", result);
    res.send("Item updated successfully");
  });
});

router.put('/update-item/pre/:id', (req, res) => {
  const id = req.params.id;
  const { text4 } = req.body;
  console.log("Updating item with id5:", id, "New text:", text4);
  db2.query('UPDATE todoitems5 SET itemDescription5 = ? WHERE id5 = ?', [text4, id], (err, result) => {
    if (err) {
      console.log("Error occurred:", err);
      res.status(500).send("Error updating item");
      return;
    }
    console.log("Update result:", result);
    res.send("Item updated successfully");
  });
});

// Serve frontend static files (so GET / returns the app)
const frontendPath = path.join(__dirname, '..', 'forntend');
app.use(express.static(frontendPath));

// mount the api router after static middleware
app.use('/', router);

app.listen(port,() => {
  console.log("server is running successfully on port", port);
  console.log('Serving static files from', frontendPath);
})

