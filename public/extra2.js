(()=>{
// texte (5 limbi) pentru extra2.js
const Z={
ro:{gbtn:`Tutorial: regulile jocului`,prac:`🎓 Joc de probă cu un bot`,gt:`Tutorial`,prev:`‹ Înapoi`,next:`Înainte ›`,close:`Închide`,pg:`Pagina`,rot:`Rotește ↻`,demo:`▶ Arată animația`,demoL:`Pierdere`,demoG:`Câștig`,
 log:`Jurnal`,last:`Ultima carte`,nolast:`Încă nu s-a jucat nicio carte.`,mus:`Muzică de fundal`,vol:`Volum`,off:`Fără muzică`,tr1:`Taizé (cor liniștit)`,tr2:`Ambient (eteric)`,tr3:`Harpă`,tr4:`Cutie muzicală`,tr5:`Orgă de biserică`,tr6:`Oriental liniștit`,miss:`Misiune`,rew:`Răsplată`,
 n:{K:`Împărăția`,O:`Oază`,D:`Deșert`,M:`Munte`},ex:`Exemplu`,ok:`se poate`,no:`nu se poate`},
en:{gbtn:`Tutorial: the rules of the game`,prac:`🎓 Practice game with a bot`,gt:`Tutorial`,prev:`‹ Back`,next:`Next ›`,close:`Close`,pg:`Page`,rot:`Rotate ↻`,demo:`▶ Show the animation`,demoL:`Loss`,demoG:`Gain`,
 log:`Log`,last:`Last card`,nolast:`No card has been played yet.`,mus:`Background music`,vol:`Volume`,off:`No music`,tr1:`Taizé (quiet choir)`,tr2:`Ambient (ethereal)`,tr3:`Harp`,tr4:`Music box`,tr5:`Church organ`,tr6:`Calm oriental`,miss:`Mission`,rew:`Reward`,
 n:{K:`The Kingdom`,O:`Oasis`,D:`Desert`,M:`Mountain`},ex:`Example`,ok:`allowed`,no:`not allowed`},
fr:{gbtn:`Tutoriel : les règles du jeu`,prac:`🎓 Partie d’essai avec un bot`,gt:`Tutoriel`,prev:`‹ Retour`,next:`Suivant ›`,close:`Fermer`,pg:`Page`,rot:`Tourner ↻`,demo:`▶ Voir l’animation`,demoL:`Perte`,demoG:`Gain`,
 log:`Journal`,last:`Dernière carte`,nolast:`Aucune carte n’a encore été jouée.`,mus:`Musique de fond`,vol:`Volume`,off:`Sans musique`,tr1:`Taizé (chœur paisible)`,tr2:`Ambient (éthéré)`,tr3:`Harpe`,tr4:`Boîte à musique`,tr5:`Orgue d’église`,tr6:`Oriental paisible`,miss:`Mission`,rew:`Récompense`,
 n:{K:`Le Royaume`,O:`Oasis`,D:`Désert`,M:`Montagne`},ex:`Exemple`,ok:`possible`,no:`impossible`},
it:{gbtn:`Tutorial: le regole del gioco`,prac:`🎓 Partita di prova con un bot`,gt:`Tutorial`,prev:`‹ Indietro`,next:`Avanti ›`,close:`Chiudi`,pg:`Pagina`,rot:`Ruota ↻`,demo:`▶ Mostra l’animazione`,demoL:`Perdita`,demoG:`Guadagno`,
 log:`Registro`,last:`Ultima carta`,nolast:`Nessuna carta è stata ancora giocata.`,mus:`Musica di sottofondo`,vol:`Volume`,off:`Senza musica`,tr1:`Taizé (coro quieto)`,tr2:`Ambient (etereo)`,tr3:`Arpa`,tr4:`Carillon`,tr5:`Organo da chiesa`,tr6:`Orientale tranquillo`,miss:`Missione`,rew:`Ricompensa`,
 n:{K:`Il Regno`,O:`Oasi`,D:`Deserto`,M:`Montagna`},ex:`Esempio`,ok:`si può`,no:`non si può`},
sw:{gbtn:`Mafunzo: kanuni za mchezo`,prac:`🎓 Mchezo wa mazoezi na roboti`,gt:`Mafunzo`,prev:`‹ Nyuma`,next:`Mbele ›`,close:`Funga`,pg:`Ukurasa`,rot:`Zungusha ↻`,demo:`▶ Onyesha uhuishaji`,demoL:`Hasara`,demoG:`Faida`,
 log:`Kumbukumbu`,last:`Kadi ya mwisho`,nolast:`Hakuna kadi iliyochezwa bado.`,mus:`Muziki wa nyuma`,vol:`Sauti`,off:`Bila muziki`,tr1:`Taizé (kwaya tulivu)`,tr2:`Ambient (laini)`,tr3:`Kinubi`,tr4:`Sanduku la muziki`,tr5:`Ogani ya kanisa`,tr6:`Wa mashariki tulivu`,miss:`Dhamira`,rew:`Zawadi`,
 n:{K:`Ufalme`,O:`Oasisi`,D:`Jangwa`,M:`Mlima`},ex:`Mfano`,ok:`inawezekana`,no:`haiwezekani`}
};
// pagini ghid: [titlu, html]
const G={
ro:[
[`Scopul jocului`,`<p>Ajungi pe placa <b>Împărăția</b> având cel puțin <b>5 din fiecare virtute</b>: <b>iubire</b> (inimă), <b>credință</b> (cruce) și <b>speranță</b> (ancoră).</p><p>Împărăția nu e pe hartă de la început: trebuie descoperită trăgând plăci. Primul care ajunge pe ea cu 5 + 5 + 5 câștigă.</p>`],
[`Tura ta: 4 puncte de acțiune`,`<p>În tura ta ai <b>4 puncte de acțiune (AP)</b>, pe care le cheltuiești în orice ordine:</p><ul><li>pui o placă nouă și mergi pe ea: <b>1 AP</b></li><li>te muți pe o placă existentă: <b>1 AP</b></li><li>tragi o carte: <b>2 AP</b></li><li>joci o carte: <b>2 AP</b></li><li>tragi o misiune: <b>4 AP</b></li></ul><p>Când ai terminat apeși <b>„Termină tura”</b>. La final poți ține maximum <b>7 cărți</b>; restul se aruncă. Cărțile instant sunt gratuite.</p>`],
[`Cum pui o placă`,`<ol><li>Apasă un <b>hexagon punctat</b> de lângă pionul tău.</li><li>Vezi placa trasă din pachet (la întâmplare).</li><li>Rotește-o până când drumul ei se leagă de placa de pe care vii.</li><li>Apasă <b>„Pune placa”</b>. Costă 1 AP, iar pionul trece automat pe ea.</li></ol><p>Poți pune plăci doar pe hexagoanele punctate (locuri libere, vecine cu o placă existentă).</p>`],
[`Cum rotești placa`,`<p>Apasă <b>„Rotește ↻”</b>: placa se întoarce cu o șesime de cerc. Jocul îți lasă doar pozițiile în care drumul se leagă de placa de unde vii. Încearcă aici:</p>`],
[`Toate plăcile de drum`,`<p>Sunt 27 de plăci de drum, cu între 2 și 6 ieșiri. Unele au <b>fundături</b>. Le vezi pe toate mai jos (poți să le rotești în joc):</p>`],
[`Plăci speciale`,`<ul><li><b>Deșert</b>: pierzi o virtute (doar când placa e pusă).</li><li><b>Oază</b>: primești o carte.</li><li><b>Munte</b>: primești o virtute.</li><li><b>Împărăția</b>: o poți pune doar cu cel puțin 7 virtuți în total; altfel se amestecă înapoi în pachet.</li></ul><p>Efectul se aplică o singură dată, celui care pune placa.</p>`],
[`Deplasarea`,`<p>Te muți pe o placă vecină cu <b>1 AP</b>, doar dacă drumurile se leagă: <b>ambele</b> plăci trebuie să aibă ieșire spre latura comună. Apasă placa vecină pe care vrei să mergi.</p><p>Butoanele <b>− / + / ⛶</b> de deasupra hărții o micșorează, o măresc sau o arată toată. Harta se derulează cu degetul sau mouse-ul.</p>`],
[`Cărțile: tragi și joci`,`<p>Cu <b>„Trage o carte”</b> (2 AP) iei o carte în mână. Apasă o carte din mână (jos): apare mare, cu butonul <b>„Joacă (2 puncte)”</b>.</p><p>Efectul se aplică singur; jocul te întreabă când trebuie să alegi (pe cine, ce virtute, ce carte). Cărțile pozitive îți dau virtuți, cele negative le iau altora.</p><p>Când cineva joacă o carte, ea apare mare pe ecranul tuturor, iar <b>ultima carte jucată rămâne mereu vizibilă</b> în dreapta; jurnalul din dreapta îi spune numele și efectul.</p>`],
[`Cărți instant și reacții`,`<p>Cărțile cu stea sunt <b>instant</b> și nu costă puncte. Unele se joacă oricând (Vindecare, Citirea sulului…). Altele sunt <b>reacții</b>: după ce un jucător joacă o carte apare un panou în care poți răspunde:</p><ul><li><b>Minune</b>: anulează cartea.</li><li><b>Înger păzitor</b>: te scutește de ea.</li><li><b>Rugăciune</b>: reduce prima pierdere cu 1.</li><li><b>Lepră</b>: contraatac, efectul negativ se aplică și celui care a jucat cartea.</li><li><b>Arhanghelul Mihail</b>: anulează o carte instant a altuia.</li></ul>`],
[`Virtuți câștigate și pierdute`,`<p>Când câștigi o virtute, o inimă, o cruce sau o ancoră strălucește deasupra mesei; când pierzi una, ea se crapă și cade. Vezi mai jos cum arată:</p><p>Pe panoul fiecărui jucător ai contorul de virtuți. Nu uita: la final de tură ai maximum 7 cărți în mână.</p>`],
[`Misiuni`,`<p>Cu <b>„Trage misiune”</b> (4 AP) iei o carte misiune din pachetul separat. Poți avea maximum <b>2 în lucru</b> și <b>5 în total</b>. Misiunile sunt publice, iar contorul se vede pe carte. Când o îndeplinești primești răsplata din partea de jos a cărții.</p>`],
[`Online, chat și succes!`,`<ul><li>💬 chat în timp real (dreapta jos)</li><li>🙂 emoji pentru toți jucătorii</li><li>📜 jurnal și ultima carte (dreapta)</li><li>🎵 muzică, 🔊 sunete, 🏆 statistici, 💾 salvarea partidei (gazda)</li><li>Gazda poate adăuga <b>boți</b> (1–4, ușor/mediu/expert)</li></ul><p>Succes pe drumul spre Împărăție!</p>`]],
en:[
[`The goal`,`<p>Reach the <b>Kingdom</b> tile with at least <b>5 of each virtue</b>: <b>love</b> (heart), <b>faith</b> (cross) and <b>hope</b> (anchor).</p><p>The Kingdom is not on the map at the start: you find it by drawing tiles. The first to stand on it with 5 + 5 + 5 wins.</p>`],
[`Your turn: 4 action points`,`<p>On your turn you have <b>4 action points (AP)</b> to spend in any order:</p><ul><li>place a new tile and walk onto it: <b>1 AP</b></li><li>move onto an existing tile: <b>1 AP</b></li><li>draw a card: <b>2 AP</b></li><li>play a card: <b>2 AP</b></li><li>draw a mission: <b>4 AP</b></li></ul><p>When done, press <b>“End turn”</b>. At the end you may keep at most <b>7 cards</b>; the rest are discarded. Instant cards are free.</p>`],
[`How to place a tile`,`<ol><li>Tap a <b>dotted hexagon</b> next to your pawn.</li><li>You see the tile drawn from the stack (random).</li><li>Rotate it until its road connects to the tile you come from.</li><li>Press <b>“Place tile”</b>. It costs 1 AP and your pawn moves onto it.</li></ol><p>Tiles can only go on dotted hexagons (free spots next to an existing tile).</p>`],
[`How to rotate a tile`,`<p>Press <b>“Rotate ↻”</b>: the tile turns by one sixth of a circle. The game only allows positions where the road connects to the tile you come from. Try it here:</p>`],
[`All road tiles`,`<p>There are 27 road tiles with 2 to 6 exits. Some have <b>dead ends</b>. Here they all are (you can rotate them in the game):</p>`],
[`Special tiles`,`<ul><li><b>Desert</b>: you lose a virtue (only when the tile is placed).</li><li><b>Oasis</b>: you get a card.</li><li><b>Mountain</b>: you get a virtue.</li><li><b>The Kingdom</b>: you can place it only with at least 7 virtues in total; otherwise it is shuffled back into the stack.</li></ul><p>The effect applies once, to the player who places the tile.</p>`],
[`Moving`,`<p>You move to a neighbouring tile for <b>1 AP</b>, only if the roads connect: <b>both</b> tiles must have an exit toward their shared side. Tap the neighbouring tile you want to go to.</p><p>The <b>− / + / ⛶</b> buttons above the map zoom out, zoom in or show the whole map. Scroll the map with your finger or mouse.</p>`],
[`Cards: draw and play`,`<p><b>“Draw a card”</b> (2 AP) puts a card in your hand. Tap a card in your hand (bottom): it appears large with the <b>“Play (2 points)”</b> button.</p><p>The effect applies by itself; the game asks when you must choose (whom, which virtue, which card). Positive cards give virtues, negative ones take them from others.</p><p>When someone plays a card it appears large on everyone’s screen, and the <b>last played card always stays visible</b> on the right; the log on the right gives its name and effect.</p>`],
[`Instant cards and reactions`,`<p>Cards with a star are <b>instant</b> and cost no points. Some can be played at any time (Healing, Reading of the scroll…). Others are <b>reactions</b>: after a player plays a card a panel appears where you can answer:</p><ul><li><b>Miracle</b>: cancels the card.</li><li><b>Guardian Angel</b>: shields you from it.</li><li><b>Prayer</b>: reduces the first loss by 1.</li><li><b>Leprosy</b>: counter-attack, the negative effect also hits the player who played the card.</li><li><b>Archangel Michael</b>: cancels another player’s instant card.</li></ul>`],
[`Virtues won and lost`,`<p>When you win a virtue, a heart, cross or anchor shines above the table; when you lose one, it cracks and falls. See what it looks like:</p><p>Each player’s panel shows the virtue counters. Remember: at the end of your turn you keep at most 7 cards.</p>`],
[`Missions`,`<p><b>“Draw a mission”</b> (4 AP) takes a mission card from the separate stack. You can have at most <b>2 in progress</b> and <b>5 in total</b>. Missions are public and the counter shows on the card. When you complete one you get the reward from the bottom of the card.</p>`],
[`Online, chat and good luck!`,`<ul><li>💬 real-time chat (bottom right)</li><li>🙂 emoji for all players</li><li>📜 log and last card (right)</li><li>🎵 music, 🔊 sounds, 🏆 statistics, 💾 save the game (host)</li><li>The host can add <b>bots</b> (1–4, easy/medium/expert)</li></ul><p>Good luck on the road to the Kingdom!</p>`]],
fr:[
[`Le but du jeu`,`<p>Atteignez la tuile <b>Royaume</b> avec au moins <b>5 de chaque vertu</b> : <b>amour</b> (cœur), <b>foi</b> (croix) et <b>espérance</b> (ancre).</p><p>Le Royaume n’est pas sur la carte au départ : on le découvre en piochant des tuiles. Le premier à s’y trouver avec 5 + 5 + 5 gagne.</p>`],
[`Votre tour : 4 points d’action`,`<p>À votre tour vous avez <b>4 points d’action (PA)</b> à dépenser dans l’ordre voulu :</p><ul><li>poser une nouvelle tuile et aller dessus : <b>1 PA</b></li><li>aller sur une tuile existante : <b>1 PA</b></li><li>piocher une carte : <b>2 PA</b></li><li>jouer une carte : <b>2 PA</b></li><li>piocher une mission : <b>4 PA</b></li></ul><p>Ensuite appuyez sur <b>« Finir le tour »</b>. En fin de tour vous gardez au plus <b>7 cartes</b> ; le reste est défaussé. Les cartes instantanées sont gratuites.</p>`],
[`Comment poser une tuile`,`<ol><li>Touchez un <b>hexagone en pointillés</b> à côté de votre pion.</li><li>Vous voyez la tuile piochée (au hasard).</li><li>Tournez-la jusqu’à ce que son chemin rejoigne la tuile d’où vous venez.</li><li>Appuyez sur <b>« Poser la tuile »</b>. Cela coûte 1 PA et votre pion s’y déplace.</li></ol><p>On ne pose que sur les hexagones en pointillés (places libres voisines d’une tuile).</p>`],
[`Comment tourner la tuile`,`<p>Appuyez sur <b>« Tourner ↻ »</b> : la tuile tourne d’un sixième de tour. Le jeu ne laisse que les positions où le chemin rejoint la tuile d’où vous venez. Essayez :</p>`],
[`Toutes les tuiles de chemin`,`<p>Il y a 27 tuiles de chemin, avec 2 à 6 sorties. Certaines ont des <b>impasses</b>. Les voici toutes (vous pouvez les tourner en jeu) :</p>`],
[`Tuiles spéciales`,`<ul><li><b>Désert</b> : vous perdez une vertu (seulement à la pose).</li><li><b>Oasis</b> : vous recevez une carte.</li><li><b>Montagne</b> : vous recevez une vertu.</li><li><b>Le Royaume</b> : on ne peut la poser qu’avec au moins 7 vertus au total ; sinon elle est remélangée dans la pioche.</li></ul><p>L’effet s’applique une seule fois, à celui qui pose la tuile.</p>`],
[`Se déplacer`,`<p>Vous allez sur une tuile voisine pour <b>1 PA</b>, seulement si les chemins se rejoignent : <b>les deux</b> tuiles doivent avoir une sortie vers le côté commun. Touchez la tuile voisine voulue.</p><p>Les boutons <b>− / + / ⛶</b> au-dessus de la carte la réduisent, l’agrandissent ou l’affichent en entier. Faites défiler la carte au doigt ou à la souris.</p>`],
[`Les cartes : piocher et jouer`,`<p><b>« Piocher une carte »</b> (2 PA) ajoute une carte à votre main. Touchez une carte de votre main (en bas) : elle apparaît en grand avec le bouton <b>« Jouer (2 points) »</b>.</p><p>L’effet s’applique seul ; le jeu vous demande quand il faut choisir (qui, quelle vertu, quelle carte). Les cartes positives donnent des vertus, les négatives en retirent aux autres.</p><p>Quand quelqu’un joue une carte, elle apparaît en grand chez tous, et la <b>dernière carte jouée reste toujours visible</b> à droite ; le journal à droite donne son nom et son effet.</p>`],
[`Cartes instantanées et réactions`,`<p>Les cartes à étoile sont <b>instantanées</b> et ne coûtent aucun point. Certaines se jouent à tout moment (Guérison, Lecture du rouleau…). D’autres sont des <b>réactions</b> : après qu’un joueur a joué une carte, un panneau permet de répondre :</p><ul><li><b>Miracle</b> : annule la carte.</li><li><b>Ange gardien</b> : vous en protège.</li><li><b>Prière</b> : réduit la première perte de 1.</li><li><b>Lèpre</b> : contre-attaque, l’effet négatif touche aussi celui qui a joué la carte.</li><li><b>Archange Michel</b> : annule la carte instantanée d’un autre.</li></ul>`],
[`Vertus gagnées et perdues`,`<p>Quand vous gagnez une vertu, un cœur, une croix ou une ancre brille au-dessus de la table ; quand vous en perdez une, elle se fissure et tombe. Voici à quoi cela ressemble :</p><p>Le panneau de chaque joueur affiche ses compteurs de vertus. N’oubliez pas : en fin de tour, 7 cartes au maximum.</p>`],
[`Missions`,`<p><b>« Piocher une mission »</b> (4 PA) prend une carte mission dans la pioche séparée. Vous pouvez en avoir au plus <b>2 en cours</b> et <b>5 en tout</b>. Les missions sont publiques et le compteur figure sur la carte. Une fois accomplie, vous recevez la récompense du bas de la carte.</p>`],
[`En ligne, chat et bonne chance !`,`<ul><li>💬 chat en temps réel (en bas à droite)</li><li>🙂 émojis pour tous</li><li>📜 journal et dernière carte (à droite)</li><li>🎵 musique, 🔊 sons, 🏆 statistiques, 💾 sauvegarde (hôte)</li><li>L’hôte peut ajouter des <b>bots</b> (1–4, facile/moyen/expert)</li></ul><p>Bonne route vers le Royaume !</p>`]],
it:[
[`Lo scopo`,`<p>Raggiungi la tessera <b>Regno</b> con almeno <b>5 di ogni virtù</b>: <b>amore</b> (cuore), <b>fede</b> (croce) e <b>speranza</b> (ancora).</p><p>Il Regno all’inizio non è sulla mappa: si scopre pescando tessere. Il primo a trovarsi lì con 5 + 5 + 5 vince.</p>`],
[`Il tuo turno: 4 punti azione`,`<p>Nel tuo turno hai <b>4 punti azione (PA)</b> da spendere in qualsiasi ordine:</p><ul><li>posare una nuova tessera e andarci sopra: <b>1 PA</b></li><li>spostarti su una tessera esistente: <b>1 PA</b></li><li>pescare una carta: <b>2 PA</b></li><li>giocare una carta: <b>2 PA</b></li><li>pescare una missione: <b>4 PA</b></li></ul><p>Alla fine premi <b>«Termina il turno»</b>. A fine turno puoi tenere al massimo <b>7 carte</b>; le altre si scartano. Le carte istantanee sono gratis.</p>`],
[`Come posare una tessera`,`<ol><li>Tocca un <b>esagono tratteggiato</b> accanto alla tua pedina.</li><li>Vedi la tessera pescata (a caso).</li><li>Ruotala finché la strada si collega alla tessera da cui vieni.</li><li>Premi <b>«Posa la tessera»</b>. Costa 1 PA e la pedina ci passa sopra.</li></ol><p>Si posa solo sugli esagoni tratteggiati (posti liberi accanto a una tessera).</p>`],
[`Come ruotare la tessera`,`<p>Premi <b>«Ruota ↻»</b>: la tessera gira di un sesto di giro. Il gioco ammette solo le posizioni in cui la strada si collega alla tessera da cui vieni. Prova qui:</p>`],
[`Tutte le tessere strada`,`<p>Ci sono 27 tessere strada con da 2 a 6 uscite. Alcune hanno <b>vicoli ciechi</b>. Eccole tutte (nel gioco puoi ruotarle):</p>`],
[`Tessere speciali`,`<ul><li><b>Deserto</b>: perdi una virtù (solo quando la tessera è posata).</li><li><b>Oasi</b>: ricevi una carta.</li><li><b>Montagna</b>: ricevi una virtù.</li><li><b>Il Regno</b>: si può posare solo con almeno 7 virtù in tutto; altrimenti torna nel mazzo.</li></ul><p>L’effetto vale una volta sola, per chi posa la tessera.</p>`],
[`Spostarsi`,`<p>Ti sposti su una tessera vicina con <b>1 PA</b>, solo se le strade si collegano: <b>entrambe</b> le tessere devono avere un’uscita verso il lato in comune. Tocca la tessera vicina dove vuoi andare.</p><p>I pulsanti <b>− / + / ⛶</b> sopra la mappa la riducono, la ingrandiscono o la mostrano tutta. Scorri la mappa con il dito o il mouse.</p>`],
[`Le carte: pescare e giocare`,`<p><b>«Pesca una carta»</b> (2 PA) mette una carta in mano. Tocca una carta della tua mano (in basso): appare grande con il pulsante <b>«Gioca (2 punti)»</b>.</p><p>L’effetto si applica da solo; il gioco ti chiede quando devi scegliere (chi, quale virtù, quale carta). Le carte positive danno virtù, quelle negative le tolgono agli altri.</p><p>Quando qualcuno gioca una carta, appare grande a tutti, e <b>l’ultima carta giocata resta sempre visibile</b> a destra; il registro a destra ne dice nome ed effetto.</p>`],
[`Carte istantanee e reazioni`,`<p>Le carte con la stella sono <b>istantanee</b> e non costano punti. Alcune si giocano in qualsiasi momento (Guarigione, Lettura del rotolo…). Altre sono <b>reazioni</b>: dopo che un giocatore gioca una carta appare un pannello per rispondere:</p><ul><li><b>Miracolo</b>: annulla la carta.</li><li><b>Angelo custode</b>: ti protegge.</li><li><b>Preghiera</b>: riduce la prima perdita di 1.</li><li><b>Lebbra</b>: contrattacco, l’effetto negativo colpisce anche chi ha giocato la carta.</li><li><b>Arcangelo Michele</b>: annulla la carta istantanea di un altro.</li></ul>`],
[`Virtù guadagnate e perse`,`<p>Quando guadagni una virtù, un cuore, una croce o un’ancora brilla sopra il tavolo; quando ne perdi una, si crepa e cade. Ecco come appare:</p><p>Il pannello di ogni giocatore mostra i contatori delle virtù. Ricorda: a fine turno al massimo 7 carte in mano.</p>`],
[`Missioni`,`<p><b>«Pesca missione»</b> (4 PA) prende una carta missione dal mazzo separato. Puoi averne al massimo <b>2 in corso</b> e <b>5 in totale</b>. Le missioni sono pubbliche e il contatore si vede sulla carta. Quando ne completi una ricevi la ricompensa in fondo alla carta.</p>`],
[`Online, chat e buona fortuna!`,`<ul><li>💬 chat in tempo reale (in basso a destra)</li><li>🙂 emoji per tutti</li><li>📜 registro e ultima carta (a destra)</li><li>🎵 musica, 🔊 suoni, 🏆 statistiche, 💾 salva la partita (host)</li><li>L’host può aggiungere dei <b>bot</b> (1–4, facile/medio/esperto)</li></ul><p>Buon cammino verso il Regno!</p>`]],
sw:[
[`Lengo la mchezo`,`<p>Fika kwenye kigae cha <b>Ufalme</b> ukiwa na angalau <b>5 za kila fadhila</b>: <b>upendo</b> (moyo), <b>imani</b> (msalaba) na <b>matumaini</b> (nanga).</p><p>Ufalme haupo kwenye ramani mwanzoni: unaugundua kwa kuchukua vigae. Anayefika kwanza akiwa na 5 + 5 + 5 anashinda.</p>`],
[`Zamu yako: alama 4 za kitendo`,`<p>Kwenye zamu yako una <b>alama 4 za kitendo (AP)</b> za kutumia kwa mpangilio wowote:</p><ul><li>kuweka kigae kipya na kukitembelea: <b>AP 1</b></li><li>kuhamia kigae kilichopo: <b>AP 1</b></li><li>kuchukua kadi: <b>AP 2</b></li><li>kucheza kadi: <b>AP 2</b></li><li>kuchukua dhamira: <b>AP 4</b></li></ul><p>Ukimaliza bonyeza <b>«Maliza zamu»</b>. Mwishoni unaweza kubaki na kadi <b>7</b> tu; zilizobaki hutupwa. Kadi za papo hapo ni bure.</p>`],
[`Jinsi ya kuweka kigae`,`<ol><li>Gusa <b>heksagoni yenye vitone</b> karibu na kibao chako.</li><li>Unaona kigae kilichochukuliwa (kwa bahati).</li><li>Kizungushe hadi barabara yake iungane na kigae unachotoka.</li><li>Bonyeza <b>«Weka kigae»</b>. Kinagharimu AP 1 na kibao chako huhamia juu yake.</li></ol><p>Vigae huwekwa tu kwenye heksagoni zenye vitone (nafasi tupu karibu na kigae kilichopo).</p>`],
[`Jinsi ya kuzungusha kigae`,`<p>Bonyeza <b>«Zungusha ↻»</b>: kigae kinageuka sehemu moja ya sita ya mzunguko. Mchezo unaruhusu tu nafasi ambazo barabara inaungana na kigae unachotoka. Jaribu hapa:</p>`],
[`Vigae vyote vya barabara`,`<p>Kuna vigae 27 vya barabara vyenye njia 2 hadi 6. Vingine vina <b>mwisho wa njia</b>. Hivi hapa vyote (unaweza kuvizungusha kwenye mchezo):</p>`],
[`Vigae maalum`,`<ul><li><b>Jangwa</b>: unapoteza fadhila moja (kigae kikiwekwa tu).</li><li><b>Oasisi</b>: unapata kadi.</li><li><b>Mlima</b>: unapata fadhila.</li><li><b>Ufalme</b>: unaweza kuuweka ukiwa na fadhila angalau 7 kwa jumla; la sivyo unarudishwa kwenye rundo.</li></ul><p>Athari hutumika mara moja, kwa anayeweka kigae.</p>`],
[`Kusogea`,`<p>Unahamia kigae jirani kwa <b>AP 1</b>, tu kama barabara zinaungana: vigae <b>vyote viwili</b> viwe na njia kuelekea upande wa pamoja. Gusa kigae jirani unachotaka.</p><p>Vitufe <b>− / + / ⛶</b> juu ya ramani hupunguza, huongeza au huonyesha ramani yote. Sogeza ramani kwa kidole au kipanya.</p>`],
[`Kadi: kuchukua na kucheza`,`<p><b>«Chukua kadi»</b> (AP 2) huweka kadi mkononi. Gusa kadi mkononi (chini): inaonekana kubwa na kitufe <b>«Cheza (alama 2)»</b>.</p><p>Athari hutumika yenyewe; mchezo unakuuliza unapohitaji kuchagua (nani, fadhila gani, kadi gani). Kadi nzuri hutoa fadhila, mbaya huzichukua kwa wengine.</p><p>Mtu akicheza kadi, inaonekana kubwa kwa wote, na <b>kadi ya mwisho iliyochezwa hubaki ikionekana</b> kulia; kumbukumbu ya kulia inaeleza jina na athari yake.</p>`],
[`Kadi za papo hapo na majibu`,`<p>Kadi zenye nyota ni za <b>papo hapo</b> na hazigharimu alama. Zingine huchezwa wakati wowote (Uponyaji, Kusoma gombo…). Zingine ni <b>majibu</b>: mchezaji akicheza kadi, paneli inaonekana ya kujibu:</p><ul><li><b>Muujiza</b>: hufuta kadi.</li><li><b>Malaika mlinzi</b>: hukulinda nayo.</li><li><b>Sala</b>: hupunguza hasara ya kwanza kwa 1.</li><li><b>Ukoma</b>: shambulio la kujibu, athari mbaya humpata pia aliyecheza kadi.</li><li><b>Malaika Mkuu Mikaeli</b>: hufuta kadi ya papo hapo ya mwingine.</li></ul>`],
[`Fadhila zinazopatikana na kupotea`,`<p>Ukipata fadhila, moyo, msalaba au nanga huangaza juu ya meza; ukipoteza, hupasuka na kuanguka. Tazama inavyoonekana:</p><p>Paneli ya kila mchezaji inaonyesha hesabu za fadhila. Kumbuka: mwisho wa zamu kadi 7 tu mkononi.</p>`],
[`Dhamira`,`<p><b>«Chukua dhamira»</b> (AP 4) huchukua kadi ya dhamira kutoka rundo tofauti. Unaweza kuwa na <b>2 zinazoendelea</b> na <b>5 kwa jumla</b>. Dhamira ni za wazi na kihesabu kinaonekana kwenye kadi. Ukikamilisha unapata zawadi ya chini ya kadi.</p>`],
[`Mtandaoni, gumzo na kila la heri!`,`<ul><li>💬 gumzo la papo hapo (chini kulia)</li><li>🙂 emoji kwa wachezaji wote</li><li>📜 kumbukumbu na kadi ya mwisho (kulia)</li><li>🎵 muziki, 🔊 sauti, 🏆 takwimu, 💾 hifadhi mchezo (mwenyeji)</li><li>Mwenyeji anaweza kuongeza <b>roboti</b> (1–4, rahisi/wastani/mtaalamu)</li></ul><p>Kila la heri kuelekea Ufalme!</p>`]]
};

// ===== extra2: tutorial real, muzică multiplă, animații virtuți, jurnal lateral, fără mutări de ecran =====
const LG=window.LANG||'ro';
const t=k=>(Z[LG]&&Z[LG][k])||Z.ro[k]||k;
const LS=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
const h=(tag,css,txt)=>{const e=document.createElement(tag);if(css)e.style.cssText=css;if(txt!=null)e.textContent=txt;return e};
window.XM=1;
// ---------- fără mod local ----------
try{if(S&&!NET.on){S=null;try{localStorage.removeItem(K)}catch(e){}}}catch(e){}
// ---------- stil ----------
const st=document.createElement('style');st.textContent=`
#xg{position:fixed;inset:0;z-index:200;background:#000c;display:flex;align-items:center;justify-content:center;padding:6px}
#xg .bx{background:#241709;border:2px solid #e8bf62;border-radius:14px;width:min(740px,100%);max-height:100%;display:flex;flex-direction:column;color:#f3e9cf;box-shadow:0 10px 40px #000}
#xg .hd{padding:10px 16px;font-size:20px;font-weight:bold;border-bottom:1px solid #e8bf6266;display:flex;justify-content:space-between;align-items:center;gap:8px}
#xg .bd{padding:10px 16px;overflow:auto;flex:1;font-size:16px;line-height:1.45}
#xg .bd p{margin:6px 0}#xg .bd ul,#xg .bd ol{margin:6px 0;padding-left:22px}
#xg .vis{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:center;margin:10px 0}
#xg .ft{padding:8px 16px;border-top:1px solid #e8bf6266;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap}
#xg .dots{display:flex;gap:5px;flex-wrap:wrap;justify-content:center}#xg .dots i{width:9px;height:9px;border-radius:50%;background:#e8bf6244;cursor:pointer}#xg .dots i.on{background:#e8bf62}
#xg img.tl{width:96px;height:auto}#xg img.ts{width:50px;height:auto}
#xg .cp{display:flex;flex-direction:column;align-items:center;font-size:12px;max-width:100px;text-align:center}
#xg .cp img{width:84px;border-radius:7px}
#xg .vi{width:58px;height:58px}#xg .vi svg{width:100%;height:100%}
#xg .ap{width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9a6,#c9922c);box-shadow:0 0 8px #e8bf62}
#xg .mc{border:2px solid #e8bf62;border-radius:10px;background:#3b2a17;padding:8px 12px;max-width:330px;font-size:14px}#xg .mc b{color:#ffe27a}
#xg .rt{transition:transform .5s}
#xg svg.dg{width:min(300px,90%);height:auto}
#map svg{transform:rotateX(56deg) scale(1.1);transform-origin:50% 55%}#map .mp{perspective:1300px}
@media (max-width:700px){body{padding-top:62px!important;padding-bottom:calc(var(--fanh,150px) + 40px)!important}}
#xside{position:fixed;top:0;right:0;bottom:0;width:min(300px,86vw);z-index:90;background:#1a1109f5;border-left:2px solid #e8bf62;display:flex;flex-direction:column;transform:translateX(102%);transition:transform .25s;color:#f3e9cf;box-shadow:-6px 0 20px #0009}
body.xlo #xside{transform:none}
#xside .t{display:flex;justify-content:space-between;align-items:center;padding:8px 10px;font-weight:bold;border-bottom:1px solid #e8bf6255}
#xside .lc{display:flex;gap:10px;align-items:center;padding:8px 10px;border-bottom:1px solid #e8bf6255;min-height:60px}
#xside .lc img{width:96px;border-radius:8px;cursor:zoom-in;box-shadow:0 2px 10px #000}
#xside .lc div{font-size:13px;line-height:1.3}
#xside .lb{flex:1;overflow:auto;padding:6px 10px 70px;font-size:13.5px}
#xside .lb p{margin:0 0 5px;padding-bottom:4px;border-bottom:1px dotted #e8bf6233;word-break:break-word}#xside .lb p.c{color:#ffe27a}
#xstab{position:fixed;top:96px;right:0;z-index:91;background:#3b2a17;color:#f3e9cf;border:1px solid #e8bf62;border-right:0;border-radius:10px 0 0 10px;padding:8px 8px;font-size:18px;cursor:pointer;box-shadow:-2px 2px 10px #0008}
body.xlo #xstab{right:min(300px,86vw)}
#xlast{position:fixed;top:146px;right:0;z-index:89;width:78px;background:#1a1109e8;border:1px solid #e8bf62;border-right:0;border-radius:10px 0 0 10px;padding:4px;text-align:center;font-size:11px;color:#f3e9cf;cursor:pointer;box-shadow:-2px 2px 10px #0008}
#xlast img{width:100%;border-radius:6px;display:block}#xlast span{display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
body.xlo #xlast{display:none}
@media (min-width:1100px){body.xlo{padding-right:310px!important}body.xlo #chb{right:316px!important}}
@media (max-width:700px),(max-height:500px){#xstab{top:60px;padding:6px 7px;font-size:16px}#xlast{top:104px;width:58px;font-size:10px}#xside .lc img{width:76px}}
#xbig{position:fixed;inset:0;z-index:210;background:#000d;display:flex;align-items:center;justify-content:center}#xbig img{max-width:92vw;max-height:92vh;border-radius:14px;box-shadow:0 0 40px #000}
#xpop2{position:fixed;top:50px;left:8px;z-index:100;background:#1d140bf5;border:1px solid #e8bf62;border-radius:12px;padding:10px;color:#f3e9cf;display:none;min-width:210px;box-shadow:0 6px 20px #000b}
#xpop2 button{display:block;width:100%;text-align:left;margin:3px 0}#xpop2 button.on{outline:2px solid #e8bf62;background:#5a3f1c}
#xpop2 input[type=range]{width:100%}
.xvw{position:fixed;z-index:150;pointer-events:none;display:flex;flex-direction:column;align-items:center;transform:translateX(-50%)}
.xvw.top{z-index:260}
.xvr{display:flex;gap:3px;position:relative}
.xvi{width:58px;height:58px;position:relative}
.xvi svg{width:100%;height:100%;filter:drop-shadow(0 0 8px #ffe27a)}
.xvb{font-weight:bold;font-size:28px;line-height:1;text-shadow:0 2px 6px #000,0 0 10px #000}
.xvn{font-size:12px;color:#fff;background:#0009;border-radius:8px;padding:1px 8px;margin-top:3px;border-bottom:2px solid #fff}
.xvw.g{animation:xvup 2.8s ease-out forwards}.xvw.g .xvb{color:#ffe27a}
.xvw.g .xvi svg{animation:xglow .9s ease-in-out 2}
.xvw.g .xvr:before{content:"";position:absolute;left:50%;top:50%;width:20px;height:20px;margin:-10px;border-radius:50%;background:radial-gradient(#fff9c4,#ffe27a00 70%);animation:xring 1.2s ease-out forwards}
@keyframes xvup{0%{transform:translate(-50%,50px) scale(.2);opacity:0}14%{transform:translate(-50%,0) scale(1.3);opacity:1}28%{transform:translate(-50%,-6px) scale(1)}78%{opacity:1}100%{transform:translate(-50%,-190px) scale(1);opacity:0}}
@keyframes xglow{50%{filter:drop-shadow(0 0 22px #fff3a0) brightness(1.4)}}
@keyframes xring{from{transform:scale(1);opacity:1}to{transform:scale(9);opacity:0}}
.xsp{position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;border-radius:50%;background:#ffe27a;box-shadow:0 0 8px #fff3a0;animation:xspk 1.3s ease-out forwards}
@keyframes xspk{from{transform:translate(0,0) scale(1.2);opacity:1}to{transform:translate(var(--dx),var(--dy)) scale(.1);opacity:0}}
.xvw.l{animation:xvdn 2.8s ease-in forwards}.xvw.l .xvb{color:#ff6a5a}
.xvw.l .xvi svg{animation:xshk .45s ease-in-out 3,xgrey 1.6s .2s forwards;filter:drop-shadow(0 0 8px #c0392b)}
.xvw.l .xvi:after{content:"";position:absolute;inset:0;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M23 3 17 15 25 20 15 38' stroke='%23200808' stroke-width='2.4' fill='none' stroke-linejoin='round'/%3E%3C/svg%3E") center/100% no-repeat;opacity:0;animation:xcr .3s .5s forwards}
@keyframes xvdn{0%{transform:translate(-50%,0) scale(.6);opacity:0}12%{transform:translate(-50%,0) scale(1.15);opacity:1}55%{transform:translate(-50%,0) rotate(0);opacity:1}100%{transform:translate(-50%,170px) rotate(14deg);opacity:0}}
@keyframes xshk{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-6px) rotate(-8deg)}75%{transform:translateX(6px) rotate(8deg)}}
@keyframes xgrey{from{filter:drop-shadow(0 0 8px #c0392b)}to{filter:grayscale(1) brightness(.55) drop-shadow(0 0 4px #000)}}
@keyframes xcr{to{opacity:1}}
`;document.head.appendChild(st);

// ---------- animație virtuți (imagini inimă/cruce/ancoră) ----------
let vcnt=0;
window.xVirt=function(j,d,i,top){
 if(typeof V==='undefined'||!V[j])return;const gain=d>0,n=Math.min(Math.abs(d),4);
 const w=h('div');w.className='xvw '+(gain?'g':'l')+(top?' top':'');
 w.style.left=top?(36+Math.random()*28)+'vw':(18+(vcnt++%5)*16+Math.random()*4)+'vw';w.style.top=(innerHeight*(.34+Math.random()*.1))+'px';
 const r=h('div');r.className='xvr';
 for(let k=0;k<n;k++){const e=h('div');e.className='xvi';e.innerHTML=V[j];e.style.animationDelay=(k*.12)+'s';r.appendChild(e)}
 if(gain)for(let k=0;k<10;k++){const s=h('i');s.className='xsp';const a=Math.PI*2*k/10+Math.random()*.4,dd=50+Math.random()*50;s.style.setProperty('--dx',Math.cos(a)*dd+'px');s.style.setProperty('--dy',Math.sin(a)*dd+'px');s.style.animationDelay=(Math.random()*.2)+'s';r.appendChild(s)}
 w.appendChild(r);w.appendChild(h('div',null,(gain?'+':'−')+Math.abs(d))).className='xvb';
 let nm='';try{nm=S&&S.p[i]?S.p[i].n:''}catch(e){}
 if(nm){const m=h('div',null,nm);m.className='xvn';try{m.style.borderBottomColor=COL[i]||'#fff'}catch(e){}w.appendChild(m)}
 document.body.appendChild(w);setTimeout(()=>w.remove(),3100)};

// ---------- muzică: mai multe melodii ----------
const M={ctx:null,gain:null,trk:+(LS('via_trk2')||1),vol:+(LS('via_vol')||.6),t:0,step:0,iv:null,unl:0,nse:null};
if(!(M.trk>=0&&M.trk<=10))M.trk=1;if(!(M.vol>=0&&M.vol<=1))M.vol=.6;
function mc(){if(!M.ctx){try{M.ctx=new(window.AudioContext||window.webkitAudioContext)();M.gain=M.ctx.createGain();M.gain.gain.value=M.vol;const cp=M.ctx.createDynamicsCompressor();M.gain.connect(cp);cp.connect(M.ctx.destination);
 M.out=M.ctx.createGain();const dry=M.ctx.createGain();dry.gain.value=.55;M.out.connect(dry);dry.connect(M.gain);
 const cv=M.ctx.createConvolver(),sr=M.ctx.sampleRate,len=sr*3.6|0,ib=M.ctx.createBuffer(2,len,sr);for(let ch=0;ch<2;ch++){const d=ib.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.6)}
 cv.buffer=ib;const wet=M.ctx.createGain();wet.gain.value=.8;M.out.connect(cv);cv.connect(wet);wet.connect(M.gain);
 const n=M.ctx.sampleRate,b=M.ctx.createBuffer(1,n,n),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;M.nse=b}catch(e){return null}}if(M.ctx.state=='suspended')M.ctx.resume();return M.ctx}
const mf=m=>440*Math.pow(2,(m-69)/12);
const mo=()=>M.out;
function thump(t0,v){const c=M.ctx,o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(120,t0);o.frequency.exponentialRampToValueAtTime(60,t0+.12);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.22);o.connect(g);g.connect(mo());o.start(t0);o.stop(t0+.25);}
function shk(t0,v,fc){const c=M.ctx,b=c.createBufferSource();b.buffer=M.nse;const f=c.createBiquadFilter();f.type='highpass';f.frequency.value=fc||6500;const g=c.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+.09);b.connect(f);f.connect(g);g.connect(mo());b.start(t0,Math.random()*.5);b.stop(t0+.12)}
function clap(t0,v){const c=M.ctx,b=c.createBufferSource();b.buffer=M.nse;const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1500;f.Q.value=.8;const g=c.createGain();g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.12);b.connect(f);f.connect(g);g.connect(mo());b.start(t0,Math.random()*.5);b.stop(t0+.15)}
function padv(m,t0,d,v){const c=M.ctx,g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;lp.Q.value=.2;
 g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+d*.3);g.gain.linearRampToValueAtTime(v*.8,t0+d*.7);g.gain.linearRampToValueAtTime(.0001,t0+d);
 [-8,0,8].forEach(dt=>{const o=c.createOscillator();o.type='sawtooth';o.frequency.value=mf(m);o.detune.value=dt;o.connect(lp);o.start(t0);o.stop(t0+d+.1)});lp.connect(g);g.connect(mo())}
function pluck(m,t0,d,v,ty){const c=M.ctx,g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(3200,t0);lp.frequency.exponentialRampToValueAtTime(500,t0+d);
 g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+d);
 [[1,1],[2,.25]].forEach(([k,a])=>{const o=c.createOscillator(),og=c.createGain();o.type=k==1?(ty||'triangle'):'sine';o.frequency.value=mf(m)*k;og.gain.value=a;o.connect(og);og.connect(lp);o.start(t0);o.stop(t0+d+.05)});lp.connect(g);g.connect(mo())}
function bell(m,t0,v,d){d=d||3;const c=M.ctx;[[1,1],[2.76,.35],[5.4,.12]].forEach(([k,a])=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=mf(m)*k;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v*a,t0+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+d/k**.4);o.connect(g);g.connect(mo());o.start(t0);o.stop(t0+d+.1)})}
function organ(m,t0,d,v){const c=M.ctx,g=c.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(v,t0+.5);g.gain.setValueAtTime(v,t0+d-.7);g.gain.linearRampToValueAtTime(.0001,t0+d);
 [[1,1],[2,.5],[3,.28],[4,.18],[6,.08]].forEach(([k,a])=>{const o=c.createOscillator(),og=c.createGain();o.type='sine';o.frequency.value=mf(m)*k;og.gain.value=a;o.connect(og);og.connect(g);o.start(t0);o.stop(t0+d+.1)});g.connect(mo())}
const MAJ=[0,4,7],MIN=[0,3,7],pick=a=>a[Math.random()*a.length|0];
const TRK={
 1:{bpm:54,root:52,prog:[[0,MIN],[-4,MAJ],[3,MAJ],[10,MAJ]],sc:[0,2,3,5,7,10]},
 2:{bpm:46,root:62,prog:[[0,MAJ],[-3,MIN],[5,MAJ],[7,MAJ]],sc:[0,2,4,7,9]},
 3:{bpm:76,root:60,prog:[[0,MAJ],[9,MIN],[5,MAJ],[7,MAJ]],sc:[0,2,4,5,7,9,11]},
 4:{bpm:84,root:67,prog:[[0,MAJ],[9,MIN],[5,MAJ],[7,MAJ]],sc:[0,2,4,7,9]},
 5:{bpm:48,root:55,prog:[[0,MAJ],[5,MAJ],[2,MIN],[7,MAJ]],sc:[0,2,4,7,9]},
 6:{bpm:66,root:62,prog:[[0,MAJ],[0,MAJ],[1,MAJ],[0,MAJ]],sc:[0,1,4,5,7,8,10]},
 7:{bpm:120,root:62,prog:[[0,MAJ],[10,MAJ],[5,MAJ],[0,MAJ]],sc:[0,2,4,5,7,9,10]},
 8:{bpm:112,root:60,prog:[[0,MAJ],[9,MIN],[2,MIN],[7,MAJ]],sc:[0,2,4,7,9]},
 9:{bpm:104,root:57,prog:[[0,MAJ],[5,MAJ],[0,MAJ],[7,MAJ]],sc:[0,2,4,7,9]},
 10:{bpm:104,root:62,prog:[[0,MAJ],[1,MAJ],[0,MAJ],[10,MAJ]],sc:[0,1,4,5,7,8,10]}};
let deg=3;
function walk(tr,lo,hi){deg+=pick([-1,-1,0,1,1,2]);const n=tr.sc.length*2;if(deg<0)deg=1;if(deg>n-1)deg=n-2;return tr.root+lo+tr.sc[deg%tr.sc.length]+12*Math.floor(deg/tr.sc.length)}
function stepPlay(n,s,t0){const tr=TRK[n],k=s%16,ch=tr.prog[(s>>4)%tr.prog.length],base=tr.root+ch[0],q=ch[1],sd=60/tr.bpm/4,bar=sd*16;
 if(n==1){
  if(k==0){padv(base-12,t0,bar*1.1,.07);padv(base,t0,bar*1.1,.05);padv(base+q[1],t0,bar*1.1,.045);padv(base+q[2],t0,bar*1.1,.045);padv(base+12+q[0],t0,bar*1.1,.03)}
  if((k==4||k==12)&&Math.random()<.75)pluck(base+12+q[Math.random()*3|0],t0,1.8,.09);
  if(k==8&&Math.random()<.6)padv(walk(tr,12),t0,bar*.5,.05)}
 else if(n==2){
  if(k==0){padv(base-12,t0,bar*1.15,.06);padv(base+q[1],t0,bar*1.15,.04);padv(base+q[2],t0,bar*1.15,.04);padv(base+12,t0,bar*1.15,.025)}
  if(k%4==0&&Math.random()<.4)bell(tr.root+24+tr.sc[Math.random()*tr.sc.length|0],t0+Math.random()*.3,.06,3.5)}
 else if(n==3){
  const P=[0,4,7,12,16,19,16,12];if(k==0){pluck(base-12,t0,2.2,.14);padv(base,t0,bar,.025)}
  if(k%2==0)pluck(base+P[(k/2|0)%8]+(((k/2|0)%8)>5?0:0),t0,1.6,.085)}
 else if(n==4){
  if(k==0||k==8)pluck(base-12,t0,1.4,.1);
  if(k%2==0&&Math.random()<.55)bell(walk(tr,12),t0,.075,2.4)}
 else if(n==5){
  if(k==0){organ(base-12,t0,bar*1.02,.09);organ(base,t0,bar*1.02,.06);organ(base+q[1],t0,bar*1.02,.05);organ(base+q[2],t0,bar*1.02,.05)}
  if(k==0&&(s>>4)%2==1&&Math.random()<.6)bell(tr.root+24+tr.sc[Math.random()*tr.sc.length|0],t0+sd*2,.05,3.5)}
 else if(n==6){
  if(k==0){padv(base-12,t0,bar*1.1,.07);padv(base-5,t0,bar*1.1,.04)}
  if([0,3,6,8,10,12,14].includes(k)&&Math.random()<.65)pluck(walk(tr,12),t0,1.1,.11)}
 else if(n==7){ // dans celtic vioi
  if(k==0){padv(base-12,t0,bar*1.05,.05);padv(base-5,t0,bar*1.05,.035)}
  if(k%2==0)pluck(base+[0,7,12,7,4,7,12,16][(k/2|0)%8]-12+12,t0,.9,.075);
  if(k%2==0&&Math.random()<.7)pluck(walk(tr,12),t0,.8,.11);
  if(k==0||k==6||k==8||k==12)thump(t0,k==0?.5:.3);if(k%2==0)shk(t0+sd*.5,.05)}
 else if(n==8){ // bossa vesel
  if(k==0||k==6||k==8)pluck(base-12,t0,.9,.16);
  if(k==3||k==6||k==10||k==13)q.forEach((x,i)=>pluck(base+x,t0+i*.012,.6,.06));
  if(k%2==0&&Math.random()<.6)bell(walk(tr,12),t0,.07,2);
  if(k%2==0)shk(t0,.045,7500);if(k==0||k==8)thump(t0,.25)}
 else if(n==9){ // gospel vioi
  if(k==0){organ(base-12,t0,bar*1.02,.07);organ(base,t0,bar*1.02,.05);organ(base+q[1],t0,bar*1.02,.045);organ(base+q[2],t0,bar*1.02,.045)}
  if(k==6||k==14)q.forEach(x=>organ(base+12+x,t0,sd*2,.03));
  if(k==4||k==12)clap(t0,.16);if(k%4==2)shk(t0,.05,5500);if(k==0||k==8||k==10)thump(t0,.35);
  if(k%2==0&&Math.random()<.6)bell(walk(tr,12),t0,.07,2)}
 else if(n==10){ // oriental vioi
  if(k==0){padv(base-12,t0,bar*1.05,.06);padv(base-5,t0,bar*1.05,.035)}
  if([0,2,3,4,6,8,10,11,12,14].includes(k)&&Math.random()<.8)pluck(walk(tr,12),t0,.8,.11);
  if(k==0||k==6||k==8)thump(t0,.4);if(k==4||k==10||k==12||k==14)shk(t0,.12,3000);if(k%2==1)shk(t0,.03)}}
function musLoop(){if(!M.ctx||!M.trk)return;const tr=TRK[M.trk],sd=60/tr.bpm/4,now=M.ctx.currentTime;if(M.t<now-.5)M.t=now+.1;
 while(M.t<now+.4){try{stepPlay(M.trk,M.step,M.t)}catch(e){}M.step++;M.t+=sd}}
function musSet(){if(!M.trk){if(M.iv){clearInterval(M.iv);M.iv=null}return}if(!M.unl)return;const c=mc();if(!c)return;M.gain.gain.cancelScheduledValues(c.currentTime);M.gain.gain.setValueAtTime(M.vol,c.currentTime);M.t=c.currentTime+.1;M.step=0;deg=3;if(!M.iv)M.iv=setInterval(musLoop,100)}
function setTrk(n){M.trk=n;LS('via_trk2',String(n));LS('via_mus',n?'1':'0');M.unl=1;if(n)musSet();else if(M.iv){clearInterval(M.iv);M.iv=null}paintMus()}
['pointerdown','keydown'].forEach(ev=>addEventListener(ev,()=>{if(!M.unl){M.unl=1;if(M.trk)musSet()}},{passive:true}));
const pop=h('div');pop.id='xpop2';document.body.appendChild(pop);
function paintMus(){pop.textContent='';pop.appendChild(h('b',null,'🎵 '+t('mus')));
 const gr=h('div','display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-top:6px');
 for(let n=1;n<=10;n++){const b=h('button','text-align:center;padding:6px 2px','M'+n);if(M.trk==n)b.className='on';b.onclick=()=>setTrk(n);gr.appendChild(b)}pop.appendChild(gr);
 {const b=h('button','margin-top:6px','🔇 '+t('off'));if(!M.trk)b.className='on';b.onclick=()=>setTrk(0);pop.appendChild(b)}
 pop.appendChild(h('div','margin-top:6px',t('vol')));const r=document.createElement('input');r.type='range';r.min=0;r.max=100;r.value=Math.round(M.vol*100);r.oninput=()=>{M.vol=r.value/100;LS('via_vol',String(M.vol));if(M.gain)M.gain.gain.value=M.vol};pop.appendChild(r);
 const c=h('button','margin-top:6px;text-align:center',t('close'));c.onclick=()=>{pop.style.display='none'};pop.appendChild(c);
 const bm=document.querySelector('#xbar button');if(bm)bm.classList.toggle('off',!M.trk)}
window.xMusMenu=()=>{if(pop.style.display=='block'){pop.style.display='none';return}paintMus();pop.style.display='block';if(!M.unl){M.unl=1}if(M.trk&&!M.iv)musSet()};
setTimeout(paintMus,0);

// ---------- ghid ----------
const XG={pg:0};
function hexSvg(){ // diagramă: pion + hexagoane punctate
 const R=34,c=[150,120],pts=(cx,cy)=>[0,1,2,3,4,5].map(k=>{const a=Math.PI/180*(60*k+30);return(cx+R*Math.cos(a)).toFixed(1)+','+(cy+R*Math.sin(a)).toFixed(1)}).join(' ');
 let s='<svg class="dg" viewBox="0 0 300 240"><style>@keyframes xp{50%{fill:#ffe27a55}}</style>';
 const nb=[];for(let k=0;k<6;k++){const a=Math.PI/180*(60*k);nb.push([c[0]+R*1.732*Math.cos(a),c[1]+R*1.732*Math.sin(a)])}
 nb.forEach((p,k)=>{const solid=k==3||k==4;s+=`<polygon points="${pts(p[0],p[1])}" fill="${solid?'#5a3f1c':'none'}" stroke="${solid?'#e8bf62':'#e8bf62aa'}" stroke-width="2" ${solid?'':'stroke-dasharray="5 4"'} ${k==0?'style="animation:xp 1.2s infinite"':''}/>`});
 s+=`<polygon points="${pts(c[0],c[1])}" fill="#7a5524" stroke="#ffe27a" stroke-width="2.5"/><circle cx="${c[0]}" cy="${c[1]}" r="11" fill="#d4141c" stroke="#fff" stroke-width="2"/>`;
 s+=`<text x="${nb[0][0]}" y="${nb[0][1]+5}" fill="#ffe27a" font-size="14" text-anchor="middle" font-weight="bold">1 AP</text></svg>`;return s}
function moveSvg(ok){const R=30,pts=(cx,cy)=>[0,1,2,3,4,5].map(k=>{const a=Math.PI/180*(60*k+30);return(cx+R*Math.cos(a)).toFixed(1)+','+(cy+R*Math.sin(a)).toFixed(1)}).join(' ');
 const ax=60,bx=60+R*1.732,y=50;let s='<svg viewBox="0 0 120 100" width="150">';
 s+=`<polygon points="${pts(ax,y)}" fill="#5a3f1c" stroke="#e8bf62" stroke-width="2"/><polygon points="${pts(bx+R*0.866*0,y)}" fill="none"/>`;
 const bx2=ax+R*1.732;s+=`<polygon points="${pts(bx2,y)}" fill="#5a3f1c" stroke="#e8bf62" stroke-width="2" transform="translate(0,0)"/>`;
 s+=`<line x1="${ax}" y1="${y}" x2="${(ax+bx2)/2}" y2="${y}" stroke="#ffe27a" stroke-width="5" stroke-linecap="round"/>`;
 s+=ok?`<line x1="${(ax+bx2)/2}" y1="${y}" x2="${bx2}" y2="${y}" stroke="#ffe27a" stroke-width="5" stroke-linecap="round"/><text x="60" y="95" fill="#7be07b" font-size="12" text-anchor="middle">✔</text>`:`<line x1="${bx2}" y1="${y}" x2="${bx2+R*.5}" y2="${y-R*.7}" stroke="#ffe27a" stroke-width="5" stroke-linecap="round"/><text x="60" y="95" fill="#ff6a5a" font-size="12" text-anchor="middle">✖</text>`;
 return s+'</svg>'}
function kindCards(kinds){const o=[],seen={};try{for(let c=0;c<C.length;c++){if(!C[c]||!C[c][0])continue;const k=kindOf(c);if(k&&kinds.includes(k)&&!seen[k]){seen[k]=1;o.push(c)}}}catch(e){}return o}
function cardEl(c){const d=h('div');d.className='cp';const im=document.createElement('img');im.src=C[c][0];d.appendChild(im);return d}
const VIS=[
 ()=>{const d=h('div');d.className='vis';for(let j=0;j<3;j++){const w=h('div','display:flex;align-items:center;gap:4px;font-size:24px;font-weight:bold');const i=h('div');i.className='vi';i.innerHTML=V[j];w.append(i,h('span',null,'≥5'));d.appendChild(w)}d.appendChild(h('span','font-size:26px','→'));if(T&&T.K){const im=document.createElement('img');im.className='tl';im.src=T.K;im.style.clipPath='polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)';d.appendChild(im)}return d},
 ()=>{const d=h('div');d.className='vis';for(let k=0;k<4;k++){const a=h('div');a.className='ap';d.appendChild(a)}return d},
 ()=>{const d=h('div');d.className='vis';d.innerHTML=hexSvg();return d},
 ()=>{const d=h('div');d.className='vis';let id=0;try{id=RE.findIndex(e=>e.length==3);if(id<0)id=0}catch(e){}const im=document.createElement('img');im.className='tl rt';im.style.width='150px';im.src=RT[id];let a=0;const b=h('button',null,t('rot'));b.onclick=()=>{a+=60;im.style.transform='rotate('+a+'deg)'};d.append(im,b);return d},
 ()=>{const d=h('div');d.className='vis';RT.forEach(s=>{const im=document.createElement('img');im.className='ts';im.src=s;d.appendChild(im)});return d},
 ()=>{const d=h('div');d.className='vis';['D','O','M','K'].forEach(k=>{if(!T[k])return;const w=h('div');w.className='cp';const im=document.createElement('img');im.src=T[k];im.style.cssText='width:84px;border-radius:0;clip-path:polygon(25% 0,75% 0,100% 50%,75% 100%,25% 100%,0 50%)';w.append(im,h('b',null,t('n')[k]));d.appendChild(w)});return d},
 ()=>{const d=h('div');d.className='vis';[[true,'ok'],[false,'no']].forEach(([ok,k])=>{const w=h('div');w.className='cp';w.style.maxWidth='170px';w.innerHTML=moveSvg(ok);w.appendChild(h('b',null,t(k)));d.appendChild(w)});return d},
 ()=>{const d=h('div');d.className='vis';const seen={};let n=0;try{for(let c=0;c<C.length&&n<4;c++){if(!C[c]||!C[c][0]||kindOf(c))continue;const e=F[c]||'';if(seen[e])continue;seen[e]=1;d.appendChild(cardEl(c));n++}}catch(e){}return d},
 ()=>{const d=h('div');d.className='vis';kindCards(['min','ing','rug','lep','mih','fec']).forEach(c=>d.appendChild(cardEl(c)));return d},
 ()=>{const d=h('div');d.className='vis';[[0,1],[1,-1],[2,2]].forEach(([j,n])=>{const w=h('div');w.className='cp';const i=h('div');i.className='vi';i.innerHTML=V[j];w.appendChild(i);d.appendChild(w)});const g=h('button',null,t('demo'));g.onclick=()=>{xVirt(0,2,0,1);setTimeout(()=>xVirt(2,1,0,1),350);setTimeout(()=>xVirt(1,-1,0,1),900)};d.appendChild(g);return d},
 ()=>{const d=h('div');d.className='vis';let a='',b='';try{const m=MS[2]||MS[1];a=m[0];b=m[1]}catch(e){}if(a){const c=h('div');c.className='mc';c.innerHTML='<div><b>'+t('miss')+':</b> '+a.replace(/</g,'&lt;')+'</div><div style="margin-top:6px"><b>'+t('rew')+':</b> '+b.replace(/</g,'&lt;')+'</div>';d.appendChild(c)}return d},
 ()=>{const d=h('div');d.className='vis';const b=h('button',null,t('prac'));b.onclick=()=>{closeGuide();if(typeof xTut=='function')xTut()};d.appendChild(b);return d}];
function closeGuide(){const g=document.getElementById('xg');if(g)g.remove();document.body.style.overflow=''}
window.xGuide=function(){closeGuide();const P=G[LG]||G.ro;const g=h('div');g.id='xg';const bx=h('div');bx.className='bx';const hd=h('div');hd.className='hd';const ti=h('span');const x=h('button',null,'✕');x.onclick=closeGuide;hd.append(ti,x);
 const bd=h('div');bd.className='bd';const ft=h('div');ft.className='ft';const pv=h('button',null,t('prev')),nx=h('button',null,t('next')),dots=h('div');dots.className='dots';ft.append(pv,dots,nx);bx.append(hd,bd,ft);g.appendChild(bx);
 function show(i){XG.pg=Math.max(0,Math.min(P.length-1,i));ti.textContent='🎓 '+(XG.pg+1)+'/'+P.length+' · '+P[XG.pg][0];bd.innerHTML=P[XG.pg][1];let v=null;try{v=VIS[XG.pg]()}catch(e){console.error(e)}if(v){if(XG.pg==3||XG.pg==2||XG.pg==0||XG.pg==1)bd.appendChild(v);else bd.appendChild(v)}bd.scrollTop=0;pv.disabled=XG.pg==0;nx.disabled=XG.pg==P.length-1;dots.textContent='';P.forEach((_,k)=>{const d=h('i');if(k==XG.pg)d.className='on';d.onclick=()=>show(k);dots.appendChild(d)})}
 pv.onclick=()=>show(XG.pg-1);nx.onclick=()=>show(XG.pg+1);g.onclick=e=>{if(e.target==g)closeGuide()};document.body.appendChild(g);show(0)};
{const bar=document.getElementById('xbar');if(bar){const b=h('button',null,'📖');b.title=t('gt');b.type='button';b.onclick=()=>xGuide();bar.insertBefore(b,bar.firstChild.nextSibling||null);}}
// buton pe ecranul de start
const _sv=startView;
startView=function(){let s=_sv();
 if(!NET.on&&!NET.busy&&!NET.code){const re=/<p style="margin-top:14px"><button onclick="xTut\(\)">[^<]*<\/button><\/p>/;const nb='<p style="margin-top:14px"><button onclick="xGuide()">📖 '+t('gbtn')+'</button> <button onclick="xTut()">'+t('prac')+'</button></p>';s=re.test(s)?s.replace(re,nb):s+nb}
 return s};

// ---------- jurnal lateral + ultima carte ----------
const side=h('div');side.id='xside';const tab=h('button',null,'📜');tab.id='xstab';tab.type='button';tab.title=t('log');
const last=h('div');last.id='xlast';
document.body.append(side,tab,last);
function setOpen(o,save){document.body.classList.toggle('xlo',!!o);if(save)LS('via_logo',o?'1':'0')}
{const v=LS('via_logo');setOpen(v==null?innerWidth>=1100:v=='1')}
tab.onclick=()=>setOpen(!document.body.classList.contains('xlo'),1);
last.onclick=()=>setOpen(true,1);
function big(src){const b=h('div');b.id='xbig';const im=document.createElement('img');im.src=src;b.appendChild(im);b.onclick=()=>b.remove();document.body.appendChild(b)}
let lkey='';
function paintSide(){const on=!!(S&&S.p&&S.b&&(NET.on||NET.started));tab.style.display=on?'':'none';
 if(!on){side.style.display='none';last.style.display='none';document.body.classList.remove('xlo');lkey='';return}side.style.display='';
 const lg=(S.lg||[]).slice(-40),L=S.last,ok=L&&S.p[L.i]&&C[L.c]&&C[L.c][0];
 const key=lg.length+'|'+(lg[lg.length-1]||'')+'|'+(L?L.i+'-'+L.c+'-'+(L.k||0):'');
 last.style.display=ok?'':'none';
 if(key==lkey)return;lkey=key;
 let cap='';for(let k=lg.length-1;k>=0;k--){if(/^(🃏|↩)/.test(lg[k])){cap=lg[k];break}}
 if(ok){last.textContent='';const im=document.createElement('img');im.src=C[L.c][0];last.append(im,h('span',null,(L.r?'↩ ':'')+S.p[L.i].n))}
 side.textContent='';
 const tt=h('div');tt.className='t';const x=h('button',null,'✕');x.onclick=()=>setOpen(false,1);tt.append(h('span',null,'📜 '+t('log')),x);side.appendChild(tt);
 const lc=h('div');lc.className='lc';
 if(ok){const im=document.createElement('img');im.src=C[L.c][0];im.onclick=()=>big(C[L.c][0]);const tx=h('div');tx.append(h('b',null,t('last')),document.createElement('br'));tx.appendChild(h('span','opacity:.9',cap?cap:((L.r?'↩ ':'🃏 ')+S.p[L.i].n)));lc.append(im,tx)}else lc.appendChild(h('div','opacity:.7',t('nolast')));
 side.appendChild(lc);
 const lb=h('div');lb.className='lb';lg.forEach(m=>{const p=h('p',null,m);if(/^(🃏|↩)/.test(m))p.className='c';lb.appendChild(p)});side.appendChild(lb);lb.scrollTop=lb.scrollHeight}

// ---------- fără mutări de ecran / selecție ----------
const X2={hand:null,t:null};
function keepStable(){if(!S||!S.p||!NET.on)return;
 const me=NET.me;
 if(me>=0&&S.p[me]){const n=S.p[me].h.length;
  if(UI.sel!=null&&(UI.sel>=n||(X2.hand!=null&&n<X2.hand)||(X2.t!=null&&S.t!=X2.t)))UI.sel=null;
  X2.hand=n}
 X2.t=S.t;
 if(UI.tn!=null&&me!=S.t&&(S.cen||S.tn!=UI.tn)){S.cen=0;UI.tn=S.tn}}
const _draw=draw;
draw=function(){const sy=window.scrollY,sx=window.scrollX;try{keepStable()}catch(e){console.error(e)}
 _draw();
 try{paintSide()}catch(e){console.error(e)}
 if(!UI.help&&Math.abs(window.scrollY-sy)>2&&(!NET.on||NET.me!=S.t||!S))window.scrollTo(sx,sy)};
draw();
})();
