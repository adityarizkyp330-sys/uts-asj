const express = require("express")
const multer = require("multer")
const Minio = require("minio")
const cors = require("cors")

const app = express()
app.use(cors())

const upload = multer({ dest: "uploads/" })

const minioClient = new Minio.Client({
  endPoint: "minio",
  port: 9000,
  useSSL: false,
  accessKey: "minioadmin",
  secretKey: "minioadmin"
})

const bucket = "foto"

// cek bucket
minioClient.bucketExists(bucket,(err,exists)=>{
  if(err) return console.log(err)

  if(!exists){
    minioClient.makeBucket(bucket,"us-east-1",function(err){
      if(err) return console.log(err)
      console.log("Bucket berhasil dibuat")
    })
  }
})

// upload
app.post("/upload", upload.single("foto"), async (req,res)=>{

  const file = req.file

  await minioClient.fPutObject(bucket,file.originalname,file.path)

  res.send("Upload berhasil")
})

// list file
app.get("/files",(req,res)=>{

  let files=[]

  const stream = minioClient.listObjects(bucket,"",true)

  stream.on("data",(obj)=>{
    files.push(obj.name)
  })

  stream.on("end",()=>{
    res.json(files)
  })

})

app.listen(8080,()=>{
  console.log("API berjalan di port 8080")
})
