const express = require('express');
const app = express();
const dotenv =  require('dotenv').config();
const port = process.env.PORT;
const multer = require('multer');
const docx = require('docx-pdf'); 
const path = require("path")

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'word-file')
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
    cb(null, file.orignalname)
  }
})

const upload = multer({ storage: storage })
 

app.post('/profile', upload.single('wordfile'), function (req, res, next) {
    try {
        if(!req.file){
            alert('No file uploaded.')
        };
        let outPath = path.join(__dirname,"files",`${req.file.originalname}.pdf`)
        docx(req.file.path,outPath,function(err,result){
          if(err){
            console.log(err);
          }
          res.download(outPath,()=>{
            alert('File downloaded')
          })
          console.log('result'+result);
        });
    } catch (error) {
        console.log(error)
    }
})







app.listen(()=>{
    console.log(`Listening on port ${port}`)
})