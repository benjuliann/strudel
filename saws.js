/*
@title saws
@by benjulian
*/

setCpm(129/4)

$saw: note("b4 c#5 d5 <a5 c#5>")
  .s("saw")
  .fast(4)
  .gain(0.6)
  .room(0.5)._scope()
  //.sometimes(x=>x.rev())

$bass: note("g1@3.5 a1@1.5 b1@3 g1@3.5 d2@1.5 b1@2 f#1")
  .s("saw")
  .slow(4)._scope()

$mel: note("f#5@3.5 e5@1.5 f#5@2 a5")
  .s("sine")
  .slow(2)
  .detune(500)._scope()

$kick: s("bd")
  .struct("t ~ ~ t t ~ t ~ ~ t t ~ ~ t ~ t")
  .slow(2)

$snare: s("sd")
  .struct("~ t")

$hi: s("hh")
  .struct("t t t t".fast(4))
  .gain("<1 0.6 0.7 0.8>".fast(16))
  //.sometimes(x=>x.speed("4"))
  
