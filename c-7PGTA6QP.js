var i={name:{tr:"İlk Yalan",en:"The First Lie"},levels:[`Kapı Hemen Orada | The Door Is Right There
s 3,12
d 9,12
!runner 16 0 44
!pop 20 2 o=2`,`Bir Çukur Daha | One More Pit
s 2,12
d 26,12
pit 9 2
!drop 14 3`,`Cesaret Testi | A Test of Courage
s 2,12
d 26,12
!scarecrow 8 3
!scarecrow 13 4
!pop 19 2 o=1.8`,`Dönüş Bileti | Return Ticket
s 5,12
d 24,12
pit 11 2

@ near:door:3: door tp 2,12
!drop< 14 3 if=fired:1`,`Alçak Tavan | Low Ceiling
room 1,10 28x3
s 2,12
d 26,12
!pop 8 2 o=2.2 t=40
!ceilpop 13 3 10 o=1.5 t=50
!stalactite 20 2 10 o=1.2 t=14`,`Yukarı mı Aşağı mı | Up or Down
room 1,3 28x10
s 2,12
d 26,4
fill 5,11 3x2
fill 10,9 3x4
fill 15,7 3x6
fill 23,5 6x8
!fakefloor 18 2 y=7 h=10
!hiddenstep 20 2 y=6
!liar 19 5 up`,`Acele İşe Şeytan Karışır | Haste Makes Waste
s 2,12
d 26,12
!wave 7 7 2 t=15`,`Tersine Koş | Run Back
s 14,12
d 27,12
!pop 18 2 o=2.5
!teleport 1 12 o=4
!domino< 5 3 3 if=x<17&fired:2 t=26`,`Üç Basamak | Three Steps
room 1,4 28x13
fill 1,13 4x4
fill 24,9 5x8
s 2,12
d 27,8
!crumbs 7 3 5 -1 s=2
!sag 20 3 y=10 t=4
!pop 26 1 y=9 o=3`,`Kapının Altı | Under the Door
room 1,3 28x4
room 1,9 28x4
s 2,6
d 22,6
cut 27,7 2x2
!falldoor 20 5 6 y=7 h=2 o=4
!pop< 10 2 o=2 if=y>8
@ near:door:3&y>8: door mv -18,0 60`,`Dikenler Yürür | Spikes Can Walk
s 2,12
d 26,12
!sneak 13 2 -7 o=6 t=46
!coward 18 1 4 o=3`,`Zıplama Tuzağı | Don't Jump
s 2,12
d 26,12
pit 8 2
!landpit 10 3 o=4
pit 18 2
!ceilpop 18 2 5 o=3
!pop 21 1 o=2.4`,`Köprüden Önce Son Çıkış | Last Exit Before the Bridge
room 1,4 28x13
fill 1,13 5x4
fill 24,13 5x4
s 2,12
d 26,12
!slider 7 4 10 y=13 t=150 o=0.6
!hiddenstep 13 2 y=12`,`Merdiven Altı | Beneath the Stairs
room 1,3 28x10
s 2,12
d 20,12
fill 8,11 3x2
fill 12,9 3x4
fill 16,7 3x6
!runner 5 -6 40 o=4
fill 22,9 2x1
fill 24,7 5x1
!pop 24 1 y=7 o=3 if=y<8`,`İki Kapı | Two Doors
s 14,12
d 2,12
!bite 26 12
!liar 18 9 right
!drop< 8 3
!pop< 5 1 o=2`,`Oku Takip Etme | Ignore the Arrow
room 1,3 28x10
s 2,12
d 27,12
fill 12,6 2x7
fill 9,11 3x1
fill 5,9 3x1
fill 9,7 3x1
!liar 10 11 right
!fakefloor 12 2 y=11 h=2
!drop 16 5
!hiddenstep 17 2 y=10`,`Sabır Taşı | The Patience Stone
s 2,12
d 26,12
!patrolspike 8 1 4 100
!impatience 12 4 t=20
!patrolspike 18 2 3 90
!pop 24 1 o=2`,`Çürük Tavan | Rotten Roof
s 2,12
d 26,12
!aftershock 6 8 2 t=17 o=-2.5
!pop 22 1 o=2`,`Kapı da Yoruldu | Even the Door Is Tired
room 1,4 28x9
s 2,12
d 10,12
fill 15,11 3x2
fill 20,9 3x4
fill 25,11 4x2
!runner 6 -2 30 o=3
@ near:door:3&fired:1: door mv 5,-2 30
@ near:door:3&fired:2: door mv 5,2 30
@ near:door:2.6&fired:3: door mv -25,2 1
!drop< 11 3 if=fired:4`,`FİNAL: Kapı Bekçisi | FINALE: The Doorkeeper
opt boss
room 1,3 28x10
s 14,12
d 14,12 off
b boss 12.5,3 3 osc 3,0 160
k1 key 3,8
k2 key 26,8 off
k3 key 14,10 off
fill 1,9 4x1
fill 25,9 4x1
fill 6,11 3x1
fill 21,11 3x1
c1 laser 10,3 1x10 off
c2 laser 19,3 1x10 off
p1 block 13,11 4x1 off
p2 ^ 12,12 6 hid
@ got:k1: k2 on; quake 12; c1 on; wait 60; c1 off; wait 60; c1 on; wait 60; c1 off
@ got:k2: k3 on; p1 on; quake 14; p2 pop; c2 on; wait 50; c2 off; wait 50; c2 on; wait 50; c2 off
@ got:k3: b off; p2 in; quake 20; wait 30; door on; p1 drop`]};var e={name:{tr:"Sahte Güvenlik",en:"False Safety"},levels:[`Güvenli Ada | Safe Island
s 2,12
d 26,12
pit 8 3
pit 15 3
!liar 12.5 10 safe
!sag 11 4 t=20`,`Bekleme Salonu | Waiting Room
room 1,9 28x4
s 2,12
d 26,12
!liar 10 10 safe
!impatience 8 4 t=14
!pop 23 1 o=1.6
!piston 14 3 0 9 t=90
!liar 19 10 safe
!impatience 18 3 t=14`,`Canavar mı Dost mu | Monster or Friend
s 2,12
d 26,12
!protector 4 1.95
!spikerain 8 6 3 t=60
!drop 20 2 o=2`,`Yumuşak İniş | Soft Landing
room 1,2 28x11
s 2,3
d 26,12
fill 1,4 5x1
fill 13,4 1x9
!liar 9 9 safe
!bluff 6 5 o=20
!fakefloor 13 1 y=10 h=3
!pop 17 3 o=1.7`,`Kafes | The Cage
s 2,12
d 26,12
!cage 8 10
!pop 12 2 o=2
!pop 22 1 o=2.6`,`Boş Oda | Empty Room
s 2,12
d 26,12
!impatience 1 3 t=40
!glass 13 11 1 2
!press 15 2 5 t=14 o=1
!glass 21 5 1 6`,`Sığınak | The Shelter
s 2,12
d 26,12
!spikerain 4 8 3 t=70
a block 11,9 4x1
!liar 12 10 safe
@ x>11&x<15: wait 24; a slam 0,3 12; wait 50; a mv 0,-3 20
!pop 18 1 o=2`,`Korkuluklar | Scarecrows
room 1,4 28x9
s 2,12
d 26,12
!scarecrow 6 4
fill 10,11 2x2
!scarecrow 12 5
fill 17,11 2x2
^ 19,12 1
!scarecrow 20 4
!ceilpop 14 3 4 o=1
!stalactite 22 2 4 o=1`,`Asansör Müziği | Elevator Music
room 8,1 14x12
s 9,12
d 20,3
fill 18,4 4x1
a plat 12,13 4x1
cut 12,13 4x2
v 12,1 4
!liar 13 10 up
@ on:a: wait 20; a lin 0,-11 170
!wallpop 8 7 1 o=3
fill 8,8 2x1
!pop 18 1 y=4 o=5 if=y<6`,`Doğru Yol | The Right Path
room 1,3 28x10
s 2,12
d 27,12
fill 8,8 1x5
fill 4,10 2x1
!fakefloor 8 1 y=11 h=2
!liar 5 12 up
!liar 11 10 right
pit 12 3
!hiddenstep 12 3 y=13
!sag 17 3 t=12
!pop 23 2 o=2.2
[runner] !pop 12 1 o=1.2
[waiter] !pop 11 2 o=2.2`,`Hepsi Yalan | All Lies
s 2,12
d 26,12
a ^ 7,12 18 safe
b v 7,5 18 safe
c laser 12,5 1x8 off
!watcher 24 6 .6 2
!sag 14 2 t=9`,`Emniyet Kemeri | Seat Belt
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
!follower 5 3 2
!pop 25 1 o=2
v 12,4 4
!arrows 11 -1 170 60`,`Acil Çıkış | Emergency Exit
room 1,3 28x10
s 14,12
d 2,4
!bite 27 12
!bite 14 4
fill 1,5 4x1
fill 6,7 3x1
fill 13,5 4x1
fill 17,7 2x1
fill 6,11 3x1
!sag 10 3 y=9 t=14 if=y<9`,`Yastık | The Pillow
room 1,2 28x11
s 2,12
d 26,12
fill 12,9 3x4
!jelly 8 2
v 8,2 2
!liar 8.5 10 safe
!jelly 17 2
!ceilpop 17 4 2 o=3
!pop 24 2 o=2.5
fill 20,9 2x4`,`Kalkan | The Shield
s 2,12
d 26,12
a block 5,11 1x2
@ move: a lin 22,0 190
!arrows 12 -1 60
!arrows 11 -1 60 30
!drop 17 2 o=-1`,`Saklanan Kazanır | Hide and Win
s 2,12
d 26,12
cut 8,13 2x1
cut 14,13 2x1
cut 20,13 2x1
!sweeper 27 -25 120
!pop 11 1 o=2
!pop 17 1 o=2`,`Ödül | The Prize
room 1,4 28x9
s 2,12
d 27,12
fill 10,10 5x1
fill 7,11 2x2
!keyflee 12 9 9 -2 o=2.5
fill 20,9 3x1
fill 18,11 2x1
!sag 10 3 y=10 t=8
!pop 20 1 y=9 o=2`,`Nazik Duvar | Gentle Wall
s 2,12
d 26,12
a block -2,5 3x8
@ move: a lin 23,0 260
!drop 9 2
!glass 15 11 1 2
!pop 19 2 o=2`,`Güvenli Kelime | The Safe Word
room 1,3 28x10
s 2,12
d 15,4
fill 5,11 3x1
fill 1,9 3x1
fill 5,7 3x1
fill 10,5 10x1
!liar 11 3 safe
!fakefloor 10 2 y=5 h=1
!hiddenstep 9 1 y=6
!runner 10 8 50 o=2.2
!pop< 12 2 y=13 o=3
^ 9,12 3`,`FİNAL: Sığınaktaki Göz | FINALE: The Eye in the Shelter
opt boss
room 1,4 28x9
s 2,12
d 26,12 off
b boss 13.5,4 3
k1 key 14,11
k2 key 3,8 off
k3 key 26,8 off
fill 1,9 4x1
fill 25,9 4x1
fill 6,11 2x1
fill 22,11 2x1
sh block 12,9 6x1
a1 ^ 10,12 1 hid
a2 ^ 18,12 1 hid
e1 eye 1,4 1.4 off
l1 laser 1,12 28x1 off
@ got:k1: k2 on; a1 pop; quake 10; sh slam 0,2 30; wait 60; sh mv 0,-2 30
@ got:k2: k3 on; a1 in; a2 pop; wait 70; l1 on; wait 50; l1 off; e1 on; e1 chase xy .7
@ got:k3: e1 off; a2 in; l1 off; b off; quake 18; wait 20; door on`]};var a={name:{tr:"Kırılan Fizik",en:"Broken Physics"},levels:[`Küçük Düşün | Think Small
s 2,12
d 26,12
a plat 12,5 4x7.4
!shrinker 8 12
!pop 18 2 o=2
!normer 22 12`,`Tüy Gibi | Light as a Feather
room 1,2 28x15
fill 1,13 4x4
fill 24,13 5x4
s 2,12
d 27,12
!feather 5 2 19 14
^ 12,15 4
fill 12,16 4x1
v 8,2 6
!ceilpop 17 3 2 o=4
!pop 24 1 o=3`,`Ağır Adımlar | Heavy Steps
s 2,12
d 26,12
!lead 8 5 13 8
pit 10 2
fill 15,12 2x1
!pop 18 1 o=1.6`,`Jöle Dansı | Jelly Dance
room 1,1 28x16
fill 1,13 4x4
fill 25,9 4x8
s 2,12
d 27,8
!jelly 7 2 y=14
!jelly 13 2 y=13
!jelly 19 2 y=12
v 10,1 3
!ceilpop 16 2 1 o=4
!pop 25 1 y=9 o=3`,`Buz Pisti | Ice Rink
s 2,12
d 26,12
!ice 5 20
^ 13,12 1
!pop 20 1 o=3.4
!drop 16 2 o=2`,`Dev Uyanıyor | The Giant Wakes
room 1,4 28x9
s 2,12
d 26,12
!grower 8 11
a crumb 11,10 4x1
pit 14 2
!pop 19 2 o=3
!shrinker 23 11`,`Rüzgâra Karşı | Against the Wind
s 2,12
d 26,12
!gust 6 5 9 8 -1.1
pit 9 2
!gust 17 5 8 8 1.2
pit 18 4
!pop 24 1 o=3`,`Geçit | The Portal
s 2,12
d 26,12
fill 13,5 2x8
!portal 10 12 17 6
^ 17,12 3
!portal 4 6 24 12
!pop 12 1 o=3
!pop 22 2 o=3`,`Koşu Bandı | Treadmill
s 2,12
d 26,12
!belt 5 8 -1.5
^ 4,12 1 hid
!pop 9 1 o=2
!belt 15 8 1.7
!pop 22 2 o=3.2`,`Yay Tarlası | Spring Field
room 1,1 28x12
s 2,12
d 26,12
fill 9,8 2x5
fill 18,8 2x5
!spring 7
!spring 16
v 13,1 3
!ceilpop 16 2 1 o=3 t=60
!pop 12 1 o=1.4
!pop 23 1 o=2`,`Çamur Banyosu | Mud Bath
s 2,12
d 26,12
!mud 7 5 8 8
!hunterwall 24 300 8 5
!rush 16 5 7 8
pit 18 3
!pop 23 1 o=3.4`,`Yapışkan | Sticky
room 1,4 28x9
s 2,12
d 26,12
!glue 8 4 10 9
!pillar 12 1 1 o=1.5 back=50
!pop 15 1 o=2 t=35
pit 20 2`,`İğne Deliği | Eye of the Needle
room 1,3 28x10
s 2,12
d 27,4
!shrinker 5 12
a plat 9,3 2x9.4
fill 13,12 2x1
fill 16,11 2x1
fill 19,10 2x1
fill 22,9 7x1
!normer 25 8
fill 19,7 3x1
fill 23,5 6x1
!pop 19 1 y=7 o=3 if=y<7
@ x>13: a slam 0,0.6 20
!pop 25 1 y=5 o=2.2 if=y<6`,`Rüzgâr Tüneli | Wind Tunnel
room 6,1 18x15
s 7,15
d 22,3
fill 6,12 7x1
fill 20,4 4x1
!updraft 14 4 3 12
!wallpop 17 8 -1 o=2.5 h=2
fill 18,8 1x2
v 13,1 5
!pop 20 1 y=4 o=4 if=y<6`,`Zıt Kutuplar | Opposites
room 1,3 28x10
s 14,12
d 14,4
fill 12,5 6x1
!shrinker 4 12
!grower 24 12
fill 20,11 2x2
fill 23,9 2x1
!normer 9 8
fill 8,10 4x1
fill 5,11 2x1
fill 21,7 3x1
!sag 8 4 y=10 t=30
!pop< 16 1 y=5 o=2 if=y<6`,`Hızlı ve Öfkeli | Quick Feet
s 2,12
d 26,12
!rush 4 5 20 8
pit 8 4
pit 16 4
!pop 13 1 o=4
!drop 22 2 o=3`,`Trambolin Ustası | Trampoline Master
opt honest
room 1,1 28x16
fill 1,13 3x4
fill 26,6 3x11
s 2,12
d 27,5
!spring 6 y=15
fill 6,15 1x2
!spring 10 y=14
fill 10,14 1x3
!spring 14 y=12
fill 14,12 1x5
!spring 18 y=10
fill 18,10 1x7
!spring 22 y=8
fill 22,8 1x9
a v 14,1 2 hid
@ x>11: a pop; wait 60; a in
a2 ^ 26,5 2 hid
@ x>22.6: a2 pop; wait 45; a2 in`,`Kütle Çekimi | Center of Mass
room 1,3 28x10
s 2,12
d 26,12
!lead 6 3 5 10
!feather 11 3 9 10
fill 14,9 2x4
!lead 20 3 6 10
v 12,3 6
pit 17 3
!ceilpop 21 2 3 o=3
!pop 23 1 o=2.4`,`Portal Cümbüşü | Portal Party
room 1,3 28x4
room 1,9 28x4
s 2,6
d 27,6
fill 14,3 2x4
fill 14,9 2x4
!portal 11 6 4 12
!portal 12 12 18 12
!portal 26 12 18 5 two=1
!drop 7 2 y=13 o=2
!pop 21 2 o=2
!pop 23 1 y=7 o=2.4`,`FİNAL: Yerin Dibi ve Göğün Tepesi | FINALE: Depths and Heights
opt boss
room 1,2 28x11
s 2,12
d 14,12 off
b boss 13,2 3 osc 0,2 120
k1 key 26,12
k2 key 3,5 off
k3 key 26,5 off
fill 1,6 4x1
fill 25,6 4x1
z1 zone 1,2 28x11 mod low off
z2 wind 1,2 28x11 acc -.8,0 off
a1 ^ 10,12 2 hid
a2 ^ 18,12 2 hid
s1 shot 28,9 shoot -27,0 120 off
sp spring 7,12 off
@ x>8: a1 pop
@ got:k1: k2 on; z1 on; a2 pop; quake 12; s1 on
@ got:k2: k3 on; z1 off; z2 on; sp on; quake 12; wait 10; s1 off
fill 20,8 3x1
fill 15,9 3x1
fill 9,9 3x1
@ got:k3: z2 off; a1 in; a2 in; b off; quake 18; wait 20; door on`]};var r={name:{tr:"Yaşayan Duvarlar",en:"Living Walls"},levels:[`Nefes | Breath
s 2,12
d 26,12
!piston 7 3 0 t=110
!piston 13 3 55 t=110
!press 20 3 5 o=1.2 t=16`,`Arkana Bakma | Don't Look Back
s 4,12
d 27,12
!hunterwall 24 220
fill 10,12 1x1
fill 15,11 2x2
!pop 20 1 o=2.2
pit 23 2`,`Tavan İniyor | The Ceiling Descends
s 2,12
d 26,12
!ceiling 4 20 13 t=115
!pop 9 1 o=2`,`Sütunlu Yol | Colonnade
s 2,12
d 26,12
!pillar 8 1 2 o=1.6
!pillar 13 1 2 o=1.6
!press 14 2 5 o=0.8 t=16 w=6
!pillar 20 2 2 o=2`,`Yengeç | The Crab
s 14,12
d 26,12
!vise 12 260 8 5 if=t30 back=1
k key 5,12
!pop< 9 1 o=2
!pop 19 2 o=2 if=got:k`,`Dalgalı Zemin | Rolling Floor
s 2,12
d 26,12
a block 6,13 3x4 osc 0,-3 100
b block 9,13 3x4 osc 0,-3 100 25
c block 12,13 3x4 osc 0,-3 100 50
e block 15,13 3x4 osc 0,-3 100 75
v 6,5 12
!pop 21 1 o=2`,`İtiraz | Objection
s 2,12
d 26,12
pit 12 3
!shove 29 11 8 -9 46 o=3 if=x>16
^ 16,12 1 hid
!shove -3 12 4 5 40 if=x>5
!pop 24 1 o=3 if=fired:1`,`Çiğneme | Chewing
room 1,9 28x4
s 2,12
d 26,12
!press 5 2 9 o=1.4 t=12
!press 9 2 9 o=1.4 t=16
!press 13 2 9 o=1.4 t=20
!press 17 2 9 o=1.4 t=12
!press 21 2 9 o=1.4 t=24`,`Asansör Boşluğu | Elevator Shaft
room 11,1 8x15
s 12,15
d 17,2
a plat 11,16 8x1
@ t40: a lin 0,-12 240
fill 16,3 3x1
b block 19,11 4x1
c block 7,8 4x1
e block 19,5 4x1
@ y<14: b lin -4,0 26
@ y<11: c lin 4,0 26
@ y<8: e lin -5,0 26`,`Sinsi Koridor | Sly Corridor
room 1,11 28x2
cut 9,9 2x2
cut 17,9 2x2
s 2,12
d 26,12
!press 5 2 11 o=1.6 t=9
!press 13 2 11 o=1.2 t=10
!press 21 3 11 o=1.2 t=14
!pop 11 1 o=1.8 t=40`,`Duvarla Dans | Dancing with the Wall
room 1,3 28x10
s 2,12
d 26,12
!companion 8 9 3 1 1.5
!spikerain 8 5 3 3 t=50
!drop 22 2
[runner] !pop 21 1 o=1.2
[waiter] !pop 17 2 o=2.2`,`Göz Kapağı | Eyelid
s 2,12
d 26,12
a block 1,1 28x4
b block 1,13 28x4
cut 1,16 28x1
@ move: a lin 0,2.6 200; b lin 0,-2.6 200; wait 240; a lin 0,-2.6 60; b lin 0,2.6 60
!pop 12 1 o=2
!press 18 2 5 o=1.4 t=12`,`Bloktan Köprü | Bridge of Blocks
room 1,3 28x14
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
!pendulum 6 13 2 1 4 0 130
!pendulum 13 12 2 1 0 -4 110
!pendulum 17 11 2 1 5 1 130 40
!pop 25 1 o=2.5`,`Sıkışık Randevu | Tight Schedule
s 2,12
d 26,12
!piston 6 2 0 t=80
!piston 9 2 40 t=80
!piston 12 2 0 t=80
!piston 15 2 40 t=80
!piston 18 2 0 t=80
!riser 22 3 6 t=30`,`Çekmece | The Drawer
room 1,3 28x10
s 2,12
d 27,4
fill 24,5 5x1
a block -5,11 6x1
b block 29,9 6x1
c block -9,7 10x1
@ t20: a lin 9,0 60
@ on:a: b lin -17,0 80
@ on:b: c lin 14,0 70; a lin -9,0 40
@ on:c: wait 85; c lin 10,0 90; b lin 17,0 60
!pop 24 1 y=5 o=4 if=y<6`,`Kıyma Makinesi | The Grinder
room 1,4 28x9
s 2,12
d 26,12
a block 8,0 2x4 osc 0,7 120
b block 8,13 2x4 osc 0,-2 120 60
c block 15,0 2x4 osc 0,7 90
e block 15,13 2x4 osc 0,-2 90 45
!sawrail 19 11.5 2 4 0 80
!pop 12 1 o=2.4`,`Kaçış Odası | Escape Room
room 1,3 28x10
s 14,12
d 14,4
a block 1,13 28x4
!vise 9 420 10 3 if=t20
fill 12,5 6x1
b plat 20,11 3x1
c plat 23,9 3x1 off
e plat 19,7 3x1 off
@ on:b: c on; wait 30; b off
@ on:c: e on; wait 40; c off
!pop 12 2 y=5 o=1 if=y<5`,`Solucan | The Worm
s 2,12
d 26,12
a block 24,11 2x2
b block 26,11 2x2
c block 22,11 2x2
@ x>6: a+b+c lin -20,0 170
!landpit 13 2 o=3
!pop 20 2 o=2.4`,`Yüzen Duvar | Floating Wall
room 1,3 28x14
fill 1,13 3x4
fill 26,7 3x10
s 2,12
d 27,6
a block 5,13 4x1
@ on:a: a lin 16,-5 260
!arrows 8 -1 130
!arrows 10 -1 130 65
v 14,3 4
!pop 26 1 y=7 o=3 t=40`,`FİNAL: Canlı Labirent | FINALE: The Living Maze
opt boss
room 1,3 28x10
s 2,12
d 14,12 off
b boss 13.5,3 2.6
k1 key 26,12
k2 key 1.5,6 off
k3 key 27.5,6 off
fill 1,7 2x1
fill 3,9 2x1
fill 27,7 2x1
fill 25,9 2x1
w1 block 9,-1 2x4
w2 block 19,-1 2x4
f1 block 6,13 3x4
f2 block 21,13 3x4
f3 block 12,13 6x4
@ x>7: w1 slam 0,10 24; wait 50; w1 mv 0,-10 30
@ x>17: w2 slam 0,10 24; wait 50; w2 mv 0,-10 30
@ got:k1: k2 on; quake 14; f1 mv 0,-2 30; f3 mv 0,-4 50; w2 osc 0,6 120
@ got:k2: k3 on; quake 14; f2 mv 0,-2 30; w1 osc 0,6 100
@ got:k3: b off; quake 20; w1+w2 stop; w1+w2 mv 0,-12 30; f3 mv 0,4 60; wait 60; door on
fill 18,11 2x1
fill 10,11 1x1`]};var p={name:{tr:"Yer Çekimi Kaosu",en:"Gravity Chaos"},levels:[`Tavanda Yürümek | Walking on the Ceiling
s 2,12
d 26,12
pit 9 11
!flipgate 7 11
!flipgate 22 6
!pop 24 1 o=2 if=y>8
!drop 14 3 y=0 h=5 o=1.6 if=y<8`,`Zıpla ve Dön | Jump and Flip
s 2,12
d 26,12
!jumpflip
pit 7 4
^ 14,12 3
v 10,5 2
!ceilpop 18 2 5 o=2
!pop 23 1 o=2.4`,`Dönen Oda | The Turning Room
opt arena
room 8,1 15x15
s 9,15
d 21,2
!roomturn 16 0
fill 13,14 1x2
!wallpop 8 8 1 o=1
fill 18,6 2x1
^ 22,15 1`,`Nabız | Pulse
s 2,12
d 26,12
!gravpulse 75 n=12
^ 8,12 3
v 13,5 3
^ 18,12 3
v 22,5 2`,`Dikenden Kaçarken | Dodging the Spike
opt arena
room 8,1 15x15
s 9,15
d 21,15
^ 14,15 2
!jumpturn 1
fill 8,9 3x1
> 8,4 3
< 22,9 2
@ fired:1&y<8: wait 30; rot ccw`,`Üst Kat Komşusu | Upstairs Neighbour
room 1,3 28x10
s 2,12
d 27,3 up
fill 8,8 14x1
!flipgate 5 9
!flipgate 14 6
!flipgate 24 11
!pop 11 1 y=8 o=3
!ceilpop 11 2 9 o=2
v 20,3 2
!ceilpop 25 1 3 o=2`,`Düşen Gökyüzü | Falling Sky
s 2,12
d 26,12
!flip 9 g=up
!ceilpop 11 2 5 o=2
!flip 16 g=down
!pop 18 2 o=2
!flip 21 g=up t=26`,`Zincir Küreler | Chain of Orbs
opt honest
room 1,2 28x15
fill 1,13 4x4
fill 25,13 4x4
fill 8,2 4x1
fill 14,14 4x3
fill 20,2 4x1
s 2,12
d 27,12
!flipgate 6 10
!flipgate 13 6
!flipgate 18.5 10
!flipgate 24 6
v 10,3 1 hid
!drop 15 2 y=14 h=3 o=1 if=y>9
!drop 25 2 o=2.4`,`Kuyu | The Well
room 10,1 10x15
s 11,15
d 17,2
fill 10,12 6x1
fill 14,9 6x1
fill 10,6 6x1
fill 14,3 6x1
!flipgate 18 14
!ceilpop 15 1 10 o=9 if=y<11.6
!flipgate 11 11
!flipgate 18 8
!flipgate 11 5`,`Dört Duvar | Four Walls
opt arena
room 8,1 15x15
s 15,15
d 15,2 up
k1 key 21,15
k2 key 9,3
@ got:k1: rot cw
@ x>19&y<5&got:k1: rot cw
@ got:k2: wait 10; grav up
^ 12,15 2
> 8,9 3
fill 15,7 1x1`,`Ağır Tavan | Heavy Ceiling
s 2,5 up
d 26,5 up
!press 8 2 5 o=20 t=14
pit 14 4
!flipgate 11 6
!flipgate 19 11
!ceilpop 22 2 5 o=2.4
!pop 15 1 o=9`,`Yarım Tur | Half Turn
opt arena
room 8,1 15x15
s 9,15
d 9,2
fill 12,11 1x5
fill 18,1 1x6
!flip 11 g=up
!roomturn 17 0 if=y<6
^ 14,15 5
!pop 11 1 y=16 o=0.5`,`Asılı Bahçe | Hanging Garden
room 1,2 28x15
fill 1,13 3x4
fill 26,13 3x4
s 2,12
d 27,12
!jumpflip
a plat 6,12 3x1
b plat 11,5 3x1
c plat 16,12 3x1
e plat 21,5 3x1
!sawrail 13 8 2 4 0 120`,`Bumerang | Boomerang
s 14,12
d 26,12
pit 17 7
!pop 25 1 o=2.5
!bite 2 12
!flipgate 10 11
!flip 16 g=down if=y<7&x<18 w=70
!ceilpop 14 2 5 o=2
!flipgate 24 6`,`Testereli Tünel | Sawtooth Tunnel
room 1,6 28x6
s 2,11
d 26,11
!jumpflip
!sawrail 8 10 2 0 -4 100
!sawrail 14 6 2 0 4 100
!sawrail 20 10 2 0 -4 80
!ceilpop 23 1 6 o=2
^ 11,11 1
v 17,6 1`,`Pusulasız | No Compass
opt arena
room 8,1 15x15
s 9,15
d 8,11
fill 13,9 5x1
fill 12,6 1x4
fill 18,6 1x4
!roomturn 19 0 if=y>12
@ y<5&x>19: rot cw
@ x<11&y<6: rot cw
^ 12,15 3
!wallpop 8 6 1 o=2`,`Kararsız Yerçekimi | Undecided Gravity
s 2,12
d 26,12
pit 6 3
pit 12 3
pit 18 3
@* j1: grav up; wait 45; grav down
@ j2: wait 10; grav up; wait 45; grav down
@ j3: wait 10; grav up; wait 45; grav down
!ceilpop 10 2 5 o=3
!ceilpop 17 2 5 o=2
!pop 23 1 o=2`,`Yan Yatan Dünya | Sideways World
opt arena
room 8,1 15x15
s 15,15
d 9,8
@ move: rot cw
@ y<3&x>18: rot cw
@ x<10&y<4&fired:2: rot cw
fill 16,5 3x1
^ 18,4 1
fill 8,9 3x1
< 22,4 2 hid
!sawrail 12 2 2 0 5 120`,`Çift Taraflı Para | Two-sided Coin
room 1,3 28x4
room 1,9 28x4
cut 13,7 3x2
s 2,12
d 2,3 up
!pop 8 1 o=2
!flipgate 14 11
!ceilpop 18 3 3 o=-12 if=y<7
!domino< 4 3 3 y=2 h=1 if=y<7
!sawrail 8 3 1.5 4 0 90`,`FİNAL: Merkezkaç | FINALE: Centrifuge
opt boss arena
room 8,1 15x15
s 9,15
d 15,14 off
b boss 14,7 3
k1 key 21,14
k2 key 21,2 off
k3 key 9,2 off
fill 13,6 1x1
fill 17,6 1x1
fill 13,10 1x1
fill 17,10 1x1
s1 saw 12,14 1.6 osc 4,0 90
l1 laser 8,5 15x1 off
^ 15,15 1 hid
@ got:k1: rot cw; k2 on; quake 12
@ got:k2: rot cw; k3 on; quake 12; s1 off
@ got:k3: rot cw; quake 12; b off; wait 50; rot cw; wait 20; door on`]};var t={name:{tr:"Zaman Paradoksu",en:"Time Paradox"},levels:[`Geri Sar | Rewind
s 2,12
d 26,12
!rewinder 18 70
!drop 11 3 if=fired:1 o=1.5
!pop 22 1 o=2`,`Sen Durunca | When You Stop
s 2,12
d 26,12
!timestill
!arrows 12 -1 90
!arrows 11 -1 90 45
!sawrail 12 10.5 2 0 -4 70
!pop 20 2 o=2`,`Yankı | Echo
s 2,12
d 27,12
room 1,3 28x10
k key 26,12
fill 12,11 2x2
!echo 50
d2 sign 14,8 icon left
@ got:k: door tp 1,12
!pop< 8 1 o=2 if=got:k`,`Ağır Çekim | Slow Motion
s 2,12
d 26,12
!slowmo 8 .3 150
!press 10 3 5 o=1.4 t=12
!press 15 3 5 o=1.4 t=12
!arrows 12 -1 80
!pop 22 1 o=2`,`Saat Sarkacı | The Pendulum Clock
room 1,3 28x14
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
!pendulum 6 13 3 1 6 0 140
!pendulum 16 13 3 1 6 0 140 70
!sawrail 13 9 2 0 4 100
!overclock 14 1.4
!pop 25 1 o=2`,`Üç Saniye Önce | Three Seconds Ago
room 1,3 28x10
s 2,12
d 26,4
fill 5,11 3x1
fill 9,9 3x1
fill 13,7 3x1
fill 17,5 12x1
!rewinder 18 80 if=y<6
^ 9,12 18
!sag 13 3 y=7 t=12 if=fired:1
!hiddenstep 12 3 y=8`,`Donmuş Şelale | Frozen Waterfall
s 2,12
d 26,12
!timestill
!spikerain 6 9 2 t=80
!sag 14 3 t=12`,`Kendinden Kaç | Outrun Yourself
s 2,12
d 4,12 off
room 1,4 28x9
k key 26,12
!echo 70
fill 14,11 2x2
pit 8 2
pit 20 2
@ got:k: door on`,`Geç Kalan Zemin | The Late Floor
s 2,12
d 26,12
a block 8,13 4x4 off
cut 8,13 4x4
@ t120: a on; wait 90; a drop
!liar 5 10 safe
b block 16,13 4x4
@ x>14: b off; wait 50; b on
!impatience 1 4 t=100`,`Zamanı Boz | Break the Clock
s 2,12
d 26,12
!overclock 4 2.5
!piston 8 2 0 t=160
!piston 13 2 80 t=160
!slowmo 17 .4 100
!piston 18 3 0 t=80
!pop 23 1 o=2`,`Son Denemen | Your Last Attempt
s 3,12
d 26,12
!lastself
!patrolspike 9 1 3 90
fill 14,11 2x2
!pop 20 2 o=2`,`Tekrar Tekrar | Again and Again
s 2,12
d 26,12
!rewinder 10 40 id=a
!rewinder 16 60 id=b
!rewinder 22 90 id=c
!pop 8 1 if=fired:a o=2
!pop 14 1 if=fired:b o=2
!pop 19 1 if=fired:c o=2`,`Kum Saati | Hourglass
room 1,3 28x10
s 14,12
d 14,4
fill 12,5 6x1
a block 1,13 28x4
@ t30: a lin 0,-2 120; wait 150; a lin 0,2 120
fill 6,9 3x1
fill 21,9 3x1
fill 9,7 2x1
fill 19,7 2x1
!spikerain 5 2 18 3 t=90
!pop 13 2 y=5 o=2 if=y<6`,`Hızlandırılmış Ders | Accelerated Course
s 4,12
d 27,12
!hunterwall 24 330
!overclock 12 1.45
!pop 11 1 o=2
fill 16,12 1x1
pit 19 2
!pop 23 1 o=2.4`,`Paralel Zaman | Parallel Time
room 1,3 28x4
room 1,9 28x4
cut 26,7 2x2
s 2,6
d 2,12
!echo 110
!pop 10 2 y=7 o=2
!sag 18 2 y=7 h=2 t=6
!pop< 14 2 o=2 if=y>8
!pop< 6 1 o=2 if=y>8`,`Duran Testereler | Standing Saws
s 2,12
d 26,12
!timestill
!sawrail 7 5 2 0 6 60
!sawrail 12 11 2 0 -6 60
!sawrail 17 5 2 0 6 60
!lasergate 22 0
!pop 20 1 o=2`,`Dejavu | Deja Vu
s 2,12
d 26,12
!teleport 26 12 o=0
!drop 10 3
@ x>24: warp 2,12; quake 8
!pop 14 2 if=fired:3 o=2
!pop 20 1 if=fired:3 o=2
[runner] !pop 7 1 if=fired:3 o=2`,`Gecikmeli Kapı | Delayed Door
room 1,3 28x10
s 2,12
d 26,12
!timestill
fill 8,9 1x4
fill 5,11 2x2
fill 18,9 1x4
!runner -14 -5 60 o=3
fill 11,8 4x1
fill 14,11 2x1
fill 16,10 2x1
!sawrail 9 6 1.6 8 0 90
fill 20,11 2x1`,`Sonsuz Döngü | Infinite Loop
opt wrap
room 0,5 30x8
s 4,12
d 15,6
fill 13,7 5x1
fill 8,11 2x2
!echo 80
fill 20,9 3x1
fill 24,11 2x2
!pop 16 1 y=7 o=2 if=y<7.5
!lasergate 28 0`,`FİNAL: Saat Kulesi | FINALE: The Clock Tower
opt boss
room 1,3 28x10
s 2,12
d 14,12 off
b boss 13.5,3 3
k1 key 26,12
k2 key 14,8 off
k3 key 3,7 off
fill 12,9 6x1
fill 9,11 2x1
fill 19,11 2x1
fill 7,9 2x1
fill 1,8 4x1
h1 saw 14,7 1.6 osc 8,0 160
h2 saw 8,3 1.6 osc 0,8 120
e echo 0,-3 lag 100 off
@ got:k1: k2 on; time .5; quake 10
@ got:k2: k3 on; time 1.5; quake 10; e on
@ got:k3: time 1; e off; b off; h1+h2 off; quake 20; wait 20; door on`]};var s={name:{tr:"Karanlık Oda",en:"The Dark Room"},levels:[`Işıklar Söndü | Lights Out
s 2,12
d 26,12
!blackout 7 3.2
pit 11 2
!pop 17 2 o=2`,`Fener | The Lantern
opt dark 2.6
room 1,3 28x10
s 2,12
d 26,4
la lamp 8,8
lb lamp 16,5
fill 6,11 3x1
fill 10,9 3x1
fill 14,7 3x1
fill 19,6 2x1
fill 23,5 6x1
!fakefloor 12 1 y=9 h=1
!pop 24 1 y=5 o=.8`,`Gözler | Eyes
opt dark 2.8
s 2,12
d 26,12
!watcher 14 6 .75 1.6
!watcher 26 6 .6 1.6
pit 10 2
fill 16,11 2x2`,`Görünmez Kahraman | The Invisible Hero
s 2,12
d 26,12
!vanish 5 400
pit 9 2
pit 15 2
!pop 20 2 o=2.4`,`Lazer Işığında | By Laser Light
opt dark 2.4
s 2,12
d 26,12
!lasergate 8 0
!lasergate 13 30
!lasergate 18 60
!drop 21 2`,`El Yordamı | Feeling the Way
opt dark 1.8
room 1,3 28x10
s 2,12
d 27,12
fill 8,9 2x4
fill 5,11 2x2
pit 13 2
fill 18,11 2x2
!bluff 15 2 o=3
!pop 23 1 o=1.8
[jumper] !landpit 21 2 o=3
[runner] !press 21 2 5 o=1.2 t=12
[waiter] !pop 12 2 o=2.2`,`Ateş Böcekleri | Fireflies
opt dark 2.4
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
a plat 7,12 3x1
b plat 12,10 2x1
c plat 17,12 3x1
la lamp 8,9 osc 4,0 160
lb lamp 18,9 osc 5,0 160
!shy 21 2 1 1 y=11 o=2
!sawrail 12 5 1.6 0 4 100
!pop 25 1 o=2.4`,`Yalancı Işık | False Light
opt dark 2.2
s 14,12
d 2,12
lamp1 lamp 26,11
!bite 26 12
!liar 18 10 right
!pop< 10 2 o=2
!drop< 6 2 o=1.5`,`Koridorda Biri Var | Someone in the Corridor
opt dark 2.6
room 1,9 28x4
s 4,12
d 27,12
!watcher 1 10 1.55 1.8
fill 11,12 1x1
fill 16,12 1x1
!pop 21 1 o=2.2`,`Karanlıkta Zıplama | A Leap in the Dark
opt dark 2.6
room 1,3 28x14
fill 1,13 4x4
s 2,12
d 27,8
!crumbs 6 4 4 -1 s=3
fill 23,9 6x8
la lamp 24,6
!arrows 6 -1 120
!pop 23 1 y=9 o=3`,`Gece Görüşü | Night Vision
opt dark 2.2
s 2,12
d 26,12
!redlight 12 60
pit 7 2
fill 12,11 2x2
cut 18,13 2x1`,`Sönen Lambalar | Dying Lamps
room 1,4 28x9
s 2,12
d 26,12
opt dark 2
la lamp 7,8
lb lamp 14,8
lc lamp 21,8
@ x>6: la off
@ x>13: lb off
@ x>20: lc off
!pop 8 2 o=1.6
!press 14 2 4 o=1.3 t=14
!drop 21 2 o=1.5`,`Gölge Oyunu | Shadow Play
opt dark 3
room 1,3 28x10
s 2,12
d 26,12
!shadowblade 6 1.3
fill 7,11 3x2
fill 14,9 3x4
fill 12,11 2x2
!pop 20 2 o=2
[jumper] !landpit 6 2 o=3
[runner] !drop 23 2 o=1.2
[waiter] !pop 23 2 o=2.2`,`Kör Nokta | Blind Spot
opt dark 2.6
s 2,12
d 26,12
!drifter 8 11 8 1.5 1
!pop 13 2 o=2 t=60
@ x>17: cam off
!glass 18 11 1 2
!pop 22 1 o=2`,`Fısıldayan Duvarlar | Whispering Walls
opt dark 2.4
s 2,12
d 24,12
!press 7 2 5 o=1.4 t=14
!pillar 12 1 2 o=1.6
!press 16 2 5 o=1.4 t=14
!vise 3 200 8 5
!pop 21 1 o=2`,`Saklambaç | Hide and Seek
opt dark 2.4
room 1,3 28x10
s 14,12
d 14,12 off
k1 key 3,12
k2 key 26,8
fill 25,9 4x1
fill 21,11 3x1
!watcher 14 4 .85 1.6
!pop< 8 2 o=2
@ keys2: door on; say door_home`,`Ters Fener | Reverse Lantern
opt dark 2.6
s 2,12
d 26,12
!invert 9 t=200
la lamp 14,8
pit 13 2
!pop 19 2 o=2.2`,`Küçük ve Karanlık | Small and Dark
opt dark 1.8
room 1,3 28x10
s 2,12
d 27,12
!shrinker 5 12
a block 9,3 5x9.3
!sawrail 16 11.6 1.4 4 0 90
!normer 22 12
!pop 24 1 o=1.6
[jumper] !landpit 22 2 o=3
[runner] !drop 17 2 o=1.2
[waiter] !pop 16 2 o=2.2`,`Yıldırım | Lightning
opt dark 1.5
s 2,12
d 26,12
@ t40: dark 0; wait 12; dark 1.5; wait 110; dark 0; wait 12; dark 1.5; wait 110; dark 0; wait 12; dark 1.5
pit 6 2
fill 10,11 2x2
pit 14 3
^ 20,12 2
!ceilpop 23 2 5 o=2
!pop 17 1 o=2`,`FİNAL: Karanlığın Gözü | FINALE: The Eye of Darkness
opt boss dark 3
room 1,3 28x10
s 2,12
d 26,12 off
b boss 13.5,5 3 osc 0,2 140
k1 key 14,11
k2 key 3,7 off
k3 key 26,7 off
fill 1,8 4x1
fill 25,8 4x1
fill 6,10 3x1
fill 21,10 3x1
fill 9,12 2x1
fill 19,12 2x1
la lamp 3,5 off
lb lamp 26,5 off
e1 eye 14,4 1.4 off
l1 laser 11,3 1x10 per 60,80 
l2 laser 18,3 1x10 per 60,80,70
@ got:k1: k2 on; la on; dark 2; quake 12
@ got:k2: k3 on; la off; lb on; dark 1.7; e1 on; e1 chase xy .7
@ got:k3: e1 off; lb off; b off; dark 0; quake 20; wait 20; door on`]};var f={name:{tr:"Zihin Oyunları",en:"Mind Games"},levels:[`Sağ mı Sol mu | Right or Left
s 2,12
d 26,12
!invert 8
pit 12 3
^ 17,12 1
!pop 22 1 o=2`,`Seni Tanıyorum | I Know You
s 2,12
d 26,12
pit 12 2
[base] !drop 18 3
[base] !pop 8 1 o=2
[jumper] !ceilpop 8 4 5 o=3
[jumper] !landpit 15 3 o=4
[jumper] !bluff 20 2 o=4
[runner] !press 8 2 5 o=1.2 t=12
[runner] !press 17 3 5 o=1.2 t=12
[waiter] !hunterwall 24 260
[waiter] !pop 18 1 o=2`,`İkizler | The Twins
room 1,3 28x10
s 14,12
d 26,12
@ t15: split mirror
^ 6,12 1
fill 20,12 1x1
fill 9,12 1x1
!pop 23 1 o=2
[jumper] !landpit 21 2 o=3
[runner] !pop 17 1 o=1.2
[waiter] !pop 17 2 o=2.2`,`Sahte Zafer | Fake Victory
s 2,12
d 2,12 off
!fakewin 14 12 then=door on; quake 12; grav up; wait 40; grav down
!drop< 7 3 if=fired:1
!pop< 11 1 o=1.5 if=fired:1`,`Yalancı Çoban | The Liar's Signs
room 1,3 28x10
s 14,12
d 27,4
!liar 10 11 right
!liar 18 11 left
fill 20,11 3x1
fill 24,9 3x1
fill 19,7 4x1
fill 24,5 5x1
fill 6,11 3x1
fill 2,9 3x1
!bite 3 8
!sag 19 3 y=7 t=14
!pop 25 1 y=5 o=.8 if=y<6
!pop 17 2 o=2`,`Kumandan Bozuldu | Your Controls Are Fine
s 2,12
d 26,12
!jumpinvert
pit 8 2
^ 13,12 1
pit 18 2
!pop 23 1 o=2`,`Alışkanlık | Force of Habit
s 2,12
d 26,12
!drop 8 2 o=1.5
!drop 13 2 o=1.5
a ^ 18,12 2 hid
@ jump&x>16: a pop; wait 60; a in
!glass 21 5 1 5
[jumper] !ceilpop 22 3 5 o=2
[waiter] !impatience 4 3 t=30`,`Kamera Şakası | Candid Camera
room 1,3 28x10
s 2,12
d 26,4
fill 6,11 3x1
fill 10,9 3x1
fill 14,7 3x1
fill 19,7 2x1
fill 22,5 7x1
!drifter 9 18 7 1.45 60 t=160
!sag 14 3 y=7 t=16
!pop 23 1 y=5 o=2.2`,`Ayna Ayna | Mirror, Mirror
s 2,12
d 27,12
!mirrordoor
!mirrorspike 21
pit 13 4
a plat 13,13 4x1
@ x>10: a off; wait 60; a on
fill 8,12 1x1
fill 21,12 1x1`,`Öl ki Öğren | Learn by Losing
s 2,12
d 26,12
[base] !drop 9 3
[base] !pop 16 2 o=2
[left] !pop 5 1 o=1.6
[left] !drop 11 3
[mid] !press 12 3 5 o=1.2 t=12
[mid] !pop 18 1 o=2
[right] !landpit 18 3 o=3
[right] pit 16 1
[right] !pop 23 1 o=2`,`Kapı Yürüyor | The Door Walks Off
s 2,12
d 22,12
!walkdoor 1.35 t=260 o=3
fill 12,11 2x2
!pop 18 1 o=2`,`Bir İki Üç | One Two Three
s 2,12
d 26,12
k1 key 8,11
k2 key 14,11 off
k3 key 20,11 off
@ got:k1: k2 on; rev on
@ got:k2: k3 on; rev off; grav up; wait 30; grav down
@ got:k3: k3 off; door tp 2,12
!pop< 17 1 o=2 if=got:k3
!drop< 10 2 if=got:k3`,`Görünmez Labirent | Invisible Maze
room 1,4 28x9
s 2,12
d 26,12
!glass 8 4 1 7
!glass 12 11 1 2
!glass 16 4 1 7
!glass 20 11 1 2
!pop 22 2 o=2
!bluff 13 2 o=2`,`Panik Düğmesi | Panic Button
room 1,4 28x9
s 2,12
d 26,12
b btn 12,12 1
!liar 12 9 no
a block 21,0 1x4
@ x>17&off:g: a slam 0,9 12
@ got:b: g off; quake 6
g sign 20,9 icon no
!ceilpop 11 3 4 o=2 t=60
@ got:b&x>17: wait 1
c ^ 16,12 2 hid
@ got:b: c pop; wait 60; c in`,`Çift Kişilik | Split Personality
room 1,3 28x4
room 1,9 28x4
cut 14,7 2x2
s 2,12
d 27,12
!portal 5 12 4 6
@ t1: wait 4; split same
!pop 12 1 o=2
pit 19 2
!pop 23 1 o=1.6`,`Hiçbir Şey Yapma | Do Nothing
s 2,12
d 26,12
a plat 1,13 4x1
cut 1,14 4x3
@ idle60: a legs; a lin 22,0 300
pit 5 20
!arrows 6 -1 140
v 12,5 4`,`Son Bir Yalan | One Last Lie
room 1,3 28x10
s 2,12
d 26,12
!fakewin 20 12 then=rot cw; wait 60; rot ccw
!glass 22 3 1 8
!pop 24 1 o=1.6
fill 9,11 2x2
!pop 14 2 o=2`,`Dikkat Dağıtıcı | The Distraction
s 2,12
d 26,12
b boss 13,5 3 osc 4,0 120
@ x>4: say boo; quake 20
@ x>12: say behind; hush
!drop 8 2 o=1.4
!pop 16 1 o=1.6
!drop 20 3 o=1.4`,`Hafıza | Memory
opt honest
s 2,12
d 26,12
a ^ 7,12 2
b ^ 11,12 2
c ^ 16,12 2
e ^ 20,12 2
@ t70: a+b+c+e cloak; say remember
@ x>5: a+b+c+e cloak`,`FİNAL: Aklındaki Kapı | FINALE: The Door in Your Head
opt boss
room 1,3 28x10
s 14,12
d 14,12 off
b boss 13.5,3 3 osc 0,2 150
k1 key 4,12
k2 key 25,8 off
k3 key 4,8 off
fill 1,9 5x1
fill 24,9 5x1
fill 7,11 2x1
fill 21,11 2x1
a1 ^ 10,12 1 hid
a2 ^ 18,12 1 hid
f1 fdoor 27,12 off
l1 laser 14,3 1x10 off
@ got:k1: rev on; k2 on; a2 pop; quake 10
@ got:k2: rev off; k3 on; f1 on; a1 pop; l1 on; wait 50; l1 off; wait 70; l1 on; wait 50; l1 off
@ got:k3: b off; f1 off; a1+a2 in; quake 20; say fine; wait 20; door on
[jumper] @ got:k1: grav up; wait 30; grav down
[runner] p1 shot 28,12 shoot -27,0 130 off
[runner] @ got:k1: p1 on`]};var n={name:{tr:"Gerçeklik Hatası",en:"Reality Error"},levels:[`Ekran Dışı | Off Screen
opt wrap
room 0,5 30x8
s 4,12
d 26,12
fill 13,5 2x8
!pop< 1 1 o=1.6
!pop< 28 1 o=1.8 if=x>20`,`Ters Görüntü | Mirrored Picture
s 2,12
d 26,12
!mirrorview 7
pit 11 3
!pop 18 2 o=2`,`Her Zıplayışta | With Every Jump
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
!jumpswap 7 4 5 0 y=12 s=3
!pop 25 1 o=2`,`Bozuk Zemin | Corrupted Floor
s 2,12
d 26,12
!fakefloor 6 2
!fakefloor 10 1
!fakefloor 13 3
!fakefloor 19 2
!pop 22 1 o=1.6`,`Döngüsel Merdiven | Looping Stairs
opt wrap honest
room 0,3 30x10
s 4,12
d 15,4
fill 13,5 5x1
fill 24,11 3x1
fill 28,9 2x1
fill 0,9 1x1
fill 3,7 4x1
fill 8,6 2x1
!sag 8 2 y=6 t=3
!pop 14 1 y=5 o=.8 t=50`,`Yer Değiştir | Trade Places
s 2,12
d 26,12
fill 14,5 2x8
a sign 20,10 icon swap
c mob 22,12
@ x>11: swap c
!pop< 24 1 o=1 if=fired:1
!pop 24 1 o=1.6 if=fired:1`,`Katmanlar | Layers
room 1,3 28x10
s 2,12
d 26,12
a block 8,9 2x4
b block 13,9 2x4 off
c block 18,9 2x4
@* jump: a+b+c tog
^ 16,12 1
!pop 22 1 o=2
[jumper] !landpit 23 2 o=3
[runner] !pop 7 1 o=1.2
[waiter] !pop 7 2 o=2.2`,`Çözünürlük | Resolution
room 1,3 28x10
s 2,12
d 26,12
!shrinker 6 12
a block 10,3 2x9.3
!grower 15 12
a2 crumb 18,13 2x1
cut 18,14 2x3
!normer 22 11
!pop 24 1 o=1.4
[jumper] !landpit 17 2 o=3
[runner] !press 13 2 5 o=1.2 t=12
[waiter] !pop 19 2 o=2.2`,`Titreyen Gerçek | Flickering Reality
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
!blinker 6 3 0 y=13 on=60 off=60
!blinker 10 3 60 y=12 on=60 off=60
!blinker 14 3 0 y=11 on=60 off=60
!blinker 18 3 60 y=12 on=60 off=60
!hiddenstep 22 2 y=13
!pop 25 1 o=2.4`,`Yanlış Katman | Wrong Layer
opt arena
room 8,1 15x15
s 9,15
d 21,15
fill 14,9 3x7
fill 9,13 3x1
fill 11,11 3x1
!fakefloor 14 3 y=14 h=2
!roomturn 13 0
@ fired:1&x>19: wait 20; rot ccw
^ 22,6 1`,`Geri Dönüşüm | Recycling
opt wrap
room 0,5 30x8
s 2,12
d 14,6
fill 12,7 6x1
fill 23,11 2x2
fill 19,9 3x1
!gust 0 5 30 8 .5
!pop 12 1 y=7 o=2 if=y<7
!pop 8 2 o=2
!sag 15 2 y=7 t=9`,`Kopyala Yapıştır | Copy Paste
room 1,3 28x10
s 2,12
d 27,12
!bite 8 12
!bite 14 12
!bite 20 12
fill 6,12 1x1
fill 12,11 1x2
fill 18,10 1x3
fill 16,12 1x1
!runner -13 -6 50 o=2
fill 13,7 5x1
fill 22,11 3x1
fill 19,9 3x1`,`Pikselin Ucu | Edge of the Pixel
room 1,4 28x13
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
a plat 7,12 .7x1
b plat 10,11 .7x1
c plat 13,10 .7x1
e plat 16,11 .7x1
f plat 19,12 .7x1
g plat 22,12.5 .7x1
@ on:c: wait 25; c drop
!pop 25 1 o=2
!pop 26 1 o=2.2`,`Çerçeve Kayıyor | The Frame Slips
s 2,12
d 22,12
!drifter 5 10 9 1.35 1
@ x>10: cam 18 9 1.35 90
@ x>19: cam off
!vise 5 260 8 5
pit 9 2
!pop 15 2 o=2
!press 18 2 5 o=1.4 t=14`,`Sonsuz Düşüş | Endless Fall
room 1,1 28x15
fill 1,5 5x1
fill 24,13 5x3
s 2,4
d 26,12
cut 1,16 23x1
@* y>15&x<23: warp 8,1
^ 10,9 1
fill 10,10 1x1
fill 14,8 2x1
fill 18,10 2x1
!sag 18 2 y=10 t=12
!gust 7 1 5 15 .6
!drop 24 2 h=3 o=1.2`,`Hata Ayıklama | Debug Mode
room 1,3 28x10
s 2,12
d 28,12
!portal 8 12 20 5
fill 9,3 1x10
fill 18,6 5x1
!portal 22 5 12 12
fill 17,7 1x6
^ 14,12 1
!portal 16 12 24 12
!pop 19 1 y=6 o=-1.5 t=60 if=y<6
!drop 25 2 o=.6`,`Sahte Kenar | The False Edge
opt wrap
room 0,5 30x8
s 4,12
d 8,12
fill 6,5 1x8
fill 11,5 1x6
!pop< 14 2 o=2
!landpit< 19 3 o=3
pit 22 1`,`Dört Köşe Oyunu | Four Corners
opt arena
room 8,1 15x15
s 9,15
d 15,8 off
fill 14,9 3x1
k1 key 21,15
k2 key 21,2
k3 key 9,2
@ got:k1: rot cw
@ got:k2: rot cw
@ got:k3: rot cw; wait 60; rot cw; door on
^ 14,15 2
^ 22,8 1
!wallpop 8 8 1 o=2`,`Hile Kodu | Cheat Code
room 1,3 28x10
s 2,12
d 26,4
fill 24,5 5x1
fill 10,3 1x10
!liar 5 9 up
a invis 10.2,3 .1x.1
!fakefloor 10 1 y=12 h=1
@ j3: say cheat; grav up; wait 60; grav down
!spring 14
fill 18,8 3x1
!pop 24 1 y=5 o=3 if=y<6`,`FİNAL: Mavi Ekran Değil | FINALE: Not a Blue Screen
opt boss wrap
room 0,3 30x10
s 4,12
d 15,12 off
b boss 13.5,3 3 osc 0,1.5 130
k1 key 26,12
k2 key 15,8 off
k3 key 2,8 off
fill 13,9 5x1
fill 10,11 2x1
fill 19,11 2x1
fill 1,9 4x1
fill 24,11 3x1
fill 28,9 2x1
a ^ 12,12 2 hid
c ^ 17,12 2 hid
s1 shot 28,12 shoot -27,0 150 off
@ got:k1: flipx on; k2 on; a pop; quake 10
@ got:k2: flipx off; k3 on; c pop; s1 on; quake 10
@ got:k3: s1 off; a+c in; b off; quake 20; wait 20; door on`]};var x={name:{tr:"Son Paradoks",en:"The Final Paradox"},levels:[`Başladığın Yer | Where You Began
s 3,12
d 9,12
pit 11 2
!pop 16 1 o=2
@ near:door:3: door tp 25,12
@ near:door:3&fired:2: door tp 2,12
!drop< 18 2 if=fired:3
!pop< 7 1 o=2 if=fired:3`,`Zıplamak Yok | No Jumping
s 2,12
d 26,12
a v 1,5 28
@* jump: a lin 0,3 12; wait 12; a lin 0,-3 40
!drop 10 2 o=1.4
a2 thin 18,13 3x1
pit 18 3
!pop 23 1 o=2`,`Dikenler Dost | Friendly Spikes
s 2,12
d 26,12
!scarecrow 7 5
!drop 13 2 o=-3
b ^ 13,12 2 safe
!scarecrow 17 3
!press 20 2 5 o=1.4 t=12
^ 23,12 1`,`Kapı Avcısı | Door Hunter
room 1,3 28x10
s 2,12
d 14,12
!walkdoor 1.5 t=180
!hunterwall 14 260 10 3
fill 20,11 2x2
!pop 18 1 o=2`,`Dönen Labirent | Spinning Maze
opt arena
room 8,1 15x15
s 9,15
d 15,15 off
fill 12,14 1x2
fill 18,14 1x2
fill 14,5 3x1
@ x>19&y>13: rot cw
@ x>20&y<4: rot cw
@ x<10&y<4&fired:2: rot cw
@ x<10&y>13&fired:3: rot cw; door on
> 8,8 2
^ 20,15 1
!wallpop 22 8 -1 o=2`,`Geçmişin Yükü | Burden of the Past
room 1,4 28x9
s 2,12
d 26,12
k key 14,8
fill 12,9 5x1
fill 9,11 2x1
!echo 45
!rewinder 20 60 if=got:k
!pop 22 1 o=2 if=fired:1
pit 18 2`,`Küçük Dev Adam | Little Giant
room 1,3 28x10
s 2,12
d 27,12
!shrinker 5 12
a block 8,3 1x9.3
!grower 11 12
b crumb 14,13 3x1
cut 14,14 3x3
!shrinker 20 12
c block 23,3 2x9.3
!pop 21 1 o=.5 w=20
!pop 26 1 o=2
[runner] !pop 13 1 o=1.2
[waiter] !pop 19 2 o=2.2`,`Işıksız Testereler | Unlit Saws
opt dark 2.2
s 2,12
d 26,12
!timestill
!sawrail 8 5 2 0 6 70
!sawrail 13 11 2 0 -6 70
!sawrail 18 5 2 0 6 60
!pop 22 1 o=2`,`İkiz Düşünce | Twin Thoughts
room 1,3 28x10
s 14,12
d 2,12
@ t10: split mirror
^ 18,12 1
pit 21 2
^ 10,12 1
pit 6 2
fill 25,12 1x1
[jumper] !landpit< 9 2 o=3
[runner] !pop< 13 1 o=1.2
[waiter] !pop< 13 2 o=2.2`,`Yalancı Yerçekimi | False Gravity
s 2,12
d 26,5 up
!flip 8 g=up
^ 12,12 4
v 12,5 2
!flipgate 10 6
!flip 17 g=up
!ceilpop 20 2 5 o=2
@ near:door:2: grav down; wait 30; grav up`,`Her Şey Aynı Anda | Everything at Once
s 2,12
d 26,12
!piston 7 2 0
!arrows 12 -1 120
!lasergate 12 0
pit 15 2
!pop 19 1 o=2
!stalactite 22 2 5 o=1.4`,`Sonsuz Koridor | Endless Corridor
opt wrap
room 0,9 30x4
s 4,12
d 15,12 off
!echo 75
@ x>28: door on; quake 8
!bluff 9 2 o=2.5
!press 20 2 9 o=1.4 t=14
fill 24,12 1x1`,`Güven Bana | Trust Me
room 1,3 28x14
fill 1,13 4x4
fill 25,13 4x4
s 2,12
d 27,12
!hiddenstep 6 3 y=13
!hiddenstep 11 3 y=12
!hiddenstep 16 3 y=11
!hiddenstep 21 2 y=12
a plat 6,10 3x1
b plat 11,9 3x1
@ on:a: wait 5; a drop
@ on:b: wait 5; b drop
!liar 6 8 safe`,`Kırık Pusula | Broken Compass
s 2,12
d 26,12
!invert 6
!flip 10 g=up
v 13,5 2
!flip 17 g=down
@ x>17: rev off
!pop 21 1 o=2
pit 8 1`,`Tersine Evrim | Reverse Evolution
room 1,4 28x9
s 14,12
d 6,12
!bite 26 12
fill 18,12 1x1
!vise 4 220 9 4
!pop< 11 1 o=2
!drop< 8 2 o=1.5`,`Yavaş Ölüm | Slow Burn
s 2,12
d 26,12
!mud 4 5 20 8
!hunterwall 24 480
!press 9 2 5 o=1 t=40
!pop 14 1 o=2
!press 18 2 5 o=1 t=30`,`Uçan Halı | Flying Carpet
room 1,3 28x14
fill 1,13 3x4
fill 26,13 3x4
s 2,12
d 27,12
a thin 4,13 4x1
@ on:a: a legs; a lin 18,0 330
!arrows 12 -1 110
!arrows 10 -1 110 55
!stalactite 14 2 3 o=3 t=30
!pop 26 1 o=2.4`,`Dört Mevsim | Four Seasons
room 1,4 28x9
s 2,12
d 26,12
!ice 4 6
!pop 8 1 o=2.4
!glue 11 4 4 9
!piston 12 2 0 4 t=100
!feather 16 4 4 9
^ 17,12 3
!gust 21 4 4 9 -.9
!pop 23 1 o=2`,`Son Adım | The Last Step
room 1,3 28x10
s 2,12
d 26,12
pit 8 2
!press 12 2 3 o=1.4 t=14
fill 16,12 1x1
@ near:door:2: door tp 14,12; quake 8
@ near:door:2&fired:2: door tp 26,12
!drop 22 2 if=fired:3 o=1.6
!pop< 18 1 o=2 if=fired:2`,`FİNAL: Şeytanın Paradoksu | FINALE: The Devil's Paradox
opt boss
room 1,3 28x10
s 2,12
d 14,12 off
b boss 13,3 3.4 osc 0,1.5 140
k1 key 26,12
k2 key 3,7 off
k3 key 26,7 off
k4 key 14,10 off
fill 1,8 4x1
fill 25,8 4x1
fill 6,10 3x1
fill 21,10 3x1
fill 12,11 6x1
fill 4,12 1x1
fill 25,12 1x1
a ^ 10,12 1 hid
c ^ 19,12 1 hid
e1 eye 14,4 1.4 off
w block 9,-1 2x4
v2 block 19,-1 2x4
@ x>8: w slam 0,8 26; wait 50; w mv 0,-8 30
@ got:k1: k2 on; a pop; rev on; wait 90; rev off
@ got:k2: k3 on; c pop; e1 on; e1 chase xy .75; v2 osc 0,8 120
@ got:k3: e1 off; k4 on; v2 off; time .6; dark 3
@ got:k4: time 1; dark 0; a+c in; b off; fakewin; wait 70; door on; quake 20`]};var o={name:{tr:"Gizli Odalar",en:"Secret Rooms"},levels:[`Bölüm Seçme Ekranı | The Level Select Screen
room 1,1 28x15
s 2,14
d 26,2
fill 1,15 28x1
t1 plat 5,13 2x1
t2 plat 9,12 2x1
t3 plat 13,11 2x1
t4 plat 17,10 2x1
t5 plat 21,9 2x1
t6 plat 25,8 2x1
t7 plat 21,6 2x1
t8 plat 17,5 2x1
t9 plat 21,4 2x1
t10 plat 25,3 3x1
t11 plat 5,9 2x1
t12 plat 9,8 2x1
t13 plat 13,7 2x1
t14 plat 5,5 2x1
t15 plat 9,4 2x1
@ on:t3: wait 12; t3 drop
@ on:t6: wait 14; t6 mv -3,0 20
@ on:t8: wait 10; t8 drop
@ on:t10: door tp 5,4; quake 10
@ on:t13: wait 14; t13 drop`,`On Üç | Thirteen
room 1,3 28x10
opt dark 3
s 13,12
d 13,4
fill 12,5 4x1
!watcher 26 4 .9 1.6
fill 6,11 3x1
fill 2,9 3x1
fill 6,7 3x1
!sag 6 3 y=7 t=13
!pop 14 1 y=5 o=4 if=y<6`,`Sabır Odası | The Waiting Room
s 2,12
d 26,12
a ^ 6,12 18
@ idle240: a in; say fine`,`Aynanın Öbür Yüzü | Behind the Mirror
room 1,3 28x10
s 14,12
d 14,4
@ t10: split mirror; flipx on
fill 12,5 6x1
fill 6,11 3x1
fill 21,11 3x1
fill 9,9 2x1
fill 19,9 2x1
fill 8,7 2x1
fill 20,7 2x1
^ 10,12 1`,`Paradoksun Dışı | Outside the Paradox
opt wrap
room 0,2 30x15
s 15,11
d 15,3
a plat 13,12 5x1
b plat 7,11 3x1
c plat 3,9 2x1
h plat 0,8 2x1
e plat 26,7 3x1
f plat 20,6 3x1
g plat 13,4 5x1
@ on:b: wait 14; b drop
@ on:e: wait 14; e drop
@ on:f: wait 12; f lin 0,1 30
!echo 90`]};var l={name:{tr:"Antrenman",en:"Training"},levels:[`Deneme: Batan Zemin | Trial: Sinking Floor
s 2,12
d 26,12
!sinker 10 6 4 t=60
^ 12,12 1`,`Deneme: Yürüyen Platform | Trial: Walking Platform
s 2,12
d 26,12
pit 8 12
!walkaway 5 3 12 t=25 y=13`,`Deneme: Takas Zemin | Trial: Swap Floor
s 2,12
d 26,12
pit 8 9
!swapfloor 10 3 12 12 y=13
!swapfloor 13.5 1 14 11 y=15`,`Deneme: Kovalayan Diken | Trial: Chasing Spike
s 4,12
d 26,12
!chaser 1 1.7 if=x>6
fill 12,11 2x2
pit 19 2`,`Deneme: Çukur Çenesi | Trial: Pit Jaws
s 2,12
d 26,12
!pitjaw 9 3
!pitjaw 18 2`,`Deneme: Diken Nöbeti | Trial: Spike Shift
s 2,12
d 26,12
!jumpspikes 8 5 3`,`Deneme: Asansör Kapı | Trial: Elevator Door
room 1,3 28x10
s 2,12
d 22,12
!liftdoor -7 150
fill 12,11 2x2
fill 16,9 3x1
^ 20,12 5`,`Deneme: Zıplayan Kapı | Trial: Hopping Door
s 2,12
d 24,12
!hopdoor -3 o=5
^ 19,12 1`,`Deneme: Bekçili Anahtar | Trial: Guarded Key
s 2,12
d 26,12
!keyguard 14 11 2 t=90`,`Deneme: İkiz | Trial: Twin
s 14,12
d 26,12
!twin 15 t=200
^ 8,12 1
^ 20,12 1`,`Deneme: Düşen Testere | Trial: Falling Saw
s 2,12
d 26,12
!sawdrop 10 2 o=1.3 back=1
!sawdrop 17 2 o=1.3 back=1`,`Deneme: Pusu Lazeri | Trial: Ambush Laser
s 2,12
d 26,12
!ambushlaser 10 o=1.3
!ambushlaser 18 o=1.3`,`Deneme: Hava Lazeri | Trial: Airborne Laser
s 2,12
d 26,12
!airlaser 8
pit 10 2
pit 17 2`,`Deneme: Pusu Oku | Trial: Ambush Arrow
s 2,12
d 26,12
!sniper 8 12 -1
!sniper 15 11 -1`,`Deneme: Nöbetçi | Trial: Guard
s 2,12
d 26,12
!guard 10 6 120
!guard 19 3 90`,`Deneme: Mayın | Trial: Mine
s 2,12
d 26,12
!mine 10 12 4 t=22
!mine 18 12 4 t=14`]};var k=[i,e,a,r,p,t,s,f,n,x],N=o,q=l,R=200,M=[...k.flatMap(d=>d.levels),...o.levels,...l.levels];export{k as a,N as b,q as c,R as d,M as e};
