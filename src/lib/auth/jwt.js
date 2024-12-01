var jwt = require('jsonwebtoken')
const dotenv = require('dotenv');

dotenv.config();

function getJWTScope(token) {
    try {
        const secret = process.env.JWT_SECRET;
        const payload = jwt.verify(token, secret);  
        console.log("Decoded Payload:", payload); 

        if (!payload.scope) {
            throw new Error('Scope is missing in the token');
        }
        return payload.scope;
    } catch (error) {
        console.error('Error verifying JWT:', error.message);
        throw new Error('Invalid token');
    }
}



async function isUser(ctx, next){
    await next();
    var token = ctx.request.header.authorization.split(' ')[1];
    var scope = getJWTScope(token);
    ctx.assert(scope.includes('user'), 403, "You're not a user");
}

async function isAdmin(ctx, next){
    await next();
    var token = ctx.request.header.authorization.split(' ')[1];
    var scope = getJWTScope(token);
    ctx.assert(scope.includes('admin'), 403, "You're not a admin");
}

module.exports = {
    isUser, isAdmin
};