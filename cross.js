/*
"cross"
@by benjulian
*/

setCpm(110/4)

$KICK: s("bd, rolandtr505_bd")
  .struct("t ~").fast(4).duckorbit(2).duckattack("<0.1>").duckdepth(1)
  ._punchcard()
$SNARE: s("sd").struct("~ t ~ [t ~ ~ t] ~ t ~ [t ~ ~ t]")
.slow(2)._punchcard()
//casiovl1_hh, .lpf(1000)
$COWBELL: s("compurhythm8000_perc")
  .struct("~ [t t] ~ t")
  .fast(2).delay(0.1).orbit(2)._punchcard()
$BASS: s("supersaw!32").note("c2 c2 e2 b1")
.slow(2).pan("-0.3, 0.3").orbit(2)._punchcard()
$BASS2: note("[c2 c3] [c2 c4] [c2 c3] [f#3 g3] [e2 e3] [g3 e4] [b1 b2] <[d4 b3] [f#3 g3]>").s("square")
.slow(2).orbit(2)._punchcard()

$LEAD: note("[~ b4@2 b4 a4 b4]*2@2 [~ b4@2 b4 a4 d5] [~ b4@2 b4 a4 b4]")
  .s("sine").slow(2).pan(-0.75).room(0.2).orbit(2)
  ._punchcard()

$LEAD2: note("g4 f#4 d4 b3 d4 b3 b4 f#4")
  .s("sine")
  .delay(0.5).orbit(2).pan("-0.7, 0.7")
