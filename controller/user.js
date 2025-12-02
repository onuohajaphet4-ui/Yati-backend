import booking from "../model/user.js"

//booking 
 export const createBooking  = async (req, res) => {
    
   
    try {
        const newBook = await 
    booking.create(req.body)
    
    res.status(201).json({
        success: true ,
        message:"Email Already Exist",
        data:newBook 
    })
    } catch (error) {
        res.status(500).json({message:"Sever Error", error})
    }
 }

 //get all booking
  export const getBooking  = async (req, res) => {
    try {
        const book = await 
        booking.find().sort ({createdAt: -1})

        res.status(201).json({
        success: true ,
        data:book 
    })
    } catch (error) {
        res.status(500).json({message:"Sever Error", error})
    }
  }

  //Delete a bookin 
   export const deleteBooking  = async (req, res) => {
    try {
        const id  = req.params.id
        const remove = await booking.findByIdAndDelete(id)
        if(!remove) return res.status(400).json({
            success:false,
            message: 'Booking deleted'})

        res.status(201).json({
        success: true ,
        data:book 
    })
    } catch (error) {
        res.status(500).json({message:"Sever Error", error})
    }
  }
