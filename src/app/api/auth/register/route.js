// import { NextResponse } from 'next/server';
// import bcrypt from 'bcryptjs';
// import connectDB from '@/lib/mongodb';
// import User from '@/models/User';

// export async function POST(req) {
//   await connectDB();
//   const { username, password } = await req.json();

//   const hashedPassword = await bcrypt.hash(password, 10);
//   const userExists = await User.findOne({ username });
//   if (userExists) return NextResponse.json({ error: "User exists" }, { status: 400 });

//   const user = await User.create({ username, password: hashedPassword });
//   return NextResponse.json({ message: "User registered", user: { username: user.username } }, { status: 201 });
// }


import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { User } from "@/models/User";

export async function POST(req) {
  await connectDB();
  const { username, password } = await req.json();

  // Check if user already exists
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return NextResponse.json({ error: "User already exists" }, { status: 400 });
  }

  const newUser = new User({
    username,
    password, // 🔴 No hashing
  });

  await newUser.save();

  return NextResponse.json({ message: "User registered successfully" });
}
