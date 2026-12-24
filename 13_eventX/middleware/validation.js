import registerSchema from "../src/features/user/zod.js";
import httpError from "./httpError.js";

const validate = (schema) => async function (email,password) {
    try {
        const {error} = schema.validate(req.body);

         if(error){
            return next(new httpError(error.details[0].message));
         }
     
    } catch (error) {
        throw new Error(error.message);
    }
}
export default validate;