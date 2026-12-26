/*
"picture"
@by benjulian
*/

setCpm(130/4)
const key = "a2:major"

$KICK: s("kick").struct("t ~@3 [t t t]@2.2 ~@1.8")
  .slow(2).duckorbit(2).duckattack("0.15").duckdepth(1)
$SNARE: s("clap, sd").struct("[~ t]*3@3 [~ [t [t ~]]]")
  .slow(2).gain(2)
$CAJON: s("cajon").struct("[~ t]*3@3 [~ [t [t ~ t t]]]")
  .gain(2).slow(4)
$HAT: s("akailinn_tb, cabasa")
  .struct("[t t] [t [t t]] [[~ t] t] [t t ~ t]")
  .delay(0.2).slow(2)
$PERC: stack(
  s("agogo").struct("[t t] [~ ~ t t] [t ~] [~ t]"),
  s("marktrees").struct("~ t").decay(0.2).gain(2).fast(4),
  s("east").struct("~@3 [~ t ~ t]").slow(2),
).pan("0.3, 0.8").gain(1.5).orbit(2)

$GLOCKBELL: s("wind, gm_glockenspiel").struct("t t t [t ~ ~ t]").pan("0.3 0.7 0.3 0.7").gain(1.5).slow(2)

_$LEAD: note("<[~ [d5 e5] g5 [d5 e5] g5 [d5 e5] g5 a5] [~ [d5 e5] g5 [d5 e5] b5 a5 g5 d5]>").pan(0.7).orbit(2)

$PIANO: note("[a2, c4, d4] [a2 b2, c4 d4, d4 f#4] [c3, e4, d4] [c3 d3, g4 f#4, d4 e4]")
  .s("piano").decay(2).slow(4).orbit(2)

_$STRINGS: note("[a2, c4, d4] [a2 b2, c4 d4, d4 f#4] [c3, e4, d4] [c3 d3, g4 f#4, d4 e4]")
  .s("gm_synth_strings_2, gm_pad_sweep").slow(4).orbit(2)


$BASS: note("a1 [a1 b1] c2 [c2 d2]").s("sine, tri")
  .slow(4).gain(2).orbit(2)

$BASS2: note("a1 [a1 b1] c2 [c2 d2]").struct("[t [~ t] [t t] [~ t]]*4").s("sine, saw")
  .slow(4).transpose("0 7").orbit(2)

all(x => x.transpose(1).swingBy(1/3, 16)._pianoroll({
  stroke: 1, labels: 1, playhead: 0.5
}))
