import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs'; 
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import Email from '../../Utils/email.js';

  

const prisma = new PrismaClient();

// Function to create the refresh token
const createAccessToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "15m" }); //15 minute 
};
export const createRefreshToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
};

const userRegister = async (req, res) => {
  try {
    const { firstName, lastName, email, phoneNumber, password } = req.body;

    // ✅ Validate request body
    if (!firstName || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "First name, email, and password are required"
      });
    }

    // ✅ Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return res.status(409).json({ success: false, message: "Email already registered" });
    }

    // ✅ Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // ✅ Generate OTP
    const otp = crypto.randomInt(100000, 999999).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

    // ✅ Save OTP
    await prisma.otp.create({
      data: { email, otp, expiresAt },
    });

    // ✅ Create user
    const newUser = await prisma.user.create({
      data: {
        firstName,
        lastName,
        email,
        phoneNumber,
        password: hashedPassword,
        isVerified: false,
      },
    });

    // ✅ Send OTP email
    const emailSender = new Email({ email, firstName });
    await emailSender.sendOtp(otp);

    // ✅ Create refresh token
    const accessToken  = createAccessToken(newUser.id);
    const refreshToken = createRefreshToken(newUser.id);
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'Lax',
      maxAge: 15 * 60 * 1000,
    });




    //  Send response
    return res.status(201).json({
      success: true,
      message: "User registered successfully. Please verify your email using the OTP sent.",
      user: {
        id: newUser.id,
        email: newUser.email,
        firstName: newUser.firstName,
      },
      refreshToken,
    });

  } catch (error) {
    console.error("Registration error:", error);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
};


const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ success: false, message: 'Email and OTP are required' });
    }

    // Find user by email
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (user.isVerified) {
      return res.status(400).json({ success: false, message: 'User already verified' });
    }

    // Find OTP record for this email and otp that is not expired yet
    const otpRecord = await prisma.otp.findFirst({
      where: {
        email,
        otp,
        expiresAt: {
          gt: new Date(), // OTP not expired
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    if (!otpRecord) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP' });
    }

    // Mark user as verified
    await prisma.user.update({
      where: { email },
      data: { isVerified: true },
  });

    //Delete OTP after successful verification
    await prisma.otp.delete({
      where: { id: otpRecord.id },
    });

    return res.status(200).json({
      success: true,
      message: 'Email verified successfully',
    });
  } catch (error) {
    console.error('OTP verification error:', error);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};




//login
const userLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }

    // Find user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Auto-verify user if not verified
    if (!user.isVerified) {
      await prisma.user.update({
        where: { email },
        data: { isVerified: true },
      });
    }

   const accessToken=  createAccessToken (user.id);
  const refreshToken = createRefreshToken(user.id);
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'Lax',
      maxAge: 15 * 60 * 1000,
    });
    

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      refreshToken,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phoneNumber: user.phoneNumber,
        isVerified: true,
        
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    // return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

const refreshAccessToken = (req, res) => {
  try {
    
    const token = req.body.refreshToken || req.cookies.refreshToken;
    if (!token) return res.status(401).json({ success: false, message: 'Refresh token missing' });

  
    const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);

    
    const accessToken = createAccessToken(decoded.id);

   
    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: 'lax',
      maxAge: 15 * 60 * 1000, // 15 minutes
    });

    
    res.status(200).json({ success: true, accessToken });
  } catch (err) {
    console.error('Refresh token error:', err);
    res.status(403).json({ success: false, message: 'Invalid refresh token' });
  }
};



export {userRegister , verifyOtp, userLogin , refreshAccessToken }
