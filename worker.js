import {run} from './asr.js';
onmessage=async e=>{
  try{postMessage({words:await run(e.data,status=>postMessage({status}))})}
  catch(err){postMessage({error:String(err?.message||err)})}
};
