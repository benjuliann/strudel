/*
@title daisy - 2hollis
remade @by benjulian
*/


setCpm(111/4)
//SYNTHS
//note("[[b3@3 b3][b3 b3 b3 a#3]] [a#3@3 a#3@3 b3@2]").s("saw")
$LEAD: note("[b3@3 b3@4*4 a#3 a#3@3 a#3@3 b3@2]")
  .s("pulse")
  .decay(0.8).delay(0.1)
  .orbit(2)._punchcard()

$LEAD2: note("b2*32 g#2*32 e2*32 b1*32")
  .s("saw")
  .slow(8)
  .lpf(3000)
  .orbit(2)._punchcard()

$BASS: note("b1 g#1 e1 b0")
  .s("gm_lead_1_square")
  .struct("[[t t@2 ~][t t t t t t t t]]@4*8")
  .orbit(2)
  .slow(8)
  .pan(0.3, 0.6)._punchcard()

$BASS2: note("b1 g#1 e1 b0")
  .s("sine")
  .slow(8)
  .orbit(2)._punchcard()

$LEAD3: note(`[~@2 b4 c#5@2 c#5 b4 a#4@2 a#4 a#4 a#4@3 b4@2]
              [~@2 b4 c#5@2 d#5 b4 a#4@2 a#4 a#4 a#4@2 f#5@3]
              [~@2 b4 c#5@2 c#5 b4 a#4@2 a#4 a#4 a#4@3 b4 b4]
              [~@2 b4 f#5@2 c#5 b4 a#4@2 a#4 b5 b4 f#6 c#6 b5 c#6]
          `)
  .s("saw")
  .decay(0.8).slow(4).gain(0.5)
  .orbit(2)._punchcard()
$SYNTH: note(`[~@2 b4 c#5@2 c#5 b4 a#4@2 a#4 a#4 a#4@3 b4@2]
              [~@2 b4 c#5@2 d#5 b4 a#4@2 a#4 a#4 a#4@2 f#5@3]
              [~@2 b4 c#5@2 c#5 b4 a#4@2 a#4 a#4 a#4@3 b4 b4]
              [~@2 b4 f#5@2 c#5 b4 a#4@2 a#4 b5 b4 f#6 c#6 b5 c#6]
          `)
  .s("casio")
  .decay(0.4).slow(4).gain(0.3)
  .orbit(2).transpose(-67)._punchcard()
$PIANO: note(`[~@3 [~ f#5 c#5 d#5]]
              [b5 [~ c#5] ~ [~ f#5 [b5 f#5] [b5 c#6]]]
              [[d#6 f#6] g#6 [~ [b6 a#6 f#6 d#6]] [g#6 f#6 d#6 c#6 b5 a#5 f#5 g#5]]
              [[d#5 f#5] ~@3]
          `).s("gm_piano:2, gm_piano:0")
  .slow(8).gain(0.6).compressor("-20:20:10:.002:.02").orbit(2)._punchcard()
//DRUMS
$KICK: s("bd, poly800_bd:0")
  .struct("t t t t")
  .lpf(800)
  .gain(0.3)
  //.speed(0.4)
  .duckorbit(2)._punchcard()

$CLAP: s("alesissr16_cp, r8_cp")
  .struct("~ t ~ t")
  .room(0.1)._punchcard()

$HATS: stack(
  s("rolandcompurhythm8000_hh").struct("t t ~ t t ~ t ~").gain(0.5).fast(2),
  s("rolandcompurhythm8000_hh").struct("~ t").fast(4),
  s("hh").struct("[~ t] [~ ~ ~ t]*3@3").gain(0.5)
)._punchcard()

// all(x => x.pianoroll({
//   vertical:1, stroke: 1, labels: 1, playhead: 0.5, inactive: '#789667', fontFamily: 'JetBrains'
// }))
