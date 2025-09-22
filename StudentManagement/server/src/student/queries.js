const getStudents = "select * from students";

const getStudentById = "select * from students where id = $1";

const addStudent =
  "insert into students (name, email, age, dob) values($1,$2,$3,$4) returning *";

const checkEmailExits = "select s from students s where s.email = $1";

const updateStudent =
  "update students set name = $1, email = $2, age = $3, dob = $4 where id = $5";
  
const removeStudent = "delete from students where id = $1";

export default {
  getStudents,
  getStudentById,
  addStudent,
  checkEmailExits,
  removeStudent,
  updateStudent,
};
