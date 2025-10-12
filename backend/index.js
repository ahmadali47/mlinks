import express from 'express';
import session from 'express-session';
import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import dotenv from 'dotenv';
import cors from 'cors';
import './db.js';
import User from './models/User.js';
import Profile from './models/Profile.js';
import MongoStore from 'connect-mongo';

dotenv.config();

const app = express();
// app.set('trust proxy', 1);

const FRONTEND_URL = process.env.FRONT_URL;
const isProduction = process.env.NODE_ENV === 'production';

// CORS configuration
app.use(cors({
    origin: FRONTEND_URL,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
}));

// app.use(express.json());
app.use(express.json({ limit: '5mb' }));  // to handle large base64 images

// Session configuration for local development
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
    mongoUrl: process.env.MONGO_URI, 
    collectionName: 'sessions'
  }),
    cookie: {
        httpOnly: true,
        secure: isProduction, // false for localhost, true for production
        sameSite: isProduction ? 'none' : 'lax', // 'lax' for localhost
        maxAge: 24 * 60 * 60 * 1000
    }
}));

app.use(passport.initialize());
app.use(passport.session());

// Passport Google strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: `${process.env.BACK_URL}/auth/google/callback`
}, async (accessToken, refreshToken, profile, done) => {
    try {
        let user = await User.findOne({ googleId: profile.id });
        if (!user) {
            user = await User.create({
                googleId: profile.id,
                email: profile.emails[0].value,
                name: profile.displayName,
                picture: profile.photos[0].value
            });

            let uName = '';
            let unVal = (profile.emails[0].value).split("@")[0];
            // console.log(unVal);
            let found = await Profile.findOne({ username: unVal });
            // console.log(unVal, found);

            (!found) ? (uName = unVal) : ('') ;

            // Create Profile with the same data
            await Profile.create({
                email: profile.emails[0].value,
                displayName: profile.displayName,
                picture: profile.photos[0].value,
                username: uName
            });

        }
        done(null, user);
    } catch (err) {
        done(err, null);
    }
}));

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (err) {
        done(err, null);
    }
});

// Routes
app.get('/auth/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
);

app.get('/auth/google/callback',
    passport.authenticate('google', { failureRedirect: FRONTEND_URL }),
    (req, res) => {
        res.redirect(`${FRONTEND_URL}/admin`);
    }
);

app.get('/api/user', async (req, res) => {

    try {

        if (!req.user) return res.status(401).json({ message: 'Not logged in' });

        const { _id, name, email, picture } = req.user;

        const mUser = { name, email, picture };
        const profile = await Profile.findOne({ email: email });

        res.json({ mUser, profile });

    } catch (err) {
        res.status(500).json({ message: 'Server error' });
    }


    //   res.json({ message: "success" });
});

app.post('/api/logout', (req, res) => {
    req.logout((err) => {
        if (err) return res.status(500).json({ message: 'Error logging out' });
        res.json({ message: 'Logged out successfully' });
    });
});









// profile route to create or update profile
app.post('/api/profile', async (req, res) => {
    try {
        const { email, username, displayName, picture, desc, links } = req.body;

        const updatedProfile = await Profile.findOneAndUpdate(
            { email },
            { username, displayName, picture, desc, links },
            { new: true, upsert: true }
        );
        res.json({ message: 'Profile updated', profile: updatedProfile });
    } catch (err) {
        console.error('Profile update error:', err);
        res.status(500).json({ message: 'Server error' });
    }
});





// send profile data to the front
app.get("/api/:username", async(req, res) => {
    try{
        const {username} = req.params;
        const user = await Profile.findOne({username: username}); 

        if(!user){
            return res.status(404).json({message: "user not found"});
        }
        
        // console.log(user);
        res.json(user);

    }catch (error) {
        console.log(error);
        res.status(500).json({message: "server not found"});
    }
});








// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'Server is running' });
});

app.listen(process.env.PORT, () => {
    console.log(`Server running on http://localhost:${process.env.PORT}`);
});