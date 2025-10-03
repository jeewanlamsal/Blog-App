const jwt=require('jsonwebtoken');
module.exports=function(req,res,next){
    const token=req.header("Authorization")?.split(" ")[1];
    //reads authorization header from request
    //split(" ")[1]= removes bearer and keeps only the token
    //?. optional chaining (avoids if header is missing)

if(!token) return res.status(401).json({error: 'Access denied'});
try{
    const verified=jwt.verify(token, process.env.JWT_SECRET);
    //decodes the token and checks if it`s valid using the same secret you used in login
    req.user=verified.id;
    next();
} catch{
    res.status(400).json({error: 'Invalid token'});
}
};