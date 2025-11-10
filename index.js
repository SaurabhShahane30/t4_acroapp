const express=require("express");
const cors=require("cors");
const mysql=require("mysql2");

const app =express();
app.use(cors());
app.use(express.json());

const con=mysql.createConnection({
	host:"mysql-quotes-saur30805-fb22aug25.b.aivencloud.com",
	user:"avnadmin",
	password:"AVNS_wQO4Bo_7CUFKb71H5g9",
	database:"defaultdb",
	port: 19014
});

app.get("/qc/:category", (req, res) => {
  let sql = "SELECT * FROM quotes_1oct25 WHERE category = ? ORDER BY RAND() LIMIT 1";
  let data = [req.params.category];
  con.query(sql, data, (error, result) => {
      if (error) res.send(error);
      else res.send(result);
  });
});



app.listen(9000,()=>{console.log("ready to serve @9000");})
	