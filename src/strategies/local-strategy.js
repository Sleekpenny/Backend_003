import passport from "passport"
import { Strategy } from "passport-local"
import { mockUsers } from "../db/mockdata.js"
import { User } from "../schemas/user-schema.js";
import { comparePassword } from "../utils/helpers.js";

// user found, save user in the session
passport.serializeUser((user, done) =>{
    console.log('Inisde the user ',user)
    done(null, user.id)
});

//unpacked save user detailed and save the user object in the session
passport.deserializeUser( async (id, done ) =>{
    console.log('deserialized User clicked', id)
    try {
        const findUser = await User.findById(id);
        if (!findUser) throw new Error ("User not found");
        done(null, findUser);
    } catch(e) {
        done(e, null)
    }
})

export default passport.use( new Strategy( async (username, password, done) =>{
    try { 
        const findUser  = await User.findOne({ username });
        if(!findUser) throw new Error ("User not found");
        if (!comparePassword(password, findUser.password)) throw new Error ("Wrong credentials") 
        done(null, findUser);
    } catch (e) {
        done(e, null)
    }
}))