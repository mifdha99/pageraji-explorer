export function androidVideo(link:HTMLAnchorElement,file:Blob,msg:(status:string)=>void){
    const sink=(window as any).PagerajiVideo;
    if(sink)link.onclick=async e=>{
      e.preventDefault();
      if(!file.size||file.size>256*1024*1024){msg('Video harus lebih kecil dari 256 MB.');return}
      if(!sink.start(link.download)){msg('Selesaikan penyimpanan video sebelumnya.');return}
      try{
        for(let offset=0;offset<file.size;offset+=32768){
          const part=await file.slice(offset,offset+32768).arrayBuffer();
          if(!sink.append(btoa(String.fromCharCode(...new Uint8Array(part)))))throw Error();
        }
        sink.finish();
      }catch{sink.cancel();msg('Gagal menyimpan video. Periksa ruang penyimpanan.')}
    };
}
