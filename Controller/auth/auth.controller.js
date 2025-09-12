import jwt from "jsonwebtoken";
import dns from "dns";
import bcrypt from "bcrypt";
import userModel from "../../Models/auth/auth.model.js";
import otpModel from "../../Models/auth/otp.model.js";
import Email from "../../Utils/email.js";

//TOKEN HELPERS 
const createAccessToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "2m" }); // 2 min
};

const createRefreshToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" }); // 7 days
};

//  HELPERS
const generateUniqueUsername = async (name) => {
  let uniqueName = name.replace(/\s+/g, "");
  let exists = await userModel.findOne({ userName: uniqueName });

  while (exists) {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    uniqueName = `${name.replace(/\s+/g, "")}${randomNum}`;
    exists = await userModel.findOne({ userName: uniqueName });
  }
  return uniqueName;
};

const generateReferralCode = async () => {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code;
  let exists;

  do {
    code = Array.from({ length: 8 }, () =>
      characters.charAt(Math.floor(Math.random() * characters.length))
    ).join("");
    exists = await userModel.findOne({ referralCode: code });
  } while (exists);

  return code;
};

async function validateEmailDomain(email) {
  const domain = email.split("@")[1];
  if (!domain) return false;
  try {
    const addresses = await dns.promises.resolveMx(domain);
    return addresses && addresses.length > 0;
  } catch {
    return false;
  }
}

//USER REGISTRATION 
const userRegister = async (req, res) => {
  try {
    let { name, country, currency, email, password, referredBy } = req.body;

    if (!name || !email || !country || !currency || !password) {
      return res.status(400).json({
        success: false,
        message: "Provide all required fields",
      });
    }

    if (password.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 8 characters long",
      });
    }

    const validDomain = await validateEmailDomain(email);
    if (!validDomain) {
      return res
        .status(400)
        .json({ success: false, message: "Please provide a valid email" });
    }

    if (referredBy) {
      const refUser = await userModel.findOne({ referralCode: referredBy });
      if (!refUser) referredBy = null;
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userName = await generateUniqueUsername(name);
    const referralCode = await generateReferralCode();

    const user = await userModel.create({
      name,
      country,
      currency,
      email,
      password: hashedPassword,
      userName,
      referralCode,
      referredBy,
      isVerified: false,
    });

   
    const otp = (Math.floor(100000 + Math.random() * 900000)).toString();

    await otpModel.create({
      userId: user._id,
      otp,
      isUsed: false,
      createdBy: user._id,
      expired: "15m", 
    });

    const emailP = new Email(user);
    await emailP.sendOtp(otp);

    const accessToken = createAccessToken(user._id);
    const refreshToken = createRefreshToken(user._id);

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production", 
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000, 
    });

    res.status(201).json({
      success: true,
      accessToken,
      user,
      message: "User registered, OTP sent for verification",
    });
  } catch (error) {
    console.error("Error in userRegister:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

//  USER LOGIN 
const userLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = await userModel.findOne({ email }).select("+password").lean();
    console.log(user)
    if (!user) {
      return res.status(400).json({ success: false, message: "No user with this email" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Password incorrect" });
    }
    // user = await userModel.findById(user._id).select("-password");
    delete user.password;
    const accessToken = createAccessToken(user._id);
    const refreshToken = createRefreshToken(user._id);

    // Set refresh token cookie
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      accessToken,
      user,
    });
  } catch (err) {
    console.error("Error in userLogin:", err);
    res.status(500).json({ success: false, message: "Problem occurred in login" });
  }
};

// REFRESH TOKEN 
const refreshAccessToken = async (req, res) => {
  const token = req.cookies.refreshToken;
  console.log(token);
  if (!token) {
    return res.status(401).json({ success:false, message: "No refresh token" });
  }
  jwt.verify(token, process.env.JWT_REFRESH_SECRET, (err, decoded) => {
    if (err) {
      return res
        .status(403)
        .json({ success: false, message: "Invalid refresh token" });
    }
    const accessToken = createAccessToken(decoded.id);
    res.json({ success: true, accessToken });
  });
};

export { userRegister, userLogin, refreshAccessToken };
