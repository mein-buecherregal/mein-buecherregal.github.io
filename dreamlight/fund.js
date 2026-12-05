/* Fundstücke & Karte.
   Quellen: GIGA (Edelsteine, Fische), GameSpot/GIGA/GamePro (Erze & Boden), playnews.gg (Blütenwunsch-Regionen),
   Dreamlight Valley Wiki + playnews.gg (Meer der Erinnerungen), deutsche Ortsnamen Meer der Erinnerungen: eigene Screenshots.
   Namen ohne bekannte deutsche Übersetzung bleiben englisch und tragen in der App „EN“.

   GEBIETE: Reich|Gruppen-ID|Gruppenname|Biom-ID|Biomname|x|y   (x/y nur fürs Tal, in Prozent)
   FUNDE:   Kategorie|Name|Fundorte (Biom-ID, @Gruppe oder V* = ganzes Tal)|Farbe der Wellen|Hinweis|EN
            Kategorien: g = Edelstein, e = Erz & Boden, f = Fisch & Meeresfund
            Farben: w = weiß, b = blau, o = orange/gold, x = offenes Wasser */
window.FUND_B=`V|V||vergessen|Vergessenes Land|24|29
V|V||sonnige|Sonnige Ebene|21|51
V|V||eisige|Eisige Höhen|79|21
V|V||lichtung|Lichtung des Vertrauens|27|80
V|V||platz|Hauptplatz|52|46
V|V||wald|Wald der Tapferkeit|80|44
V|V||wiese|Friedliche Wiese|49|65
V|V||strand|Schillernder Strand|81|69
E|E1||docks|Docks
E|E1||aussicht|Aussichtspunkt
E|E1||innenhof|Innenhof
E|E1||ruinen|Ruinen
E|E2||steppe|Steppe
E|E2||oednis|Ödnis
E|E2||grenz|Grenzland
E|E2||oase|Oase
E|E3||grasland|Grasland
E|E3||promenade|Promenade
E|E3||hain|Hain
E|E3||lagune|Lagune
S|S0||bindung|Bindung
S|S1||tiefwald|Tiefer Wald
S|S1||teekanne|Teekannenfälle
S|S1||festung|Gefallene Festung
S|S1||bohnen|Bohnenrankensumpf
S|S2||elysium|Elysische Gefilde
S|S2||feuersteppe|Feurige Steppe
S|S2||statue|Schatten der Statue
S|S2||olymp|Olymp
W|W1|Feenlichtung|eisbecher|Eisbecher-Ufer
W|W1|Feenlichtung|feenhuegel|Feen-Hügel
W|W1|Feenlichtung|honigfaelle|Honigfälle
W|W1|Feenlichtung|hundert|Hundertmorgenfelder
W|W2|Reizvolle Schlucht|laufsteg|Laufsteg-Fluss
W|W2|Reizvolle Schlucht|paisley|Paisley-Park
W|W2|Reizvolle Schlucht|morast|Modischer Morast
W|W2|Reizvolle Schlucht|haute|Haute-Plateau
W|W3|Verzauberte Alpen|bfarm|Wunschblüten-Farm
W|W3|Verzauberte Alpen|hochland|Hochland-Farm
W|W3|Verzauberte Alpen|gipfel|Silberner Gipfel
W|W3|Verzauberte Alpen|toelpel|Tölpel-Tal
W|W3|Verzauberte Alpen|wunschweg|Wunschweg
K|K1|Schiffswrackküste|haifisch|Haifischflossen-Insel
K|K1|Schiffswrackküste|hoelle|Höllenfestung
K|K1|Schiffswrackküste|muschel|Muschelbucht
K|K1|Schiffswrackküste|grotte|Grotte des Entdeckergeists
K|K2|Bonbonbucht|kuchen|Kuchengipfel
K|K2|Bonbonbucht|fjord|Glasiertes Fjord
K|K2|Bonbonbucht|minz|Pfefferminzplatz
K|K2|Bonbonbucht|suess|Süßwasserbucht
K|K3|Königreich Oublié|salz|Saltwater Square
K|K3|Königreich Oublié|lagune2|Forgotten Lagoon
K|K3|Königreich Oublié|koralle|Coral Coast
K|K3|Königreich Oublié|garten|Grand Garden
H|H1||schlummer|Schlummerblüten-Felder
H|H1||gloom|Gloommeadow
H|H1||brave|Braveheart Grove
H|H1||nectar|Nectar Apiary`;

window.FUND_I=`g|Amethyst|vergessen;eisige
g|Glänzender Amethyst|vergessen;eisige
g|Aquamarin|strand;wald
g|Glänzender Aquamarin|strand;wald
g|Citrin|sonnige;lichtung
g|Glänzender Citrin|sonnige;lichtung
g|Diamant|vergessen
g|Glänzender Diamant|vergessen
g|Granat|wiese;platz;steppe;oednis
g|Glänzender Granat|wiese;platz;steppe;oednis
g|Onyx|V*||selten, aus allen Felsen
g|Peridot|strand;wiese;grasland;promenade
g|Glänzender Peridot|strand;wiese;grasland;promenade
g|Rubin|sonnige||in den Vitalys-Minen
g|Glänzender Rubin|sonnige||in den Vitalys-Minen
g|Saphir|sonnige||in den Vitalys-Minen
g|Glänzender Saphir|sonnige||in den Vitalys-Minen
g|Smaragd|wald;lichtung
g|Glänzender Smaragd|wald;lichtung
g|Topas|platz;docks;innenhof
g|Glänzender Topas|platz;docks;innenhof
g|Turmalin|eisige;sonnige
g|Glänzender Turmalin|eisige;sonnige
g|Vitalys-Kristall|sonnige||in den Vitalys-Minen
g|Kristall|sonnige
g|Alexandrit|oednis;oase
g|Glänzender Alexandrit|oednis;oase
g|Blauer Zirkon|lagune
g|Glänzender blauer Zirkon|lagune
g|Endlosstein|ruinen
g|Glänzender Endlosstein|ruinen
g|Jade|innenhof;aussicht
g|Glänzende Jade|innenhof;aussicht
g|Spinell|promenade;hain
g|Glänzender Spinell|promenade;hain
g|Wabenstein|grenz
g|Glänzender Wabenstein|grenz
g|Opal|bindung
g|Glänzender Opal|bindung
g|Magma|@S2
g|Glänzendes Magma|@S2
g|Reines Eis|@S1
g|Glänzendes reines Eis|@S1
g|Sternsaphir|@S1
g|Glänzender Sternsaphir|@S1
g|Honigwabenstein|@W1
g|Glänzender Honigwabenstein|@W1
g|Jaspis|@W2
g|Glänzender Jaspis|@W2
g|Schwefelkies|@W3
g|Glänzender Schwefelkies|@W3
g|Crystalline Barnacle|@K1|||1
g|Shiny Crystalline Barnacle|@K1|||1
g|Rock Candy|@K2|||1
g|Shiny Rock Candy|@K2|||1
g|Geode|@K3|||1
g|Shiny Geode|@K3|||1
e|Kohleerz|V*;@K1;@K2;@K3
e|Eisenerz|wald;lichtung;sonnige;eisige;vergessen
e|Goldnugget|sonnige;vergessen;eisige
e|Erde|V*||beim Graben
e|Sand|strand||beim Graben
e|Lehm|lichtung;sonnige;vergessen||beim Graben
e|Kieselstein|strand;sonnige;vergessen;wald||beim Graben
e|Schneeball|eisige
e|Pumice Stone|@K1|||1
e|Nougat Nugget|@K2|||1
e|Gold Sand|@K3|||1
f|Algen|V*|x
f|Rote Algen|V*|x
f|Fisch aus dem Hier und Dort|V*|x
f|Barsch|wiese;wald;sonnige;eisige;oase;grasland;promenade;hain;lagune|x
f|Brasse|wiese|b
f|Buntbarsch|sonnige;eisige;@W1|b
f|Flussbarsch|wald;sonnige;hain;lagune|w
f|Fugu|strand|o|nur bei Regen
f|Garnele|strand|b
f|Hecht|wald|o
f|Hering|strand;lichtung|w
f|Hummer|lichtung|o
f|Kabeljau|strand;lichtung;vergessen;docks;aussicht;@W2|x
f|Karpfen|wald;sonnige|b
f|Königsfisch|strand|b
f|Krabbe|eisige;@W3|b
f|Lachs|sonnige;eisige;grasland;promenade|w
f|Lanzenfisch|vergessen|b
f|Regenbogenforelle|wiese;wald;oase|w
f|Schwertfisch|strand|o|nur bei Sonne
f|Seeteufel|vergessen|o
f|Seezunge|vergessen;docks;aussicht|w
f|Thunfisch|lichtung;vergessen;@W3|w
f|Tintenfisch|lichtung;vergessen|b
f|Weißer Stör|eisige|o
f|Wels|wiese|o
f|Zander|sonnige|o
f|Pirarucu|grasland;promenade;hain;lagune|b
f|Brilliantblauer Seestern|oase|o
f|Hübscher rosa Seestern|oase|o
f|Dünenjäger|oase|b
f|Maifisch|docks;aussicht|w
f|Oktopus|docks;aussicht|b
f|Piranha|lagune|o
f|Prisma-Garnele|hain|o
f|Roboterfisch|docks;aussicht|o
f|Sandfisch|steppe;oednis;grenz|w
f|Sandwurm|steppe;oednis;grenz|o
f|Seeschnecke|docks;aussicht|b
f|Skelettfisch|steppe;oednis;grenz|b
f|Skorpion|steppe;oednis;grenz|b
f|Zitteraal|grasland;promenade|o
f|Einsiedlerkrebs mit Zauberer-Hut|bindung|o
f|Koi|bindung
f|Seewolf|bindung|w
f|Neunauge|@S1
f|Fliegender Fisch|@S2
f|Hippocampus|@S2
f|Miesmuschel|@S2
f|Stygischer Schlammspringer|@S2
f|Honigkoralle|@W1|w
f|Tigger-Fisch|@W1|o
f|Gänsefedern|@W1|x
f|Ballonfisch|@W1|x
f|Satinflossen-Kampffisch|@W2|b
f|Maßband-Schnecke|@W2|w
f|Geleeartiger Fisch|@W2|o
f|Drahtkleiderbügel|@W2|x
f|Gebirgsfelchen|@W3|w
f|Oktoberbarsch|@W3|o
f|Altes geflochtenes Seil|@W3|x
f|Sardelle|@K1|w
f|Mini-Kraken|@K1|o
f|Sand Dollars|@K1|||1
f|Torn Net|@K1|||1
f|Iglu-Krabbe|@K2|w
f|Meduse|@K2|o
f|Bucket of Sweets|@K2|||1
f|Gummiberry Juice|@K2|||1
f|Einhornfisch|@K3|w
f|Mango-Lippfisch|@K3|o
f|Mother of Pearl|@K3|||1
f|Pink Coral|@K3||||1`;
