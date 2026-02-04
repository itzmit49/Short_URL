const express=require("express");
const router=express.Router();
const {handleGenerateNewShortURl, handleRedirect,handleGetAnalytics}=require("../controllers/url")

router.post('/',handleGenerateNewShortURl);
router.get('/:shortId',handleRedirect);
router.get('/analytics/:shortId',handleGetAnalytics)


module.exports=router