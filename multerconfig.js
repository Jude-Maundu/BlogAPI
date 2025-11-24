// multer handles file uploads
// it decides on the destination/name/filetype

import multer from "multer";

const storage=multer.diskStorage(
    // where to store the file
    {
        destination:(req,file,cb)=>{cb(null,"uploads/");},
        filename:(req,file,cb)=>{cb(null,Date.now()+"-"+file.originalname)},
       }
)

// create a multer helper for export

const upload=multer({storage});

export default upload;          