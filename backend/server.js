const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const port = process.env.PORT;
const multer = require('multer');
const docx = require('docx-pdf'); 
const path = require("path");
const cors = require('cors')
app.use(cors())

// Ensure output folder exists
const outputDir = path.join(__dirname, "files");
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'word-file');
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  }
});

const upload = multer({ storage: storage });

app.post('/convertor', upload.single('wordfile'), function (req, res, next) {
  try {
    if (!req.file) {
      return res.status(400).send('No file uploaded.');
    }

    let outPath = path.join(outputDir, `${req.file.originalname}.pdf`);

    docx(req.file.path, outPath, function (err, result) {
      if (err) {
        console.log(err);
        return res.status(500).send('Conversion failed');
      }

      console.log('Conversion result:', result);

      res.download(outPath, (err) => {
        if (err) console.log(err);
        else console.log('File sent for download');
      });
    });
  } catch (error) {
    console.log(error);
    res.status(500).send('Server error');
  }
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
