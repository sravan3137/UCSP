const jwt = require('jsonwebtoken');

function verify(req,res,next) {
    const token = req.cookies.token;
    console.log("VR: ",req.body);
    // console.log("R: ",req.cookies);
    // console.log("AA: ",req.headers.authorization);
    if(!token) {
        console.log("NO Token got in verfication.js");
        return res.status(400).json({message:"unauthorized"});
    }
    try{

        const decoded = jwt.verify(token,process.env.JWT_SCERETKEY_1);
        req.user=decoded;
        // console.log("Jwt verified in verfication.js");
        next();
    }catch(e) {
        console.log("Invalid Token in verification.js");
        return res.status(403).json({message:"Invalid Token"});
    }
}
console.log("V: ",typeof verify);
module.exports= {verify};