import { mockUsers } from "../db/mockdata.js";

const loginUser = (req, res) => {
  const { password, userName } = req.body;

  const findUser = mockUsers.find((user) => user.userName === userName);
  if (!findUser) return res.json({ message: "User not found" });
  req.session.user = findUser;
  
  res.status(200).json({
    data: findUser,
  });
};

const authenticatedUser = (req, res) =>{
    req.sessionStore.get(req.session.id, (err, session) => {
        console.log(session)
    })
    const userSession = req.session.user;     
    if(userSession ? res.status(200).json({message: 'user authenticated', data: userSession}) : res.status(401).json({message: "user not found"}));
}
export { loginUser, authenticatedUser };
