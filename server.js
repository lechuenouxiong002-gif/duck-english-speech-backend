const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 3000;
const SPEECH_KEY = process.env.SPEECH_KEY;
const SPEECH_REGION = process.env.SPEECH_REGION;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || "*";
app.use(cors({origin: ALLOWED_ORIGIN === "*" ? true : ALLOWED_ORIGIN.split(",").map(x=>x.trim())}));
app.get("/api/health", (_req,res)=>res.json({ok:true,service:"duck-speech-token",configured:!!(SPEECH_KEY&&SPEECH_REGION)}));
app.get("/api/speech-token", async (_req,res)=>{
 if(!SPEECH_KEY||!SPEECH_REGION)return res.status(503).json({error:"Speech service is not configured. Set SPEECH_KEY and SPEECH_REGION on the backend host."});
 try{
  const r=await fetch(`https://${SPEECH_REGION}.api.cognitive.microsoft.com/sts/v1.0/issueToken`,{method:"POST",headers:{"Ocp-Apim-Subscription-Key":SPEECH_KEY,"Content-Length":"0"}});
  if(!r.ok)return res.status(502).json({error:"Azure token request failed."});
  res.setHeader("Cache-Control","no-store");res.json({token:await r.text(),region:SPEECH_REGION});
 }catch(e){res.status(500).json({error:"Speech token service unavailable."});}
});
app.listen(PORT,()=>console.log(`Speech backend listening on ${PORT}`));
