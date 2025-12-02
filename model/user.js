import mongoose from "mongoose";
const bookingSchmema = new mongoose.Schema(
    {
        date: String,
        time: String,
        service: String,
        barber: String,
        name: String,
        paymentMode: String,
        phoneNumber: String,
        address: String,
        createdAt: {type:Date, default:Date.now}
    }, 
    
)

const booking = mongoose.model("booking", bookingSchmema)
export default booking