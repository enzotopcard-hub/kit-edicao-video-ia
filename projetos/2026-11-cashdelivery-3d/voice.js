const fs=require('fs');
const tts=require('google-tts-api');
(async()=>{
 const parts=[
  'Brejetuba, e se o delivery da cidade estivesse todo conectado?',
  'Hoje, muitos pedidos chegam pelo WhatsApp e por cardápios digitais. Com o CashDelivery, clientes encontram as lojas locais em um só lugar.',
  'Para o lojista, é custo fixo para participar do delivery da cidade. O pedido chega à loja e pode ser impresso automaticamente, pronto para preparar.',
  'E começar é simples: preencha o formulário, envie uma foto do cardápio e, em até dois dias, sua loja fica pronta para vender.',
  'Você ainda pode oferecer cashback e incentivar o cliente a voltar.',
  'CashDelivery. Cash de cashback. Delivery para entregar. Brejetuba conectada pelo CashDelivery. Cadastre sua loja.'
 ];
 fs.mkdirSync('audio',{recursive:true});
 for(let i=0;i<parts.length;i++){
  const url=tts.getAudioUrl(parts[i],{lang:'pt-br',slow:false});
  const response=await fetch(url);if(!response.ok)throw new Error(`Google TTS ${response.status}`);
  fs.writeFileSync(`audio/voice-${String(i+1).padStart(2,'0')}.mp3`,Buffer.from(await response.arrayBuffer()));
  console.log(`voice ${i+1}/${parts.length}`);
 }
 fs.writeFileSync('audio/concat.txt',parts.map((_,i)=>`file 'voice-${String(i+1).padStart(2,'0')}.mp3'`).join('\n'));
})();
