import FatuboDB from "../Model/connect.js";
import { CreateUser, insertUser, selectUsers, selectUserById, selectUserByEmail } from "../Model/users.modal.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const CreateUsersTable = FatuboDB.run(CreateUser, (err) => {
  if (err) {
    console.error("Error creating users table:", err.message);
  } else {
    console.log("Users table created or already exists.");
  }
});

const createNewUser = (req, res) => {
  const { full_name, email, password, role } = req.body;

  if (!full_name || !email || !password || !role) {
    return res.status(400).json({ error: "All fields are required" });
  }

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      console.error("Error hashing password:", err.message);
      return res.status(500).json({ error: "Failed to create new user" });
    }

    FatuboDB.run(insertUser, [full_name, email, hashedPassword, role], (err) => {
      if (err) {
        console.error("Error creating new user:", err.message);
        res.status(500).json({ error: "Failed to create new user" });
      } else {
        console.log("New user created successfully.");
        res.send("User created successfully");
      }
    });
  });
};

const getAllUsers = (req, res) => {
  FatuboDB.all(selectUsers, [], (err, rows) => {
    if (err) {
      console.error("Error fetching users:", err.message);
      res.status(500).json({ error: "Failed to fetch users" });
    } else {
      res.json(rows);
    }
  });
};

const getUserById = (req, res) => {
  const { id } = req.params;
  FatuboDB.get(selectUserById, [id], (err, row) => {
    if (err) {
      console.error("Error fetching user by id:", err.message);
      res.status(500).json({ error: "Failed to fetch user" });
    } else if (!row) {
      res.status(404).json({ error: "User not found" });
    } else {
      res.json(row);
    }
  });
};

const loginUser = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  FatuboDB.get(selectUserByEmail, [email], (err, user) => {
    if (err) {
      console.error("Error fetching user:", err.message);
      return res.status(500).json({ error: "Failed to login" });
    }

    if (!user) {
      return res.status(401).json({ error: "Invalid email or password" });
    }

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        console.error("Error comparing passwords:", err.message);
        return res.status(500).json({ error: "Failed to login" });
      }

      if (!isMatch) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role, full_name: user.full_name },
        process.env.JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.json({ 
        message: "Login successful", 
        token,
        user: { id: user.id, full_name: user.full_name, email: user.email, role: user.role }
      });
    });
  });
};

export { CreateUsersTable, createNewUser, getAllUsers, getUserById, loginUser };
