import {email, z} from "zod"
import { ParseStatus } from "zod/v3";

const userSchema = z.object({

    name:z.string().min(3,"name must be at last 3 characters").max(50,"Name cannot exceed 50 characters"),
    email:z.string.email("Invalid Email address"),
    password:z.string().min(6,"password must ne at least 6 character").max(50,"password cannot exceed 50 character"),
    phone:z.regex(/^[0-9]{10}$/,"phone must be exactly 10 digits"),
    role:z.enum(["customer", "admin", "organizer", "staff"]).default("customer"),
    isVerified:z.boolean().default(false),
    isActive:z.enum(["active", "inactive", "disabled"]).default("active")
    

});

export default userSchema;