/*
@title talk
@by benjulian
*/

setCpm(104/4)
samples('https://shabda.ndre.gr/Hey.json?strudel=1')
//SYNTHS
$BASS: s("supersaw!64").note(`[e2@6 e2 d#2] [g#1@6 f#1 b1] `)
  .lpf(slider(2073.9, 300, 3000)).slow(4).gain(1)._punchcard()
$SYNTH: note("[g#3 bb3 b3 c#4 f#4 f#4 c#4 c#4]*2@2 [g#3 bb3 b3 c#4 g#4 g#4 d#4 d#4]*2@2")
  .s("sine").slow(4)
  ._punchcard()
$MELSIDE: note("c#5*3@3 d#5 bb4*2@2 b4*2@2").s("gm_electric_guitar_jazz").decay(0.5)

$PIANO: note(`[[e2,g#3,d#4]@6 [e2,g#3,d#4] [d#2,f#3,c#4]] [[g#2,bb3,d#4]@6 [f#2,bb3,c#4] [b2,d#4,f#4]] `)
  .s("piano").clip("1.2").slow(4).gain(0.6)._punchcard()
// $KICK: s("jazz")
//   .struct("[t ~ t] ~@4 [t ~ t ~] [~ ~ t] [t ~ t]")

//$TICK: s("casio").struct("t t t t")

$KICK: s("kick")
  .struct("[t ~ [~ ~ t t] ~] [t [~ t] ~ ~]")
  .slow(2)

$SNARE: s("snare:0")
  .struct("~ t")
  .fast(2)

$SHAKER: s("shaker_small*16")

$HEY: s("Hey:7").beat("2, 5, 7", 8).decay(0.4).gain(0.5).speed(1)

_$RIM: s("tom_rim")

$BELL: s("handbells, snare:0")
  .struct("~ t ~ [t@0.8 t@0.2]").decay(0.8)
//SAMPLES
_$SPACE: s("space").loop(1).gain(0.04).room(1)