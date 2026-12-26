let asr;
export async function run(pcm,status){
  const {pipeline,env}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1/dist/transformers.min.js');
  env.allowLocalModels=false;
  const mobile=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent);
  const model=mobile?'onnx-community/whisper-base_timestamped':'onnx-community/whisper-small_timestamped';
  asr??=await pipeline('automatic-speech-recognition',model,{dtype:'q8',device:'wasm',
    progress_callback:p=>{if(p.status==='progress'&&p.file.endsWith('.onnx'))status('Descargando la IA (solo la primera vez)… '+Math.round(p.progress)+' %')}});
  status('Escuchando lo que dices… puede tardar unos minutos.');
  await new Promise(r=>setTimeout(r,50));
  const out=await asr(pcm,{language:'spanish',task:'transcribe',return_timestamps:'word',chunk_length_s:30,stride_length_s:5});
  return out.chunks.map(c=>({t:c.text.trim(),s:c.timestamp[0],e:c.timestamp[1]??c.timestamp[0]+.3})).filter(w=>w.t);
}
