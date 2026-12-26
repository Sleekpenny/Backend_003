import passport from "passport"
import { Strategy } from "passport-local"
import { mockUsers } from "../db/mockdata.js"
// user found, save user in the session
passport.serializeUser((user, done) =>{
    console.log('Inisde the user ',user)
    done(null, user.id)
});

//unpacked save user detailed and save the user object in the session
passport.deserializeUser((id, done ) =>{
    console.log('deserialized User clicked', id)
    try {
        const findUser = mockUsers.find((user) => user.id === id);
        if (!findUser) throw new Error ("User not found");
        done(null, findUser);
    } catch(e) {
        done(e, null)
    }
})

export default passport.use( new Strategy((username, password, done) =>{
    try { 
        const findUser  = mockUsers.find((user) => user.userName === username);
        if(!findUser && findUser.password !== password) throw new Error ("Wrong credentials");

        done(null, findUser);
    } catch (e) {
        done(e, null)
    }
}))