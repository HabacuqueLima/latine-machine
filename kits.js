/* Sound kits. The Latin kit belongs to this project; the others, and the synthesis, come from Dream Machine V. */
const KITS={
 'latin':{name:'Latin Percussion',alt:{},sounds:{cl:['claves','Claves'],cb:['bell','Bell'],bd:['conga-l','Conga Low'],sd:['conga-m','Conga Mute'],cp:['timbale','Timbale'],ch:['cabasa','Cabasa'],oh:['guiro','Guiro'],lt:['bongo-l','Bongo Low'],mt:['conga-h','Conga Open'],ht:['bongo-h','Bongo High']}},
 'tr-707':{name:'TR-707',alt:{},sounds:{bd:['BassDrum1','Bass Drum 1'],bd2:['BassDrum2','Bass Drum 2'],sd:['Snare1','Snare Drum 1'],sd2:['Snare2','Snare Drum 2'],lt:['LowTom','Low Tom'],mt:['MedTom','Mid Tom'],ht:['HiTom','Hi Tom'],rs:['RimShot','Rimshot'],cb:['CowBell','Cowbell'],cp:['HandClap','Hand Clap'],tb:['Tamb','Tambourine'],ch:['HhC','Closed Hi-Hat'],oh:['HhO','Open Hi-Hat'],cr:['Crash','Crash'],rd:['Ride','Ride']}},
 'tr-808':{name:'TR-808',alt:{'tb': 'ma', 'rd': 'cr'},sounds:{bd:['BD5050','Bass Drum'],bd2:['BD5010','Bass Drum Long'],sd:['SD5050','Snare Drum'],sd2:['SD7575','Snare Drum Snappy'],lt:['LT50','Low Tom'],mt:['MT50','Mid Tom'],ht:['HT50','Hi Tom'],lc:['LC50','Low Conga'],mc:['MC50','Mid Conga'],hc:['HC50','Hi Conga'],rs:['RS','Rimshot'],cl:['CL','Claves'],cb:['CB','Cowbell'],cp:['CP','Hand Clap'],ma:['MA','Maracas'],ch:['CH','Closed Hi-Hat'],oh:['OH50','Open Hi-Hat'],cr:['CY5050','Cymbal']}},
 'linndrum':{name:'LinnDrum',alt:{'cl': 'rs'},sounds:{bd:['kick','Bass Drum 1'],bd2:['kick-alt','Bass Drum 2'],sd:['snare-m','Snare Drum'],sd2:['snare-l','Snare Drum Low'],sd3:['snare-h','Snare Drum High'],lt:['tom-l','Low Tom'],mt:['tom-m','Mid Tom'],ht:['tom-h','Hi Tom'],lc:['conga-l','Low Conga'],mc:['conga-m','Mid Conga'],hc:['conga-h','Hi Conga'],rs:['stick-m','Sidestick'],cb:['cowb','Cowbell'],cp:['clap','Hand Clap'],ma:['cabasa','Cabasa'],tb:['tamb','Tambourine'],ch:['hihat-closed','Closed Hi-Hat'],oh:['hihat-open','Open Hi-Hat'],cr:['crash','Crash'],rd:['ride','Ride']}},
 'cr-78':{name:'CR-78',alt:{'cp': 'tb', 'oh': 'me', 'lt': 'lc', 'mt': 'mc', 'ht': 'hc', 'cl': 'rs', 'ma': 'ch', 'rd': 'cr', 'sd3': 'sd2'},sounds:{bd:['kick','Bass Drum'],bd2:['kick-accent','Bass Drum Accent'],sd:['snare','Snare Drum'],sd2:['snare-accent','Snare Drum Accent'],lc:['conga-l','Low Conga'],mc:['bongo-l','Low Bongo'],hc:['bongo-h','Hi Bongo'],rs:['rim','Rimshot'],cb:['cowbell','Cowbell'],ch:['hihat','Hi-Hat'],me:['hihat-metal','Metallic'],tb:['tamb-short','Tambourine'],tb2:['tamb-long','Tambourine Long'],gu:['guiro-short','Guiro'],gu2:['guiro-long','Guiro Long'],cr:['cymbal','Cymbal']}},
 'tr-505':{name:'TR-505',alt:{},sounds:{bd:['kick','Bass Drum'],sd:['snare','Snare Drum'],lt:['tom-l','Low Tom'],mt:['tom-m','Mid Tom'],ht:['tom-h','Hi Tom'],lc:['conga-l','Low Conga'],hc:['conga-h','Hi Conga'],ti:['timbal','Timbale'],rs:['rim','Rimshot'],cb:['cowb-l','Low Cowbell'],cb2:['cowb-h','Hi Cowbell'],cp:['clap','Hand Clap'],ch:['hihat-closed','Closed Hi-Hat'],oh:['hihat-open','Open Hi-Hat'],cr:['crash','Crash'],rd:['ride','Ride']}},
};
/* ---------- Synthesized machines (Mini Pops mixes samples and synthesis, marked with *) ----------
   Each sound is a sum of layers. f: frequency, to: final frequency, g: glide time, d: decay, a: level, at: attack.
   w: wave (sin, tri, sq). fm/i/di: FM ratio, index and decay. fold: wavefolder. gate: low-pass gate, the woody Buchla "plonk".
   n: noise filtered (lp, bp, hp) at f with q; b: bursts, as in a clap. fs: sum of square waves, for metals. bits/rate: vintage converter. */
const METAL=[205,304,370,522,540,800];
const SYNTHS={
 'dmx':{name:'DMX',bits:8,rate:26000,alt:{cb:'rs',cl:'rs',lc:'lt',mc:'mt',hc:'ht'},sounds:{
  bd:['Bass Drum',[{f:150,to:58,g:.018,d:.3},{n:'lp',f:3500,d:.012,a:.5}]],
  bd2:['Bass Drum Accent',[{f:210,to:62,g:.022,d:.36,w:'tri'},{n:'lp',f:5000,d:.018,a:.7}]],
  sd:['Snare Drum',[{f:260,to:185,g:.02,d:.16,w:'tri',a:.8},{n:'bp',f:2600,q:.6,d:.24,a:.9},{n:'hp',f:5500,d:.12,a:.35}]],
  sd2:['Snare Drum Accent',[{f:320,to:200,g:.02,d:.18,w:'tri'},{n:'bp',f:3300,q:.5,d:.32},{n:'hp',f:6000,d:.18,a:.5}]],
  lt:['Low Tom',[{f:125,to:82,g:.07,d:.55},{n:'bp',f:900,q:.8,d:.06,a:.35}]],
  mt:['Mid Tom',[{f:180,to:120,g:.06,d:.48},{n:'bp',f:1200,q:.8,d:.06,a:.35}]],
  ht:['Hi Tom',[{f:260,to:175,g:.05,d:.4},{n:'bp',f:1600,q:.8,d:.05,a:.35}]],
  rs:['Rimshot',[{f:1650,d:.03,w:'tri'},{f:520,d:.05,w:'tri',a:.7},{n:'bp',f:3000,d:.012,a:.8}]],
  cp:['Hand Clap',[{n:'bp',f:1500,q:1.1,d:.2,b:[0,.011,.021,.032]},{n:'hp',f:4000,d:.06,a:.25,b:[0,.011,.021,.032]}]],
  ma:['Shaker',[{n:'bp',f:6500,q:1.2,d:.09,at:.014}]],
  tb:['Tambourine',[{fs:[3100,4270,5380,6890],d:.14,a:.35,hp:5000},{n:'hp',f:8000,d:.2,a:.6}]],
  ch:['Closed Hi-Hat',[{n:'hp',f:7500,d:.075},{fs:METAL.map(x=>x*9),d:.05,a:.3,hp:6500}]],
  oh:['Open Hi-Hat',[{n:'hp',f:7000,d:.55},{fs:METAL.map(x=>x*9),d:.45,a:.3,hp:6500}]],
  cr:['Crash',[{n:'hp',f:4200,d:1.7},{n:'bp',f:3200,q:.7,d:.5,a:.7},{fs:METAL.map(x=>x*6.3),d:1.1,a:.2,hp:4000}]],
  rd:['Ride',[{fs:METAL.map(x=>x*7.1),d:1.1,a:.6,hp:4500},{n:'hp',f:7000,d:.6,a:.4},{f:4300,d:.05,a:.4}]]}},
 'mini-pops':{name:'Mini Pops',alt:{cp:'qu',lt:'lc',mt:'mc',ht:'hc',rd:'cr'},samples:{bd:['kick','Bass Drum'],bd2:['kick-brillant','Bass Drum Bright'],sd:['snare2','Snare Drum'],sd2:['snare3','Snare Drum Long'],sd3:['little-snare','Snare Drum Little'],ch:['fx3-closed-hihat','Closed Hi-Hat'],oh:['open-hihat','Open Hi-Hat'],oh2:['open-hihat2','Open Hi-Hat 2'],cr:['fx3-ride','Ride'],rs:['rimshot-open-hihat','Rimshot + Hi-Hat'],fx:['fx2','Fx Low'],fx2:['fx6-closed-hihat','Fx Hat']},sounds:{
  cl:['Claves *',[{f:2480,d:.07}]],
  cb:['Cowbell *',[{fs:[565,848],d:.11,a:.6,bp:1300}]],
  lc:['Low Conga *',[{f:172,to:165,g:.02,d:.3}]],
  mc:['Low Bongo *',[{f:398,to:385,g:.01,d:.12}]],
  hc:['Hi Bongo *',[{f:590,to:575,g:.01,d:.1}]],
  gu:['Guiro *',[{n:'bp',f:3600,q:2,d:.03,b:[0,.018,.036,.054,.072,.09,.108,.126,.144,.162,.18]}]],
  qu:['Quijada *',[{f:2650,d:.03,a:.9,b:[0,.02,.04,.06,.08,.1,.12,.14],fade:.09}]],
  tb:['Tambourine *',[{n:'bp',f:8200,q:2.5,d:.13,at:.003},{fs:[5200,6900],d:.09,a:.15,hp:5000}]],
  ma:['Maracas *',[{n:'hp',f:6200,d:.04,at:.006}]]}},
 'buchla':{name:'Buchla',alt:{bd2:'bd',sd2:'sd',sd3:'sd',tb:'ma',cr:'dr',rd:'dr',gu:'dp',qu:'dp',ti:'ht'},sounds:{
  bd:['Gate Kick',[{f:120,to:48,g:.03,d:.5,fold:1.8,gate:900}]],
  sd:['Noise Gate',[{n:'bp',f:1700,q:1.6,d:.22,to:500,g:.06},{f:330,fm:1.41,i:3,di:.04,d:.14,a:.7,gate:2600}]],
  cp:['Fold Snap',[{f:210,fm:2.76,i:6,di:.05,fold:3,d:.16,gate:5200},{n:'hp',f:3000,d:.03,a:.4}]],
  ch:['Tick',[{f:3100,fm:1.73,i:4,di:.012,d:.045,gate:9000}]],
  oh:['Metal Ping',[{f:1870,fm:2.41,i:3.2,di:.3,d:.5,gate:9000}]],
  lt:['Low Bongo',[{f:104,to:98,g:.03,d:.5,fm:1,i:1.2,di:.05,fold:1.5,gate:1500}]],
  mt:['Mid Bongo',[{f:176,to:168,g:.03,d:.42,fm:1,i:1.2,di:.05,fold:1.5,gate:2000}]],
  ht:['Hi Bongo',[{f:294,to:284,g:.03,d:.34,fm:1,i:1.2,di:.05,fold:1.5,gate:2600}]],
  rs:['Wood Knock',[{f:760,fm:.68,i:1.6,di:.015,d:.09,gate:4200}]],
  cb:['Bell',[{f:523,fm:3.53,i:2.6,di:.5,d:1.3,gate:6500}]],
  dp:['Drip',[{f:380,to:1500,g:.05,d:.13,gate:5000}]],
  ma:['Dust',[{n:'bp',f:5200,q:3.5,d:.06,to:8500,g:.03}]],
  dr:['Fold Drone',[{f:65.4,fm:1.5,i:1.4,di:1,fold:4,d:2,gate:3800}]]}},
 'po-32':{name:'PO-32',alt:{lc:'lt',mc:'mt',hc:'ht',ma:'ch',tb:'ch',rd:'cr',sd3:'sd2',cl:'rs'},sounds:{
  bd:['Kick',[{f:420,to:47,g:.014,d:.38},{n:'lp',f:1800,d:.008,a:.4}]],
  bd2:['Kick Hard',[{f:900,to:52,g:.012,d:.3,fold:1.7},{n:'hp',f:2500,d:.01,a:.5}]],
  sd:['Snare',[{f:310,to:175,g:.012,d:.12,a:.8},{n:'bp',f:3800,q:.5,d:.17,a:.9}]],
  sd2:['Snare Noise',[{f:240,to:150,g:.02,d:.09,a:.5},{n:'hp',f:1800,d:.3}]],
  cp:['Clap',[{n:'bp',f:2100,q:1.6,d:.15,b:[0,.013,.026]}]],
  ch:['Closed Hat',[{n:'hp',f:9500,d:.035},{f:7200,fm:1.33,i:3,di:.02,d:.02,a:.25}]],
  oh:['Open Hat',[{n:'hp',f:8500,d:.26},{f:6100,fm:1.33,i:3,di:.2,d:.18,a:.25}]],
  lt:['Low Tom',[{f:210,to:78,g:.05,d:.32,w:'tri'}]],
  mt:['Mid Tom',[{f:320,to:125,g:.045,d:.27,w:'tri'}]],
  ht:['Hi Tom',[{f:470,to:190,g:.04,d:.22,w:'tri'}]],
  rs:['Click',[{f:2300,to:900,g:.004,d:.03,w:'sq',a:.6}]],
  cb:['Blip',[{f:880,d:.12,w:'sq',fm:1.5,i:.8,di:.05}]],
  zp:['Zap',[{f:5200,to:110,g:.03,d:.2,w:'tri'}]],
  fx:['Wobble',[{f:160,fm:.09,i:5,di:1,d:.45,fold:2}]],
  cr:['Cymbal',[{n:'hp',f:5200,d:.9},{f:3900,fm:1.47,i:5,di:.6,d:.6,a:.3}]]}},
 'fm':{name:'FM Drums',alt:{lc:'lt',mc:'mt',hc:'ht',tb:'ma'},sounds:{
  bd:['FM Kick',[{f:160,to:48,g:.025,d:.42,fm:1,i:3.5,di:.025}]],
  bd2:['FM Kick Dirty',[{f:200,to:52,g:.03,d:.5,fm:.5,i:8,di:.07}]],
  sd:['FM Snare',[{f:290,to:185,g:.015,d:.17,fm:2.37,i:9,di:.11},{n:'hp',f:2800,d:.14,a:.45}]],
  sd2:['FM Snare Metal',[{f:240,fm:3.91,i:11,di:.18,d:.24},{f:180,d:.09,a:.6}]],
  lt:['FM Low Tom',[{f:150,to:92,g:.06,d:.5,fm:1.5,i:2.2,di:.08}]],
  mt:['FM Mid Tom',[{f:220,to:138,g:.05,d:.42,fm:1.5,i:2.2,di:.07}]],
  ht:['FM Hi Tom',[{f:330,to:210,g:.04,d:.34,fm:1.5,i:2.2,di:.06}]],
  rs:['FM Rim',[{f:1720,fm:1.41,i:4,di:.008,d:.035}]],
  cl:['FM Block',[{f:920,fm:2.6,i:2,di:.02,d:.09}]],
  cb:['FM Cowbell',[{f:560,fm:1.48,i:2.4,di:.3,d:.32},{f:845,d:.2,a:.4}]],
  cp:['FM Clap',[{f:1100,fm:7.13,i:14,di:2,d:.19,b:[0,.012,.024,.036]},{n:'bp',f:1400,q:1.2,d:.16,a:.6,b:[0,.012,.024,.036]}]],
  ma:['FM Shaker',[{f:6300,fm:1.37,i:20,di:1,d:.08,at:.012}]],
  ch:['FM Closed Hat',[{f:4100,fm:1.417,i:13,di:.5,d:.06},{n:'hp',f:8000,d:.03,a:.3}]],
  oh:['FM Open Hat',[{f:4100,fm:1.417,i:13,di:1,d:.5},{n:'hp',f:8000,d:.3,a:.25}]],
  cr:['FM Crash',[{f:1130,fm:2.756,i:12,di:1.2,d:1.8},{f:1790,fm:1.618,i:9,di:.9,d:1.3,a:.7},{n:'hp',f:5000,d:.9,a:.35}]],
  rd:['FM Ride',[{f:2350,fm:1.483,i:5,di:.9,d:1.3},{f:5300,d:.05,a:.5}]]}},
 'electroacoustic':{name:'Electroacoustic',alt:{bd2:'bd',sd2:'sd',sd3:'sd',mc:'mt',lc:'lt',hc:'ht',cl:'rs',tb:'ma',rd:'cr',cb2:'cb'},sounds:{
  bd:['Deep Impact',[{f:92,to:36,g:.06,d:.9},{md:[1,1.52,2.31],damp:2,f:58,d:.7,a:.5},{n:'lp',f:600,d:.09,a:.8}]],
  sd:['Grain Snap',[{gr:70,gl:.006,f:1900,spread:1.6,d:.2},{n:'bp',f:2400,q:.8,d:.07,a:.5}]],
  cp:['Grain Burst',[{gr:45,gl:.011,f:900,spread:2.2,d:.3}]],
  ch:['Sand Tick',[{pt:900,f:7600,q:6,spread:.5,d:.07}]],
  oh:['Sand Spray',[{pt:1400,f:6200,q:9,spread:1,d:.6,at:.02}]],
  lt:['Metal Sheet',[{md:[1,1.593,2.136,2.653,3.156,4.06,5.4],damp:.5,f:118,d:1.6},{n:'bp',f:700,q:1,d:.04,a:.4}]],
  mt:['Scraped Wire',[{ks:96,fbk:.996,stiff:.62,d:1.1},{n:'bp',f:2600,q:5,to:800,g:.12,d:.25,a:.35}]],
  ht:['Water Drop',[{f:1900,to:520,g:.018,d:.05,a:.5},{f:620,to:2100,g:.11,d:.22,at:.02}]],
  rs:['Stone Hit',[{md:[1,2.76,5.4,8.93],damp:1,f:640,d:.11},{n:'hp',f:5000,d:.006,a:.5}]],
  cb:['Glass',[{md:[1,2.32,4.25,6.63,9.38],damp:.6,f:690,d:1.5},{f:693,d:1.2,a:.3}]],
  cr:['Reverse Swell',[{n:'bp',f:5200,q:1.4,d:1.1,rev:1},{md:[1,1.47,2.09,2.56,3.6],damp:0,f:410,d:1.1,rev:1,a:.5}]],
  ma:['Paper',[{pt:2600,f:3200,q:1.5,spread:2,d:.14,at:.01}]],
  ti:['Spring',[{ks:210,fbk:.99,stiff:.88,d:.8},{f:210,fm:.07,i:8,di:.5,d:.4,a:.3}]],
  fx:['Ring Voice',[{f:310,to:120,g:.25,d:.7,w:'tri',rm:437}]],
  fx2:['Feedback',[{f:70,to:640,g:.5,d:.9,fb:2.4}]],
  dr:['Grain Cloud',[{gr:160,gl:.07,f:330,spread:1.3,d:2}]]}},
 'plaits':{name:'Plaits Models',alt:{lc:'lt',mc:'mt',hc:'ht',tb:'ma',cr:'oh',rd:'cr',bd2:'bd',sd2:'sd',sd3:'sd',cl:'rs'},sounds:{
  bd:['Analog Bass Drum',[{f:135,to:50,g:.022,d:.55,fb:.35},{n:'lp',f:2600,d:.008,a:.35}]],
  bd2:['Synthetic Bass Drum',[{f:260,to:46,g:.03,d:.45,fm:1,i:1.2,di:.02,fold:1.4},{n:'hp',f:3000,d:.006,a:.3}]],
  sd:['Analog Snare',[{md:[1,1.83],damp:1,f:185,d:.16},{n:'hp',f:1700,d:.2,a:.6}]],
  sd2:['Synthetic Snare',[{f:330,to:190,g:.03,d:.13,fm:1.47,i:2,di:.05},{n:'bp',f:4200,q:.6,d:.22,a:.9}]],
  ch:['Analog Closed Hat',[{fs:[2450,3630,4350,5250,6370,7940],d:.055,hp:6500},{n:'hp',f:9000,d:.04,a:.4}]],
  oh:['Analog Open Hat',[{fs:[2450,3630,4350,5250,6370,7940],d:.55,hp:6500},{n:'hp',f:9000,d:.3,a:.4}]],
  cp:['Filtered Noise',[{n:'bp',f:1250,q:2.2,d:.2,b:[0,.01,.022]}]],
  lt:['Modal Resonator Low',[{md:[1,2.0,3.01,4.17,5.43],damp:.8,f:98,d:.9},{n:'lp',f:1500,d:.01,a:.5}]],
  mt:['Inharmonic String',[{ks:147,fbk:.995,stiff:.45,d:.9}]],
  ht:['Two-Op FM',[{f:310,to:220,g:.04,d:.3,fm:2,i:3,di:.07}]],
  rs:['Wavefolder',[{f:430,d:.08,w:'tri',fold:5}]],
  cb:['Modal Bell',[{md:[1,2.76,5.4,8.93],damp:.35,f:523,d:1.4}]],
  ma:['Particle Noise',[{pt:1800,f:5000,q:12,spread:1.2,d:.16}]],
  fx:['Granular Cloud',[{gr:90,gl:.025,f:520,spread:1,d:.7}]],
  fx2:['Speech Vowel',[{vw:[730,1090,2440],f:120,to:96,g:.1,d:.3,at:.015}]],
  dr:['Swarm',[{sw:9,f:110,det:.035,d:1.6,at:.08}]],
  zp:['Chip Zap',[{f:2400,to:90,g:.04,d:.22,w:'sq'}]]}},
 'chiptune':{name:'Chiptune',bits:4,rate:14000,alt:{lc:'lt',mc:'mt',hc:'ht',tb:'ma',rd:'cr',bd2:'bd',sd2:'sd',sd3:'sd',cl:'rs'},sounds:{
  bd:['Pulse Kick',[{f:240,to:45,g:.025,d:.22,w:'sq'}]],
  sd:['Noise Snare',[{n:'bp',f:3200,q:.6,d:.17},{f:330,to:160,g:.03,d:.07,w:'sq',a:.5}]],
  cp:['Bit Clap',[{n:'bp',f:2200,q:.8,d:.14,b:[0,.016,.032]}]],
  ch:['Bit Closed Hat',[{n:'hp',f:6000,d:.04}]],
  oh:['Bit Open Hat',[{n:'hp',f:5000,d:.3}]],
  lt:['Square Low Tom',[{f:220,to:90,g:.08,d:.28,w:'tri'}]],
  mt:['Square Mid Tom',[{f:330,to:140,g:.07,d:.24,w:'tri'}]],
  ht:['Square Hi Tom',[{f:494,to:220,g:.06,d:.2,w:'tri'}]],
  rs:['Blip',[{f:1760,d:.04,w:'sq'}]],
  cb:['Coin',[{f:988,d:.07,w:'sq'},{f:1319,d:.45,w:'sq',b:[.07]}]],
  ma:['Bit Shaker',[{n:'hp',f:4000,d:.07,at:.015}]],
  zp:['Laser',[{f:3000,to:150,g:.07,d:.3,w:'sq'}]],
  fx:['Power Up',[{f:1400,to:220,g:.25,d:.45,w:'sq',rev:1}]],
  cr:['Explosion',[{n:'lp',f:5000,to:200,g:.3,d:1.2}]]}},
 'industrial':{name:'Industrial',alt:{lc:'lt',mc:'mt',hc:'ht',tb:'ma',rd:'cr',bd2:'bd',sd2:'sd',sd3:'sd',cl:'rs'},sounds:{
  bd:['Press Kick',[{f:180,to:44,g:.03,d:.5,fold:3.5},{n:'lp',f:1200,d:.05,a:.6}]],
  sd:['Sheet Snare',[{n:'bp',f:1900,q:.7,d:.22,fold:3},{md:[1,1.47,2.09,2.93],damp:.5,f:230,d:.2,a:.7}]],
  cp:['Slam',[{n:'bp',f:900,q:.9,d:.25,b:[0,.008],fold:2.5},{f:110,d:.1,a:.6}]],
  ch:['Ratchet',[{fs:[1870,2790,3930,5110],d:.05,hp:3000},{n:'bp',f:7000,q:3,d:.03}]],
  oh:['Steam',[{n:'bp',f:5200,q:1.2,to:2600,g:.2,d:.55,at:.01}]],
  lt:['Oil Drum',[{md:[1,1.34,1.98,2.57,3.62],damp:.6,f:74,d:1,fold:1.6},{n:'lp',f:900,d:.03,a:.5}]],
  mt:['Pipe',[{md:[1,2.76,5.4,8.93],damp:.4,f:246,d:.9},{n:'hp',f:3000,d:.01,a:.4}]],
  ht:['Girder',[{f:520,d:.35,rm:733},{f:1310,d:.2,rm:477,a:.6}]],
  rs:['Rivet',[{f:2900,fm:.71,i:6,di:.01,d:.03},{n:'hp',f:6000,d:.008}]],
  cb:['Anvil',[{md:[1,2.14,3.41,4.88,6.7],damp:.3,f:830,d:1.1,rm:61}]],
  ma:['Chain',[{pt:420,f:4300,q:14,spread:.9,d:.24,at:.01}]],
  fx:['Short Circuit',[{f:90,d:.3,fb:6,w:'sq'}]],
  fx2:['Turbine',[{sw:7,f:58,det:.06,d:1.3,rev:1}]],
  cr:['Scrap Crash',[{pt:3000,f:2800,q:4,spread:1.5,d:1.4},{fs:[613,947,1423,2011,2953,4099],d:1,a:.35,hp:1500}]]}},
 'hand-percussion':{name:'Hand Percussion',alt:{bd2:'bd',sd2:'sd',sd3:'sd',hc:'ht',mc:'mt',lc:'lt',cl:'rs',rd:'cr',ma:'ch',tb:'oh'},sounds:{
  bd:['Cajon Bass',[{f:105,to:72,g:.02,d:.3},{n:'lp',f:900,d:.03,a:.6}]],
  sd:['Cajon Slap',[{n:'bp',f:2400,q:.8,d:.12},{md:[1,1.59,2.3],damp:1,f:210,d:.1,a:.6}]],
  cp:['Palm Clap',[{n:'bp',f:1100,q:1.4,d:.11,b:[0,.009]}]],
  ch:['Seed Shaker',[{pt:2200,f:7200,q:4,spread:.4,d:.07,at:.008}]],
  oh:['Seed Rattle',[{pt:1300,f:5400,q:6,spread:.7,d:.32,at:.02}]],
  lt:['Udu',[{f:82,to:148,g:.09,d:.45},{n:'bp',f:500,q:2,d:.03,a:.3}]],
  mt:['Tabla Open',[{md:[1,2,3,4.01],damp:1.2,f:196,to:172,g:.08,d:.6},{n:'bp',f:1800,q:1,d:.012,a:.5}]],
  ht:['Tabla Rim',[{md:[1,2,3,4],damp:.5,f:392,d:.22},{n:'hp',f:3500,d:.01,a:.4}]],
  rs:['Wood Block',[{md:[1,2.57],damp:1,f:880,d:.09}]],
  cb:['Agogo',[{md:[1,2.41,3.9],damp:.8,f:660,d:.6}]],
  cb2:['Agogo High',[{md:[1,2.41,3.9],damp:.8,f:990,d:.45}]],
  fx:['Kalimba',[{md:[1,5.95],damp:1.5,f:440,d:1.1},{n:'bp',f:2500,q:1,d:.008,a:.3}]],
  cr:['Bar Chimes',[{gr:110,gl:.09,f:2600,spread:1.2,d:1.8}]]}}
};
for(const[k,x]of Object.entries(SYNTHS))KITS[k]={...x,synth:!x.samples,sounds:{...x.samples,...Object.fromEntries(Object.entries(x.sounds).map(([id,[n,layers]])=>[id,[layers,n]]))}};
function render(layers,sr,{bits,rate}={}){
 const len=Math.ceil(sr*Math.min(2.6,Math.max(...layers.map(l=>l.d*1.15+(l.b?.at(-1)||0)))+.01)),out=new Float32Array(len),W=2*Math.PI;let seed=7;
 const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/2147483648-1;
 // state variable filter: returns [low, band, high]
 const filter=()=>{let a=0,b=0;return(x,f,q)=>{const g=Math.tan(Math.PI*Math.min(f,sr*.45)/sr),k=1/q,h=(x-(k+g)*a-b)/(1+g*(k+g)),v=g*h+a,l=g*v+b;a=g*h+v;b=g*v+l;return[l,v*k,h]}};
 const shape={sin:p=>Math.sin(W*p),tri:p=>1-4*Math.abs((p+.25)%1-.5),sq:p=>p%1<.5?.7:-.7};
 for(const l of layers){
  const f1=filter(),f2=filter(),f3=filter(),wave=shape[l.w||'sin'],ps=Array.from({length:l.fs?.length||l.sw||0},()=>0);let p=0,m=0,low=0,last=0;
  // grains: short windowed sines scattered in time and pitch
  let cloud;if(l.gr){cloud=new Float32Array(len);const n=Math.round(sr*l.gl);for(let j=0;j<l.gr;j++){const u=(rnd()+1)/2,at=j?Math.floor(u*u*Math.min(len-n,sr*l.d*.8)):0,q=l.f*2**(rnd()*l.spread),a=.4+.6*Math.abs(rnd());for(let k=0;k<n&&at+k<len;k++)cloud[at+k]+=a*Math.sin(W*q*k/sr)*Math.sin(Math.PI*k/n)**2}}
  // plucked or scraped string: a noise-filled delay line, stiffened by an all-pass filter
  let line,pos=0,x1=0,y1=0;if(l.ks){line=Float32Array.from({length:Math.max(2,Math.round(sr/l.ks))},rnd)}
  let part=l.f;
  for(let i=0;i<len;i++){
   const t=i/sr;let u=t,env=1;
   if(l.b){let j=0;while(l.b[j+1]<=t)j++;u=t-l.b[j];env=l.fade?Math.exp(-t/l.fade):1;if(j<l.b.length-1&&!l.fade)env*=Math.exp(-u/.005)}
   env*=Math.exp(-6.9*u/l.d)*Math.min(1,t/(l.at||.0004));
   const f=l.to?l.to+(l.f-l.to)*Math.exp(-t/l.g):l.f;let x;
   if(l.n)x=f1(rnd(),f,l.q||.7)[{lp:0,bp:1,hp:2}[l.n]];
   else if(l.gr)x=cloud[i]*.5;
   else if(l.ks){const k=(pos+1)%line.length,v=(line[pos]+line[k])*.5*l.fbk,a=l.stiff||0,y=a*v+x1-a*y1;x=line[pos];x1=v;y1=y;line[pos]=y;pos=k}
   // particles: random clicks ringing a resonant filter that changes pitch at each one
   else if(l.pt){let c=0;if(i===0||(rnd()+1)/2<l.pt/sr){part=l.f*2**(rnd()*(l.spread||0));c=rnd()<0?-1:1}x=f1(c,part,l.q)[1]*3}
   // modes: partials of a struck body, the higher ones dying sooner
   else if(l.md){p+=f/sr;x=0;l.md.forEach((r,j)=>{if(f*r<sr*.45)x+=Math.sin(W*p*r)*Math.exp(-6.9*t*(r**(l.damp??1)-1)/l.d)/Math.sqrt(j+1)});x*=.6}
   // swarm of detuned saws
   else if(l.sw){x=0;ps.forEach((_,j)=>{ps[j]+=f*(1+l.det*(j/(l.sw-1)*2-1))/sr;x+=ps[j]%1*2-1});x/=Math.sqrt(l.sw)*1.5}
   // voice: a pulse through three formant filters
   else if(l.vw){p+=f/sr;const b=p%1<.12?1:-.14;x=f1(b,l.vw[0],9)[1]+f2(b,l.vw[1],11)[1]*.6+f3(b,l.vw[2],13)[1]*.3}
   else if(l.fs){x=0;l.fs.forEach((q,j)=>{ps[j]+=q/sr;x+=ps[j]%1<.5?1:-1});x/=l.fs.length;if(l.hp)x=f1(x,l.hp,.7)[2];if(l.bp)x=f1(x,l.bp,1.5)[1]}
   else{m+=f*(l.fm||0)/sr;const mod=l.fm?l.i*Math.exp(-t/l.di)*Math.sin(W*m)/W:0;p+=f/sr;x=wave(p+mod+8+(l.fb?l.fb*last/W:0));last=x}
   if(l.rm)x*=Math.sin(W*l.rm*t);
   // reversed envelope: swells up and stops
   if(l.rev)env=t<l.d?Math.exp(-5*(l.d-t)/l.d)*Math.min(1,(l.d-t)/.008):0;
   if(l.fold)x=Math.sin(x*l.fold*(.35+env*1.3));
   if(l.gate){const g=1-Math.exp(-W*(40+l.gate*env*env)/sr);low+=g*(x-low);x=low*Math.sqrt(env)}else x*=env;
   out[i]+=x*(l.a??1);
  }
 }
 let peak=.001;for(const x of out)peak=Math.max(peak,Math.abs(x));
 const step=rate?sr/rate:1,q=bits?2**(bits-1):0;let hold=0,next=0;
 for(let i=0;i<len;i++){if(i>=next){hold=out[i]/peak;if(q)hold=Math.round(hold*q)/q;next+=step}out[i]=hold*Math.min(1,(len-i)/(sr*.006))}
 return out;
}

/* What each of the 10 tracks plays: the first of these roles that the kit has */
const ROLES=[['cl','rs'],['cb','cb2','rd','fx'],['bd'],['sd'],['cp','sd2'],['ch','ma'],['oh','cr'],['lt','lc'],['mt','mc'],['ht','hc']];
function kitTracks(k){
 const{sounds,alt}=KITS[k],used=new Set();
 // a kit may lend the same sound to two roles: the second track then looks for one not used yet
 return ROLES.map(list=>{const all=[...list,...list.map(x=>alt[x])].filter(x=>x&&sounds[x]),spare=['ma','tb','gu','rs','fx','zp','dp','ti','sd2','cr'].filter(x=>sounds[x]);
  const id=[...all,...spare,...Object.keys(sounds)].find(x=>!used.has(x))||all[0];used.add(id);return id});
}
