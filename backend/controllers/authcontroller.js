import User from "../models/User.js";
import admin from "../firebase.js";
import axios from "axios";

// ---------------------- EMAIL/PASSWORD SIGNUP ----------------------
export const signup = async (req, res) => {
  console.log("Signup request received:", req.body);

  try {
    const { name, username, email, password } = req.body;

    if (!name || !username || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    // Check if user already exists
    if (await User.findOne({ email }))
      return res.status(400).json({ message: "Email already registered" });
    if (await User.findOne({ username }))
      return res.status(400).json({ message: "Username already taken" });

    // Create user in Firebase Auth
    let firebaseUser;
    try {
      firebaseUser = await admin.auth().createUser({
        email,
        password,
        displayName: name,
      });
      console.log("Firebase user created:", firebaseUser.uid);
    } catch (err) {
      console.error("Firebase error:", err);
      return res.status(500).json({ message: "Firebase error: " + err.message });
    }

    // Save user in MongoDB
    const newUser = await User.create({ name, username, email });

    res.status(201).json({
      success: true,
      message: "Signup successful",
      user: newUser,
    });
  } catch (err) {
    console.error("Signup controller error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------------- EMAIL/PASSWORD LOGIN ----------------------
export const login = async (req, res) => {
  console.log("Login request received:", req.body);

  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    // Firebase REST API login
    let firebaseResponse;
    try {
      firebaseResponse = await axios.post(
        `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${process.env.FIREBASE_API_KEY}`,
        { email, password, returnSecureToken: true },
        { timeout: 5000 }
      );
    } catch (err) {
      console.error("Firebase login error:", err.response?.data || err.message);
      return res
        .status(400)
        .json({ message: err.response?.data?.error?.message || "Login failed" });
    }

    const { idToken, refreshToken } = firebaseResponse.data;

    // Get user from MongoDB
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found in database" });

    res.json({
      success: true,
      message: "Login successful",
      refreshToken,
      user,
    });
  } catch (err) {
    console.error("Login controller error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------------- GOOGLE LOGIN ----------------------
export const googleLogin = async (req, res) => {
  console.log("Google login request received:", req.body);

  try {
    const { idToken } = req.body; // ID token from frontend

    if (!idToken) return res.status(400).json({ message: "idToken is required" });

    // Verify Google ID token with Firebase Admin
    let decodedToken;
    try {
      decodedToken = await admin.auth().verifyIdToken(idToken);
      console.log("Decoded Google token:", decodedToken);
    } catch (err) {
      console.error("Firebase token verification error:", err);
      return res.status(401).json({ message: "Invalid Google token" });
    }

    const { uid, email, name, picture } = decodedToken;

    // Check if user exists in MongoDB
    let user = await User.findOne({ email });

    if (!user) {
      // Create new user
      user = await User.create({
        name,
        username: name.split(" ").join("").toLowerCase() + Math.random().toString(36).slice(-4),
        email,
        avatar: picture,
      });
      console.log("New user created in MongoDB:", user._id);
    }

    res.status(200).json({
      success: true,
      message: "Login successful",
      user,
    });
  } catch (err) {
    console.error("Google login controller error:", err);
    res.status(500).json({ message: "Server error" });
  }
};
