
const route_handler=(req ,res,next)=>{
   try {
      res.status(404).json({
         message:'Route not found'
      })
   } catch (error) {
      res.status(500).json({
         message:"server error",
         error:error.message
      })
   }
}
export default route_handler;