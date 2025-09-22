import pool from "../../db.js";
import queries from "./queries.js";

// DISPLAY STUDENTS
const getStudents = (req, res) => {
  pool.query(queries.getStudents, (error, results) => {
    if (error) throw error;
    return res.status(200).json(results.rows);
  });
};

// DISPLAY STUDENTS BY ID
const getStudentById = (req, res) => {
  const id = parseInt(req.params.id);
  pool.query(queries.getStudentById, [id], (error, results) => {
    if (error) throw error;
    return res.status(200).json(results.rows);
  });
};

// ADD STUDENTS
const addStudent = (req, res) => {
  const { name, email, age, dob } = req.body;

  //CHECKS IF EMAIL EXITS
  pool.query(queries.checkEmailExits, [email], (error, results) => {
    if (results.rows.length) {
      return res.send("Email already exits.");
    } else {
      pool.query(
        queries.addStudent,
        [name, email, age, dob],
        (error, results) => {
          if (error) throw error;
          return res
            .status(201)
            .json(`User added with ID: ${results.rows[0].id}`);
        }
      );
    }
  });

  // ADDS STUDENT IF EMAIL DOES NOT EXIST DATABASE
};

// UPDATE STUDENT
const updateStudent = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, age, dob } = req.body;

  pool.query(queries.getStudentById, [id], (error, results) => {
    const noStudentFound = !results.rows.length;
    if (noStudentFound) {
      return res.send(`Student does not exist in the database`);
    } else {
      pool.query(
        queries.updateStudent,
        [name, email, age, dob, id],
        (error, results) => {
          if (error) throw error;
          return res.json(`User Updated Successfully `);
        }
      );
    }
  });
};

// REMOVE STUDENT FROM DATABASE
const removeStudent = (req, res) => {
  const id = parseInt(req.params.id);

  pool.query(queries.getStudentById, [id], (error, results) => {
    const noStudentFound = !results?.rows?.length;

    if (noStudentFound) {
      res.status(404).send(`Student does not exist in the database`);
    } else {
      pool.query(queries.removeStudent, [id], (error, results) => {
        if (error) throw error;
        res.status(200).send(`Student deleted with ID: ${id}`);
      });
    }
  });
};

export default {
  getStudents,
  getStudentById,
  addStudent,
  removeStudent,
  updateStudent,
};
