/*
@title music - underscores
remade @by benjulian
*/


setCpm(153/4)

//DRUMS
_$TAP: s("hh").struct("t t t t")
$HAT: s("sp12_hh, woodblock").struct("t*8@8 ~*4@4 t*9@9 ~*3@3 t*5@5 ~*3@3")
  .slow(2).lpf(1000).gain(1.2)

$KICK: s("bd")
  .struct("[t ~ ~ t] ~ [t ~ ~ t] [~ t [~ t] ~]")
  .slow(4)

$SNARE: stack(
  s("ry30_cp").struct("~ t ~ ~ ~ t [~ t ~ ~] ~"),
  s("dr55_sd, ry30_cp").struct("~ ~ ~ t ~ ~ ~ t")
).slow(4).punchcard()

_$BELL: s()

$SAW: note(`bb1*8@8 ~*4@4 d#1*9@9 ~*3@3 c1*5@5 ~*3@3
            bb1*8@8 ~*4@4 c2*9@9 ~*3@3 f1*5@5 ~*3@3
          `).s("supersaw")
  .slow(4).lpf(1000).gain(1.2)

//SAMPLES
$VERSE: n(0).s("underscores")
  .struct("~@30 t")
  .slow(8)._scope()
_$PRECHORUS: n(1).s("underscores")
  .struct("~@30 [~ t]")
  .slow(8)._scope()
_$CHORUS: n(2).s("underscores")
  .struct("~@27 [~ t] ~ ~ ~")
  .slow(8)._scope()
