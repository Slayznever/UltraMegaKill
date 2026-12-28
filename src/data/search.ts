import { bosses } from './bosses';
import { characters } from './characters';
import { dossiers } from './dossiers';
import { glossary } from './glossary';
import { arsenalFamilies } from './gameArsenal';
import { gameBossDetails } from './gameBosses';
import { gameLevels, gameLevelStats } from './gameLevels';
import { SANCTUARY_UPGRADES, SHARD_MODES } from './gameSanctuary';
import { STYLE_ACTIONS, STYLE_TIERS } from './gameStyle';
import {
  CHRONO_CATEGORIES,
  CHRONO_DEMO,
  CHRONO_KEY,
  CHRONO_LABELS,
  MIRROR_ACTIONS,
  MIRROR_CATEGORIES,
  MIRROR_DEMO_DOORS,
  MIRROR_DOOR_TYPES,
  MIRROR_DUEL,
  MIRROR_RECORD_FIELDS,
  MIRROR_STATE_COLORS,
  MIRROR_STATE_LABELS,
  MIRROR_STATES,
  MIRROR_STORAGE,
  mirrorDoorText,
  mirrorDuelOptionLabel,
  mirrorHudText,
} from './gameMirror';
import { HUNT_GROUPS, huntObjectives, huntTitles } from './hunt';
import { ENEMY_ROSTER, ENEMY_ROSTER_STATS, NEW_ENEMY_TYPES, ROSTER_CHAPTER_NAMES, V118_ENEMY_TYPES, V121_ENEMY_TYPES, V122_ENEMY_TYPES, V124_ENEMY_TYPES, V126_ENEMY_TYPES, V127_ENEMY_TYPES, V131_ENEMY_TYPES, V132_ENEMY_TYPES, rosterChapters } from './gameRoster';
import { ROOM_BOSSES, roomBossLevelCode } from './gameRoomBosses';
import { COOP_CODE, COOP_KEY, COOP_LIMITS, COOP_MODES, COOP_RULES, COOP_STATS, COOP_STATUS_LABELS, COOP_TESTS, COOP_TESTS_NOTE, COOP_TRANSPORT } from './gameCoop';
import { HAZARD_NOTE, HAZARD_ROWS, HAZARD_TIMING, RENDER_PERF, RENDER_PERF_V124, RENDER_PERF_V125, RENDER_PERF_V126 } from './gameHazards';
import { BOSS_ATTACK_TYPE_STATS, BOSS_ATTACK_TYPES_NOTE } from './gameBossArchetypes';
import { SENTINEL_NOTE, SENTINEL_STATS, SENTINEL_VARIANTS } from './gameSentinels';
import { BOSS_ARCHETYPE_GROUPS, BOSS_ARCHETYPE_STATS } from './gameBossArchetypes';
import {
  QUALITY_DETECT_RULES,
  QUALITY_SETTING_LABEL,
  QUALITY_STORAGE_KEY,
  GAME_LAYOUTS,
  RENDER_CHAPTERS,
  RENDER_MOOD_ROWS,
  RENDER_PIPELINE,
  RENDER_QUALITIES,
} from './gameRender';

/** Rendu, qualité graphique et ambiances (v1.16) : qualités, post-traitement, étalonnage et chapitres. */
const renderExtra = [
  ...RENDER_QUALITIES.map(
    (q) =>
      `${q.label} qualite qualite ${q.id} rendu interne ${q.scale} pixel ratio ${q.ratioCap} bloom ${q.bloom ? `${q.bloomPasses} passe h+v` : 'desactive'} msaa ${q.msaa} fxaa ${q.fxaa ? 'oui' : 'non'} ombres portees ${q.effects.shadows ? 'oui' : 'non'} soleil ${q.effects.sunMul} reflets pbr ${q.effects.sceneEnv} ${q.effects.levelEnv} particules ${q.effects.particles} lumieres dynamiques ${q.effects.dynamicLights ? 'oui' : 'coupees'} decors lourds ${q.effects.heavyDeco ? 'oui' : 'alleges'}`,
  ),
  ...RENDER_MOOD_ROWS.map((row) => `${row.label} etalonnage postmood ${row.role} defaut ${row.def}`),
  ...RENDER_CHAPTERS.map(
    (ch) =>
      `${ch.title} ambiance chapitre ${ch.chapterName} ${ch.codes} brouillard ${ch.fogDensity} etoiles ${ch.domeStars} exposition ${ch.exposure} bloom ${ch.bloom} seuil ${ch.bloomThreshold} contraste ${ch.contrast} saturation ${ch.saturation} vignette ${ch.vignette} grain ${ch.grain} scanlines ${ch.scan} aberration ${ch.aberration} dome celeste pmrem`,
  ),
  ...RENDER_PIPELINE.map((step) => `${step.title} ${step.text}`),
  'trame v1.35 performance salle 6-06 haute budget 13 ms barres lumineuses fusionnees par niveau teinte opacite un appel par famille carte d ombre cuite une fois recuite tous les 4,5 m 4-03 5-06 6-06 7-05 328 277 appels 84 232 76 468 triangles 49 29 programmes post-traitement 0,2 ms bloom 0,1 ms composition fxaa passe de scene decor inchange',
  'v1.37 marche visuelle cartes de normales relief joints rivets chanfreins usure salissures panneaux normalmap sobel decor contre-jour colore par chapitre rim lumieres ambiante hemisphereique contraste cinematographique brume au sol nappes basses bord de champ flou radial virage couleur ombres froides hautes lumieres chaudes post-traitement hud panneaux degrades segments de vie capture v137 pantheon abime combat 9,2 ms 12 ms 6-06',
  'v1.56 performance seule trame 6-06 haute appariee 15,1 19,5 12,3 20,4 ms budget 13 ms mediane sans marge nette p95 gel matrices statiques updateMatrixWorld 5,1 1,2 ms ennemis allocation tampons particules blood sparks steam index par niveau halos vapeur captures v156-a v156-b 1.56.0 lecture v1.56',
  'v1.55 especes deux nouvelles especes 68 70 le pese-or peseor balance la soupape soupape buse chapitre 5 le pantheon aurore d ivoire chapitre 6 la machine-monde coeur de cuivre 5-03 le choeur de marbre 5-04 la nef blanche 5-06 la couronne 5-08 les marches d or 6-02 les grands rouages 6-04 le convoyeur celeste 6-05 l horloge mere 6-08 la dynamo terrasses de marbre 26e disposition 8 blocs trois degres 0,3 0,6 0,9 m balustrade 2,8 m escalier central pese 0,9 s deux cercles jaune-vert 0xf4ff4a 1,4 2,0 m 4,4 5,6 m 5,6 m derriere 11,2 m rester reculer 12 degats non parables 38 pv 3,1 m/s soupape 0,9 s cercles magenta 0xff3ad0 2,2 3,2 m 0,7 1,0 m saut dash bloc 0,6 m 12 degats non parables 44 pv 3,4 m/s liseré sombre 0x10140a opacite 1 pool paliers 2 a 5 premier niveau 5-04 6-04 stage 1 survie vague 16 champ tg 6e champ aucune session deux vraies machines trame 6-06 haute 14,7 ms 27,5 ms 247 appels 106 744 triangles 53 programmes 12 vivants non appariee captures v155-a v155-b 70 especes 85 boss 15 gardiens 26 dispositions 10 ambiances 57 cranes 70 niveaux 1.55.0',
  'v1.54 especes deux nouvelles especes 66 68 le miroir miroir la loupe loupe chapitre 2 le coffre chapitre 3 la fournaise 2-03 coffre-fort 02 2-04 le grand livre 2-05 archives froides 2-08 la chambre forte 3-02 les braises 3-04 soufflet 03 3-05 la coulee 3-08 scories heure bleue coeur de braise glace 1,3 s tirs legers de face orbe doree 0xffe9a0 parable 7 degats 18 m/s une par 0,2 s cercles dores 0xffd870 0,9 s 2,5 5,0 7,5 m 34 pv 3,2 m/s explosion railcannon corps a corps environnement renvoi arc fouet whiplash dos foyer 2,4 m cercle orange 0xff9a40 0,9 s 12 degats non parables distance horizontale saut reouverture 0,5 s 40 pv 3,0 m/s pool paliers 2 a 5 premier niveau 2-04 3-04 stage 1 survie vague 12 champ tg champ pr hote affichage seul aucune session deux vraies machines trame 6-06 haute 11,6 ms 17,0 ms 244 appels 105 688 triangles 53 programmes 12 vivants scene non appariee captures v154-a v154-b 68 especes 85 boss 15 gardiens 25 dispositions 10 ambiances 57 cranes 70 niveaux 1.54.0 lecture v1.54',
  'v1.53 especes deux nouvelles especes 64 66 le balayeur balayeur la cloison cloison chapitre 6 la machine-monde chapitre 7 la porte de cuivre 6-02 les grands rouages 6-04 le convoyeur celeste 6-05 l horloge mere 6-08 la dynamo 7-02 les passages 7-04 le pont de lames 7-07 le labyrinthe d etain 7-08 la forge des portes rideau de courant 28 m 0,9 s six cercles turquoise 0x7af0e0 9,5 m/s 3,2 s 12 degats non parable dash 36 pv 2,6 m/s cloison de cuivre 2,6 m 1,9 m 0,3 m 0,9 s cercle cuivre 0xffb050 2,6 m 6 s ligne de vue raycast cansee 38 pv 2,8 m/s aucun degat pool paliers 2 a 5 premier niveau 6-04 7-04 stage 1 survie vague 14 vague 16 champ cl tg hote invite affichage seul aucune session deux vraies machines trame 6-06 haute 10,7 ms 15,3 ms 244 appels 105 688 triangles 53 programmes 12 vivants captures v153-a v153-b coeur de cuivre seuil de cuivre 66 especes 85 boss 15 gardiens 25 dispositions 10 ambiances 57 cranes 70 niveaux 1.53.0 lecture v1.53',
  'v1.52 sonneur le sonneur quinzieme gardien de salle 4-04 4-04 les cloches l abime neant violet 320 pv type zone volee de cloche 0,9 s 5 orbes parables 8 degats 16 m/s glas 1,1 s 4 cloches de laiton 3,4 m 14 degats recul 10 recuperation 1,5 s 1,5 anneau dore recharge 1,5 2,1 s ce qui le differe des 14 autres gardiens 15e gardien cloches de basalte 24 25 4-07 le silence 85 boss 15 gardiens musee 15/15 25 dispositions trame 6-06 haute 12,5 ms 17,1 ms 231 appels 98 978 triangles 53 programmes captures v152-sonneur v152-sonneur-recover 1.52.0 lecture v1.52',
  'v1.51 especes quatre nouvelles especes repeteur le repeteur perforateur le perforateur accumulateur l accumulateur graveur le graveur chapitres 4 a 7 60 64 especes 4-02 les fosses 4-04 les cloches 4-07 le silence 4-09 la derniere porte 5-02 les colonnes 5-04 la nef blanche 5-06 la couronne 5-08 les marches d or 6-02 les grands rouages 6-04 le convoyeur celeste 6-05 l horloge mere 6-08 la dynamo 7-04 le pont de lames 7-05 la salle des serrures 7-07 le labyrinthe d etain 7-09 le grand passage cercle violet passe 1,2 s orbe en cloche 12 degats orbe non parable 10 degats 12 m/s 22 m traverse murs couverts salve 1 2 3 4 5 orbes parables 6 degats 17 m/s croix de cuivre 9 m 1,8 m 12 degats neuf cercles 0,9 s survie vague 12 vague 14 vague 16 pool paliers 2 a 5 stage 1 a 4 des le 4e niveau 4-04 5-04 6-04 7-04 troisieme emplacement impose 6-06 sans espece v1.51 guetteur bourron trame 6-06 haute 12,7 ms 16,6 ms 230 appels 98 382 triangles 53 programmes mediane sous budget 13 ms p95 au-dessus capture v151-fosses 4-02 les fosses neant violet 84 boss 14 gardiens 24 dispositions 10 ambiances musee 14/14 70 niveaux 7 chapitres 57 cranes 1.51.0 lecture v1.51',
  'v1.50 salles trois dispositions neuves jube des orants 5-07 le trone vide pantheon deux galeries surelevees 0,9 m tribune du fond quatre balustrades de marbre 1,35 m tremie des rouages 6-02 les grands rouages machine-monde tranchee 0,95 m 3,4 m deux passerelles etroites 1,9 m deux piliers de rouages 1,6 m pont de cuivre 7-09 le grand passage porte de cuivre tranchee 0,9 m passerelle 2,6 m piliers de cuivre 1,6 m dixieme ambiance reflux de cuivre index 9 chapitre 7 brume 0x0e2622 densite 0,017 horizon de patine 0x3a9a86 contre-jour 0xffa050 7-03 7-10 24 dispositions 10 ambiances 7-02 7-09 seuil de cuivre room_layout_names chapter_ambience aucun chiffre d equilibrage touche aucun nouveau shader normales de relief contre-jour brume ombres eclairage lecture v1.50 ce que la salle impose comment on y survit ou on la rencontre galeries surelevees 0,9 m tribune 2,2 m balustrades 1,35 m allee 2,8 m passerelles 1,9 m passerelle 2,6 m sigma.css trame 6-06 haute 10,3 ms 12,6 ms 245 appels 100 314 triangles 53 programmes budget 13 ms respecte 9,0 15,1 244 100 206 71 6-06 inchangee captures v150-jube v150-pont 70 niveaux 7 chapitres 84 boss 14 gardiens musee 14/14 60 especes 57 cranes 1.50.0',
  'v1.49 le fondeur quatorzieme gardien de salle 3-06 le creuset la fournaise 320 pv type zone deux attaques jet de fonte 0,9 s 9 m 2,6 m 13 degats recul 12 deux jets bain de fonte 1,2 s 2,0 s 9 degats 0,6 s trois plaques froides 1,8 m recuperation 1,6 s degats x1,5 anneau dore recompense soin +40 pv code coop 14 lecture v1.49 ce qu il fait comment le contre ou on le rencontre 13 a 14 gardiens room_bosses musee 14/14 84 boss 70 14 60 especes 57 cranes 70 niveaux 21 dispositions 9 ambiances trame 6-06 haute 9,0 ms 15,1 ms 244 appels 100 206 triangles 71 programmes budget 13 ms respecte 8,3 12,6 19,9 24,7 update 2,0 ms ecart v1.48 venait de la mesure',
  'v1.48 quatre nouvelles especes la prieure le volant le scelleur la coulee chapitres 5 a 7 60 especes soin rayon tournant sceau traînee metal fondu survie carnet de chasse 83 boss 13 gardiens 21 dispositions 9 ambiances musee 13/13 57 cranes lecture v1.48 ce qu elles font comment les contrer ou les rencontrer la prieure 34 pv 2,9 m/s telegraphe 0,9 s soin 12 pv deux allies 9 m le volant 62 pv 1,4 m/s rayon 14 m verrouille tour 1,2 s 12 degats sur sous 1,3 m le scelleur 42 pv 3,2 m/s sceau 1,0 m 1,5 s 12 degats la coulee 70 pv 2,0 m/s traînee 3,2 s 4 degats 0,6 s ecrasement 2,0 m 0,55 s 9 degats 2,2 m 5-02 5-03 5-06 5-07 6-02 6-04 6-05 6-08 7-02 7-04 7-07 7-08 5-04 6-06 7-01 7-09 trame 6-06 haute 19,9 ms 24,7 ms 247 appels 106 578 triangles 73 programmes budget 13 ms depasse 70 niveaux 7 chapitres',
  'v1.47 le soupirail treizieme gardien de salle 2-09 300 pv quatre especes repiqueur la soufflerie le clou le tisserand 56 especes 21 dispositions nef des galeries cour des piliers halle aux cuves puits des passerelles rotonde des statues galeries de conduites 9 ambiances aube de cuivre nuit de braises etouffees 83 boss musee 13/13 57 cranes 70 niveaux 7 chapitres',
  'v1.46 quatre nouvelles especes riveteur 40 pv porte-sceau 34 pv basculeur 30 pv clairon 28 pv le contrepoids douzieme gardien de salle 6-09 315 pv balayage charge 82 boss musee 12/12 52 especes metal des armes plus sombre use rayures shader parties emissives colorees vie dans l air braises poussiere moucherons de cuivre chapitres trame 6-06 haute vague revelee 10,7 ms 293 appels 93 486 triangles 54 programmes captures v146-especes v146-contrepoids v146-air v146-arme lecture v1.46 quatre especes ce qu elles font comment les contrer ou les rencontrer capsule lumineuse tirs a la tete sceau 6 m 6,4 m coups lourds teleportation 2,4 m dans le dos 0,55 s vulnerable garde 8 a 13 m onde 18 m 2,4 s le contrepoids 6-09 315 pv balayage 0,9 s 1,4 s 16 degats poussee laterale charge 0,7 s quatre points cercle rayon 2 12 degats recuperation 1,5 fois armes metal sombre raye murs clairs air braises poussiere moucherons de cuivre vague 59',
  'v1.45 lumiere bloom halation tone mapping hautes lumieres halo additif proximite modeles clairs ne brulent plus deux nouvelles dispositions turbines jumelles 6-05 machine-monde engrenages de cuivre 7-05 porte de cuivre 15 dispositions telegraphes marques au sol onze gardiens de salle 0,5 s avant impact hotes invites coop trame 6-06 haute vague revelee 13,5 ms 314 appels 95 956 triangles 51 programmes',
  'v1.44 relief chapitres 4 a 7 passerelles balcons de fonte abime arcatures statues en niche pantheon conduites passerelles techniques machine-monde linteaux grilles de cuivre porte de cuivre trois nouvelles especes guetteur tire a distance recharge a couvert 30 pv orbe 10 degats 21 m/s bourron se divise en deux bourrons mineurs 44 pv 12 pv 7 degats crocheteur colle au joueur crochet 1,2 s annule la reculade 36 pv 9 degats onzieme boss de salle le regulateur 6-03 machine-monde 310 pv balayage cinq orbes 8 degats presse charge 13 degats variante coop 11 fin de partie sequence de victoire ecran de fin bilan temps total morts cranes d or especes vues retour au menu trame 6-06 haute vague d ennemis revelee 11,1 ms 290 appels 90 422 triangles 53 programmes 5-02 arcatures statues en niche 6-02 6-03',
  'v1.43 relief reel chapitres 1 a 3 corniches 2,75 m tuyaux le long des murs niches murales a lampe seuils et marches grilles en fonte au sol poutres liernes sablieres au plafond collision des corniches brume volumetrique legere conne additif sur les lampes et les gueules halo de poussiere qui suit la camera trois nouvelles especes bondisseur sauteur par-dessus les couverts 34 pv 10 degats atterrissage 3,2 m lucarne tireuse par ouverture 24 pv orbe 9 degats 20 m/s tenaille pince-bouclier qui change de cote 38 pv arc frontal 3,4 m 11 degats dixieme boss de salle la couronne 5-05 pantheon 290 pv rue doree 14 degats pluie d or trois orbes 10 degats variante coop 10 trame 6-06 haute 6,0 ms 280 appels 62 994 triangles 46 programmes coop local umk- deux onglets invites tir degats',
  'v1.42 contenu et decors chapitres 4 a 7 enrichis obsidienne abime runes facettes gravures toles coffre ouies ventilation visserie marbre pantheon rosaces dorees eclats de coin laiton porte de cuivre martelage vert-de-gris aretes polies cartes de normales relief objets animes par chapitre braises violettes montantes cables pendants chaines rideaux de cuivre vitraux qui palpitent neons qui clignotent rouages qui tournent mise en scene entree de chapitre camera qui avance lumiere qui monte titre de chapitre coupee au premier coup de feu nouvelles especes soudeur chalumeau cone marteleur masse circulaire nouveau boss de salle le pilon pluie de cuivre coup de pilon 330 pv 7-03 neuvieme boss de salle trame 6-06 haute 12,5 ms 309 appels 80 448 triangles 47 programmes',
  'v1.41 marche visuelle decors anciens plus fins rouille du prelude beton acier rangees de rivets le long des joints eclats de peinture griffures trous de banche piqures fissures coulures cordons de soudure cercles de polissage micro-impacts halation filmique frange chaude rouge-orangee autour des lampes braises neons explosions uHalo 0,22 grain par luminance ombres hautes lumieres ciel plus profond zenit nuages lents anneau de brume oeil soleil brume basse opacite 0,15 fumee du canon revolver marksman mort d ennemi ordinaire plus dense sang 42 eclats 8 onde 2,6 etincelles 12 cendre 4 trame 6-06 haute 10,6 ms 12,0 ms 304 appels 87 580 triangles 66 programmes budget 14 ms captures v141 pantheon abime combat coop v1.33.1 gardien 4-08 intacts',
  'v1.40 finition visuelle reflet anime sur les armes canon cuivre horloge uTime bande speculaire reflets pbr qui respirent envmapintensity scintillement du metal halo des lampes plus doux bloom deuxieme passe de flou 2,05 trainee anamorphique 4 lectures aberration chromatique de base vignette coins plus creuses fondu au noir entree de niveau uFade 0,6 s rechargement lance-cuivre plus lisible particules d air qui scintillent couleur par particule braises cendres poussiere spores de la faille mort de boss plus spectaculaire double onde eclairs gerbe explosion cendre transition enrage eclair seconde onde trame 6-06 haute 12,7 ms 21,0 ms 300 appels 88 786 triangles 53 programmes budget 14 ms captures v140 pantheon abime combat coop v1.33.1 gardien 4-08 intacts',
  'v1.39 marche visuelle decors animes chaines suspendues bannieres qui se balancent pistons machine-monde poussiere dans les faisceaux de lumiere faisceau oculus lave qui ondule braise defilement texture ember braises montantes au pied des murs fumee chaude lampes et halos qui vacillent rouages armés animation de tir culasse chargeur rechargement lance-cuivre fumee a la bouche arme plus lisible coin inferieur droit reflets qui reagissent a l ambiance uniformes uamb urim teinte du chapitre ennemis demarche anticipation d attaque lueur qui chauffe touche ecrasement mort nuage de poussiere cendre teinte de lueur par famille boss de salle finitions ombre de contact sous les ennemis poussiere des faisceaux effet d ecran a la touche zoom liseré rouge bords desaturation trame 6-06 14,0 ms 24,9 ms 274 appels 74 490 triangles 47 programmes captures v139 pantheon abime combat coop v1.33.1 gardien 4-08 intacts',
  'v1.38 marche visuelle etalonnage par chapitre virage ombres hautes lumieres shadowtint hightint courbe en s bloom teinte halo trainee anamorphique horizontale streak vignette sculptee tramage marques d impact taches sombres murs sol fumee volutes touche ennemis ecrasement silhouette eclat points faibles boss pulsation lueur phase 2 capture v138 pantheon abime combat 12,3 ms 6-06',
  'v1.36 refonte visuelle ameliorer tous les visuels contraste saturation bloom accentuation masque flou reflets pbr pmrem plus nets rugosite surfaces polies sept ambiances identite chapitre eclairage matieres effets tir impact eclair de bouche trace etincelles couleur par particule explosion coeur blanc chaud anneau lumiere mort ennemis onde boss elites silhouettes phong speculaire armes polies chrome laiton hud consolas panneaux liseres segments crans dash recharge jauge style repere reticle ciel dome brume soleil etoiles particules d air poussiere braises cendres 180 points halos respirer 9,8 22,8 279 appels 76 480 triangles 46 programmes 6-06 13 ms captures 5-01 4-01 1-03',
  ...GAME_LAYOUTS.map(
    (layout) => `disposition de salle ${layout.name} ${layout.id} niveaux ${layout.levels.join(' ')} chicane des cables salle des coffres ligne des forges ilots separes colonnade centrale machinerie centrale passages de cuivre herses de cuivre porte de cuivre`, 
  ),
  ...HAZARD_ROWS.map(
    (row) =>
      `danger de salle ${row.name} ${row.id} chapitre ${row.chapterName} ${row.codes} rayon ${row.radius} ${row.look} telegraphe ${HAZARD_TIMING.warnS} s actif ${HAZARD_TIMING.activeS} s repos ${HAZARD_TIMING.restS} s periode ${HAZARD_TIMING.periodS} s ${HAZARD_TIMING.damage} degats toutes les ${HAZARD_TIMING.damageTickS} s brulures broyeurs forges failles lames vapeur courant cuivre arcs electriques`, 
  ),
  `dangers de salle danger de salle pieges plaque au sol ${HAZARD_NOTE} qualities qualite bas eteints eteint desactives desactivees masques en bas lampe a arc`, 
  `performance qualite haut temps de trame fps ms ${RENDER_PERF.version} ${RENDER_PERF.beforeMinMs} a ${RENDER_PERF.beforeMaxMs} ms ${RENDER_PERF.afterMinMs} a ${RENDER_PERF.afterMaxMs} ms ${RENDER_PERF.resolution} rendu logiciel headless pas un gpu reel mediane ${RENDER_PERF.levels.map((row) => `${row.code} ${row.ms} ms`).join(' ')} ${RENDER_PERF.lowRange} ${RENDER_PERF.changes} ${RENDER_PERF.caveat} v1.24 budget haut sous ${RENDER_PERF_V124.highBudgetMs} ms aucune mesure chiffree v1.24 medianes bas bruitees bruitees ${RENDER_PERF_V124.basNote} ${RENDER_PERF_V124.note}`,
  `performance qualite bas plus lourde que haut correctif v1.25 ${RENDER_PERF_V125.version} ${RENDER_PERF_V125.cause} ${RENDER_PERF_V125.fix} ${RENDER_PERF_V125.note} plafond lampes ${RENDER_PERF_V125.lampCaps.high} ${RENDER_PERF_V125.lampCaps.medium} ${RENDER_PERF_V125.lampCaps.low} halos ${RENDER_PERF_V125.glowCaps.high} ${RENDER_PERF_V125.glowCaps.medium} ${RENDER_PERF_V125.glowCaps.low} ${RENDER_PERF_V125.protocol} ${RENDER_PERF_V125.caveat} ${RENDER_PERF_V125.gpuCaveat} gpu reel remesurer remesure ${RENDER_PERF_V125.levels.map((row) => `${row.code} haut ${row.high.median} ms p95 ${row.high.p95} moyen ${row.medium.median} ms p95 ${row.medium.p95} bas ${row.low.median} ms p95 ${row.low.p95}`).join(' ')}`,
  `performance v1.26 ${RENDER_PERF_V126.version} appels de dessin 25 µs cpu sature fusion statique mergeStaticGeometry materiaux drapeau d'ombre armes compressees compressWeaponParts lots d'ennemis masques dôme de ciel apres la scene avant apres mediane p95 1-03 4-03 6-06 7-05 haut bas moyen non releve rendu logiciel pas un gpu reel ${RENDER_PERF_V126.cause} ${RENDER_PERF_V126.fix} ${RENDER_PERF_V126.protocol} ${RENDER_PERF_V126.caveat} ${RENDER_PERF_V126.gpuCaveat} ${RENDER_PERF_V126.note} ${RENDER_PERF_V126.levels.map((row) => `${row.code} avant ${row.before.median ?? 'non releve'} ms p95 ${row.before.p95 ?? 'non releve'} appels ${row.before.calls ?? 'non releve'} haut apres ${row.after.high.median} ms p95 ${row.after.high.p95} appels ${row.after.high.calls} triangles ${row.after.high.tris} bas apres ${row.after.low.median} ms p95 ${row.after.low.p95} appels ${row.after.low.calls}`).join(' ')}`,
  `rendu 3d qualite graphique reglage qualite bas moyen haut qualite basse qualite moyenne qualite haute detecter detection automatique mobile tablette pointeur grossier ${QUALITY_SETTING_LABEL} ${QUALITY_STORAGE_KEY} ${QUALITY_DETECT_RULES.join(' ')} post-traitement post traitement hdr cible flottante demi-flottant bloom bright pass flou gaussien separable aces tone mapping filmique gamma contraste saturation lift grain scanlines crt vignette aberration chromatique distorsion de chaleur anticrenelage fxaa msaa 4x msaa 4 ombres portees soleil directionnel reflets pbr pmrem environnement pbr ambiances ambiance par chapitre aube de rouille heure bleue coeur de braise neant violet aurore d ivoire coeur de cuivre machine-monde seuil de cuivre porte de cuivre sept ambiances dome celeste oculus chapitres renderdata.ts post.ts ambience.ts applyquality applyambience setquality nouveaux boss nouveaux archetypes nouveaux mobs nouvelles especes 5 nouvelles especes 3 nouveaux boss titan oracle duelliste`,
].join(' ');

/** COOP : connexion par codes, règles, statuts, synchronisation et paramètres de test répondent à ces requêtes. */
const coopExtra = [
  'coop cooperative co-op a deux deux joueurs duo multijoueur multi-joueur pair a pair peer to peer p2p webrtc datachannel stun stun public sans serveur sans relais pas de relais turn hors classement rien enregistre aucun enregistrement pas de score pas de temps pas de musee pas de deblocage pas de carnet pas d eclats sauvegardes solo intactes',
  `code court code umk umk-4f7k prefixe umk 4 caracteres alphabet code de partie affiche en tres gros bouton copier le code copier champ unique coller taper majuscules automatiques espaces tirets entree valide code incomplet aucune partie trouvee reessayer reessayer verifier le code autre reseau couper le vpn courtier public peerjs peerjs 0.peerjs.com signalisation automatique sans inscription umk-xxxx rejoindre une partie creer une partie en attente du coequipier connexion connecte ping nom du joueur bloodisfuel.coop.v1 turn relais relai relay pas de relais turn aucun relais turn relais turn necessaire reseaux qui bloquent la liaison directe entreprise nat symetrique delai 30 s trente secondes open relay arrete turn peerjs sans dns candidat relay ${COOP_CODE.example} ${COOP_CODE.format} ${COOP_CODE.accepted}`,
  `hote seul autorite hote pas de migration d hote x1,5 x1.5 1,5 pv ennemis et boss points de vie multiplier reanimation 3 s 3 secondes relever coequipier au sol 2,4 m 60 % equipe a terre echec du niveau relance relancer quitter`, 
  `campagne classique 70 niveaux porte de cuivre chapitre 7 survie a vagues sans fin boss rush six modes mode coop choisir le mode lancer survie en coop boss rush en coop faille en coop faille co-op meme graine meme code court code court hote impose la graine palier sector boss de la graine defi du jour en coop meme modificateur modificateur impose arene personnalisee en coop meme code d arene meme code arene memes boss memes modificateurs vague terminee palier atteint score a deux eliminations boss vaincus fin du run overlays de fin ecran de fin relancer la manche rejouer relancer changer de mode sans quitter la session salon coop changer de mode retour au salon sans refaire le code hote parti hote parti hotegone bascule d hote pas de migration ni de bascule retour au menu relancer une session score courant epreuve ng+ chronos musee medailles meilleur code d arene restent solo pause desactivee ${COOP_MODES.map((m) => `${m.name} ${m.rule} ${m.ending}`).join(' ')}`, 
  `statuts ${COOP_STATUS_LABELS.map((s) => `${s.label} ${s.when}`).join(' ')} hors ligne en attente connexion connecte ping echec route directe impossible partenaire deconnecte hote deconnecte onglet ferme reseau coupe silence 10 s coequipier inactif en attente de son signal`, 
  `${COOP_TRANSPORT.failureMessages.join(' ')} ${COOP_TRANSPORT.channel} ${COOP_TRANSPORT.signaling} ${COOP_TRANSPORT.stun.join(' ')} timeouts 30 s 6 s 10 s 5 s 4 s 1,5 s candidates ice ${COOP_STATS.codesPerSession} codes`, 
  `test tester ?test=1 ?lag=150 lag 150 ms latence simulee ping 300 ms ?coopfail=1 echec de route simule simulation d echec ?local=1 liaison locale deux onglets broadcastchannel transport local de test parametres ignores sans test=1 invisibles usage normal ${COOP_TESTS_NOTE} ${COOP_TESTS.map((t) => `${t.param} ${t.effect}`).join(' ')}`, 
  `avatar voxel coequipier instantanes synchronisation ennemis projectiles enigme interrupteurs porte de boss arene portail boss pv des deux joueurs bandeau coop hud ${COOP_KEY} ${COOP_STATS.levels} niveaux ${COOP_STATS.players} joueurs ${COOP_STATS.modes} modes ${COOP_RULES.map((r) => r.title).join(' ')} ${COOP_LIMITS.map((l) => `${l.title} ${l.text}`).join(' ')} limites connues coopnet.ts avatar.ts`, 
].join(' ');

/** Bestiaire du module (v1.16 à v1.32) : les 40 espèces, leurs rôles, comportements et contres. */
const rosterExtra = [
  ...ENEMY_ROSTER.flatMap((entry) => [
    entry.name,
    entry.role,
    entry.tag,
    entry.behavior,
    entry.counter,
    `espèce ${entry.name}`,
    entry.newcomer ? `nouveau type ${entry.wave ?? 'v1.16'} ${entry.name}` : 'espèce historique',
    `apparaît dès ${entry.since}`,
    `survie vague ${entry.survivalWave}`,
    ...rosterChapters(entry).map((name) => `chapitre ${name}`),
  ]),
  'roster bestiaire du module especes ennemis du module types d ennemis nouveaux mobs mobs nouveaux ennemis nouveaux types guepe martyr baliste belier tisseur bombardier lameur mortier orbes tombent du plafond assassin teleportation frappe dans ton dos volante orbitale explose mèche sniper faisceau chargeur etourdi invocateur voile absorbe fils filths archetypes de boss horloger coeur de la machine-monde aiguilles du temps surcharge ' +
    `${ENEMY_ROSTER_STATS.total} especes ${ENEMY_ROSTER_STATS.classic} historiques ${ENEMY_ROSTER_STATS.newcomers} nouvelles ${ENEMY_ROSTER_STATS.newcomers} nouveautes ${ENEMY_ROSTER_STATS.v118} nouveautes v1.18 ${ENEMY_ROSTER_STATS.v121} nouveautes v1.21 ${ENEMY_ROSTER_STATS.v122} nouveautes v1.22 ${ENEMY_ROSTER_STATS.v124} nouveautes v1.24 ${NEW_ENEMY_TYPES.join(' ')} ${V131_ENEMY_TYPES.join(' ')} ${ENEMY_ROSTER_STATS.v131} nouveautes v1.31 jouteur jeteur charge en ligne droite tire en cloche orbe balistique ${V132_ENEMY_TYPES.join(' ')} ${ENEMY_ROSTER_STATS.v132} nouveautes v1.32 rempart ventouse pavois surchauffe se colle explose meche dash decroche ${V118_ENEMY_TYPES.join(' ')} ${V121_ENEMY_TYPES.join(' ')} ${V122_ENEMY_TYPES.join(' ')} ${V124_ENEMY_TYPES.join(' ')} ${V126_ENEMY_TYPES.join(' ')} ${ENEMY_ROSTER_STATS.v126} nouveautes v1.26 harpon pendu ricocheur pavios ${V127_ENEMY_TYPES.join(' ')} ${ENEMY_ROSTER_STATS.v127} nouveautes v1.27 gemeau ouvreur epine nocturne moities liees portail portail riposte eteint lumiere obscurite controle attire ralentit plafond tombe rebondissant bouclier pavois dos ${ROOM_BOSSES.map((b) => `${b.name} ${roomBossLevelCode(b.level)} ${b.hp} pv ${b.attackType} ${b.reward} ${b.attackSummary} ${b.attacks.map((a) => `${a.name} ${a.windup} ${a.damage} ${a.text}`).join(' ')}`).join(' ')} boss de salle herse se ferme s ouvre fondeur cuivre en fusion porte de cuivre mineur mines de cuivre poseur de mines bobine arc electrique continu fouisseur enfouit eruption sosie se scinde sous-sosies aimant attire carillon anneau de choc sentinelle mini-boss frappe sismique salve en eventail ${ROSTER_CHAPTER_NAMES.join(' ')} enemyRoster.ts progression par chapitre palier de survie ${SENTINEL_NOTE} ${SENTINEL_VARIANTS.map((v) => `${v.name} ${v.wave} ${v.levels.join(' ')} ${v.rule} ${v.attacks.map((a) => `${a.name} telegraphe ${a.windup} ${a.text}`).join(' ')}`).join(' ')} sentinelle tireuse sentinelle brute sentinelle zone champ de force cuivre ${SENTINEL_STATS.hp} pv barre de vie a son nom ne bloque pas le portail portail carnet de chasse brise-sentinelle +${SENTINEL_STATS.shards} eclats +${SENTINEL_STATS.heal} pv soin`,
].join(' ');

/** Les 70 fiches de boss du module (PV, attaques, phase 2) : la section SIMULATEUR les contient. */
const gameBossExtra = gameBossDetails
  .map(
    (boss) =>
      `${boss.name} ${boss.levelCode} ${boss.hp} pv ${boss.chapterName} ${boss.archetype} type d attaque ${boss.attackType} ${boss.attackTypeLabel} categories ${boss.attackTypes.join(' ')} ${boss.attackTypeLabels.join(' ')} ${boss.attackSummary} fiche boss ${boss.phase2?.title ?? ''} ${boss.phase2?.special.name ?? ''} motif ${boss.pattern.label} ${boss.pattern.summary} ${boss.newcomer ? `nouvel archetype nouveau boss ${boss.wave ?? 'v1.16'}` : ''}`,
  )
  .join(' ');

/** Jauge de style : rangs, seuils et actions répondent à ces requêtes. */
const styleExtra = [
  ...STYLE_TIERS.map((tier) => `${tier.name} ${tier.min} seuil rang`),
  ...STYLE_ACTIONS.map((action) => `${action.label} ${action.detail} ${action.points} points`),
  'jauge de style style gauge points rangs combos combo décroissance retombée frénésie de sang sang au sol popups style add module partagé styleData weapons.ts armes parry knuckleblaster ricochet popups de style popups d armes popup d arme popups d armes qui comptent 8 popups comptent désormais dans la jauge stylepopup awardstyle onstylegain',
].join(' ');

/** MIROIR : fantôme du meilleur temps, catégories, touche H, stockage plein et démo répondent à ces requêtes. */
const mirrorExtra = [
  ...MIRROR_CATEGORIES.map((category) => `${category.label} ${category.rule} ${category.store}`),
  ...MIRROR_ACTIONS.map((action) => `${action.label} ${action.id} ${action.detail}`),
  ...MIRROR_RECORD_FIELDS.map((field) => `${field.name} ${field.code} ${field.detail}`),
  ...MIRROR_STORAGE.map((entry) => `${entry.role} ${entry.key} ${entry.detail}`),
  ...MIRROR_STATES.map((state) => `${state.label} ${state.id} ${state.color} ${state.sample}`),
  ...MIRROR_DOOR_TYPES.map((door) => `${door.label} ${door.id} ${door.where}`),
  ...MIRROR_DEMO_DOORS.map((door) => `${door.label} porte de demo ${door.time}`),
  ...CHRONO_CATEGORIES.map((category) => `${CHRONO_LABELS[category]} ${category} ${CHRONO_DEMO.totals[category]} temps chronos top 3 record personnel`),
  'miroir mode miroir fantome fantomes ghost ghosts meilleur temps record fantome du meilleur temps avance retard en avance en retard egal hors trajectoire touche h touche H masquer afficher masquer le fantome afficher le fantome stockage plein stockage local sauvegarde non sauvegarde localstorage bloodisfuel.ghost.v1 bloodisfuel.mirror.v1 bloodisfuel.chronos.v1 normal ng+ nouveau jeu plus mutateurs categories 20 echantillons par seconde 20 ech/s 300 secondes 50 ms bfg2 qkzhmg base64 enregistre enregistrement relecture rejoue replay demo fantome translucide anneau au sol couleur arme dash glissade ground slam tir en l air mort reinitialiser progression',
  `duel contre le fantome duel rival rival visible barre d avance barre de retard barre du duel barre ±3 s bareme 3 secondes rival orange palette orange ${MIRROR_DUEL.toastOn} ${MIRROR_DUEL.toastOff} option duel pause bouton duel ecart aux portes ecarts aux portes porte du sas porte de l arene porte du boss porte scellee franchissement de porte ${mirrorDoorText('PORTE DU SAS', 0.8, true).text}`,
  `chronos ecran chronos tableau des records records personnels par niveau top 3 meilleurs temps 3 meilleurs temps rang obtenu note rejouer le fantome rejouer le fantome d un record rejeu depuis les chronos fantome indisponible ${CHRONO_KEY} mirrordata.ts mirrorData.ts module partage source partagee libelles couleurs en tete taille d echantillon format de fantome ${Object.values(MIRROR_STATE_LABELS).join(' ')} ${Object.values(MIRROR_STATE_COLORS).join(' ')} ${mirrorDuelOptionLabel(true, 'normal')} ${mirrorHudText(0.8, { duel: true }).text} rejeu meme categorie sans ecriture sauvegardes des autres modes reset chronos`,
].join(' ');

/** Sanctuaire : améliorations, coûts, éclats et calculatrice répondent à ces requêtes. */
const sanctuaryExtra = [
  ...SANCTUARY_UPGRADES.map((upgrade) => `${upgrade.name} ${upgrade.desc} ${upgrade.maxValue} ${upgrade.maxCost} éclats`),
  ...SHARD_MODES.map((mode) => `${mode.label} ${mode.base} ${mode.rule}`),
  'sanctuaire ameliorations amélioration éclats eclats coûts couts calculatrice niveau 5 niveau cinq vie maximale recharge de parade vitesse de déplacement gain d éclats dégâts armes',
].join(' ');

/** Noms d'armes, modes, mutateurs et épreuves : la section ARSENAL répond à ces requêtes. */
const arsenalExtra = [
  ...arsenalFamilies.flatMap((family) => [
    family.name,
    ...family.modes.flatMap((mode) => [mode.name, mode.desc, ...mode.primary, ...mode.alt]),
  ]),
  'lance-cuivre lance cuivre cuivre fer chaud fer-chaud coulee coulée coulée de cuivre maree marée de fonte mode zone flaque de cuivre fondu glob six fers reserve reserve de fers 6 points touche 6 touche 6 lance-cuivre touche b bras sur b salle cachee salle cachée salle cachée du 7-01 7-01 seuil de cuivre socle debloque debloquée verrouille verrouillé en recharge fermer',
  'mutateurs mutateur difficulté options',
  'épreuves épreuve défis défi sans être touché contre la montre corps à corps temps cible records',
  'valeurs dégâts dégâts par seconde dps cadence portée recul soin',
].join(' ');

/** Carnet de chasse : les 45 objectifs, les 45 titres et leurs groupes répondent à ces requêtes. */
const huntExtra = [
  ...huntObjectives.flatMap((objective) => [
    objective.id,
    objective.name,
    objective.desc,
    objective.title,
    objective.counter,
    objective.group,
    `objectif ${objective.name}`,
    `titre ${objective.title}`,
  ]),
  ...HUNT_GROUPS.map((group) => `${group.label} ${group.note}`),
  ...huntTitles.map((title) => title.title),
  'carnet de chasse carnet chasse objectifs titres titre sauvegarde progression 45 objectifs 45 titres recompense debloquer equiper equipe machine-monde mecanicien maitre des rouages brise-temps silence de cuivre rouage double horloger coeur de la machine porte de cuivre passant de cuivre maitre des portes cuivre double brise-metamorphe silence d invocateur metamorphe invocateur bestiaire deterreur sans doublure brise-aimant casse-carillon brise-sentinelle fouisseur sosie aimant carillon sentinelle',
].join(' ');

export type SearchKind = 'section' | 'perso' | 'boss' | 'dossier' | 'terme';
export type SearchFilter = 'all' | SearchKind;

export interface SearchItem {
  /** Unique key, used by the keyboard navigation. */
  key: string;
  kind: SearchKind;
  /** Hash link to the result (section anchor, sheet deep link or glossary term). */
  to: string;
  /** Small label above the title (section number, sheet type, dossier number...). */
  meta: string;
  title: string;
  sub: string;
  /** Normalised text the query is matched against. */
  hay: string;
  titleNorm: string;
  /** Title without a leading article (“LE SIMULATEUR” → “simulateur”), used for ranking. */
  titleCore: string;
  /** Raccourci vers une sous-section précise (DUEL, CHRONOS) : absent de la liste à vide. */
  place?: boolean;
}

export const SEARCH_KIND_ORDER: SearchKind[] = ['section', 'perso', 'boss', 'dossier', 'terme'];

export const SEARCH_LABELS: Record<SearchKind, string> = {
  section: 'SECTIONS',
  perso: 'FICHES PERSO',
  boss: 'FICHES BOSS',
  dossier: 'DOSSIERS',
  terme: 'LEXIQUE',
};

export const SEARCH_KINDS: { id: SearchFilter; label: string }[] = [
  { id: 'all', label: 'TOUT' },
  { id: 'section', label: 'SECTIONS' },
  { id: 'perso', label: 'PERSOS' },
  { id: 'boss', label: 'BOSS' },
  { id: 'dossier', label: 'DOSSIERS' },
  { id: 'terme', label: 'LEXIQUE' },
];

const SECTIONS: { id: string; num: string; label: string; sub: string; extra?: string }[] = [
  {
    id: 'debuter',
    num: '00',
    label: 'PAR OÙ COMMENCER',
    sub: "Trois parcours selon le temps disponible, les étiquettes FAIT, INTERPRÉTATION et THÉORIE, et l'accès à la visite guidée.",
  },
  {
    id: 'jeu',
    num: '01',
    label: 'LE JEU',
    sub: "La boucle d'ULTRAKILL : tuer, boire le sang, avancer. Mouvements, techniques, commandes interactives du jeu (filtre et mode « je teste » mémorisé) et galerie de captures réelles.",
    extra: 'commandes touches clavier souris bindings remappables je teste essayer progression pause reset accessibilité réglages sensibilité fov fps sauvegarde plein écran stats statistiques galerie captures screenshots prelude entrainement salle roue armes modes',
  },
  {
    id: 'simulateur',
    num: '02',
    label: 'LE SIMULATEUR',
    sub: `Le FPS maison : ${gameLevelStats.total} niveaux, ${gameLevelStats.chapters} chapitres, ${gameLevelStats.bosses} boss, Le Panthéon, La Machine-Monde, La Porte de Cuivre, Nouveau Jeu +, Boss Rush, défi du jour, calculateur de rang C/B/A/S/P exact au point près (détail des gains arrondis un par un, seuils, mutateurs et points restants), détail de la note des niveaux (temps, kills, morts, style, crânes, poids réels et curseurs), carte de progression du musée lue dans les sauvegardes du jeu (niveaux, crânes, boss, rangs, médailles, chapitres), table des ${gameLevelStats.total} niveaux avec chapitre, boss, temps cible et crâne d'or, et rendu 3D : qualité graphique BAS / MOYEN / HAUT, post-traitement HDR, étalonnage et ambiances par chapitre.`,
    extra: `rendu 3d ${renderExtra} calculateur rang rangs seuils bareme score temps multiplicateur multiplicateurs mutateurs boss rush survie defi du jour faille graine code court points restants prochain rang C B A S P arrondi arrondis gain gains detail des gains arrondi unique comparer ecart au point pres exact tableau table ${gameLevelStats.total} soixante-dix niveaux chapitre filtre boss fiche fiches sim-boss temps cible contre la montre chrono record S crane crane d or cranes d or doré dorés tresor secrets prelude coffre fournaise abime abyme pantheon note notes detail de la note note des niveaux calcul de la note curseurs curseur sliders simulation simuler kills morts style poids poids 0 poids 1/3 poids 1/4 moyenne indices seuils rappel des seuils parfait P musee progression complet completion carte de progression sauvegardes sauvegarde compteurs reels medailles medaille defi du jour NG+ nouveau jeu plus carriere meilleur temps chapitres objectifs pv degats attaques phase 2 inquisiteur l inquisiteur sentence de feu verdict de feu anneaux de feu 2 motifs phase 2 a 50 % 50 % des pv la machine-monde machine monde chapitre 6 engrenage engrenage dore engrenage dore engrenage doré aiguilles du temps surcharge coeur de cuivre horloger coeur de la machine coeur de la machine-monde 6-01 6-02 6-03 6-04 6-05 6-06 6-07 6-08 6-09 6-10 la porte de cuivre porte de cuivre cuivre chapitre 7 septieme chapitre septieme et dernier chapitre metamorphe mue palier de pv invocateur appel des portes renforts fondeur cuivre en fusion sentinelle zone champ de force courant arcs electriques herse de cuivre portiques passages de cuivre herses de cuivre seuil de cuivre 7-01 7-02 7-03 7-04 7-05 7-06 7-07 7-08 7-09 7-10 70 niveaux 70 boss 57 cranes 57 crânes 45 objectifs 45 titres base 71 ${gameLevels.map((row) => `${row.code} ${row.name} ${row.bossName}`).join(' ')} ${gameBossExtra}`,
  },
  {
    id: 'arsenal',
    num: '03',
    label: 'ARSENAL',
    sub: "Huit familles du jeu : six armes à feu numérotées (revolver 1, shotgun 2, nailgun 3, railcannon 4, rocket launcher 5, LANCE-CUIVRE 6), le canon à arcs ARC (touche 0) et les bras (touche B, 7-8-9 pour choisir un bras, X pour le bras suivant), leurs 26 modes avec les valeurs réelles de game-src, les mutateurs de difficulté et les épreuves avec leurs temps cibles ; puis les variantes et statistiques du simulateur. Le LANCE-CUIVRE (touche 6, chapitre 7) a trois modes : FER CHAUD, COULÉE et MARÉE DE FONTE, trois modèles 3D distincts, et se ramasse dans la salle cachée du 7-01 ; il reste verrouillé en campagne avant ce ramassage.",
    extra: `${arsenalExtra}`,
  },
  {
    id: 'personnages',
    num: '04',
    label: 'PERSONNAGES',
    sub: "V1, V2, Gabriel, le Conseil du Ciel, Minos, Sisyphus, Cerberus, Leviathan, l'Enfer et l'humanité.",
  },
  {
    id: 'enfer',
    num: '05',
    label: "LES COUCHES DE L'ENFER",
    sub: "La carte de la descente, les neuf cercles du seuil à Treachery, leurs fiches, médaillons et icônes peintes.",
  },
  {
    id: 'chronologie',
    num: '06',
    label: 'CHRONOLOGIE',
    sub: "La ligne du temps du lore : de la Final War aux Prime Souls, jusqu'à Fraud et à la couche IX encore fermée.",
  },
  {
    id: 'dossiers',
    num: '07',
    label: 'DOSSIERS',
    sub: "Huit dossiers thématiques : le sang, la Final War, le Ciel, les rois, la guerre exposée, Fraud, l'Enfer comme scène, le Terminal.",
  },
  {
    id: 'bestiaire',
    num: '08',
    label: 'BESTIAIRE',
    sub: "Dix-sept portraits illustrés d'ennemis ordinaires (huit peints, neuf vectoriels), puis la table de combat des husks, démons, machines et anges : points faibles, parades et façons de les tuer.",
  },
  {
    id: 'lexique',
    num: '09',
    label: 'LEXIQUE',
    sub: '58 termes du lore : histoire, machines, Enfer, Ciel et coulisses, avec leur niveau de preuve.',
  },
  {
    id: 'style',
    num: '10',
    label: 'STYLE',
    sub: 'Les rangs de style, les bonus, les points et la décroissance du compteur.',
  },
  {
    id: 'secrets',
    num: '11',
    label: 'SECRETS',
    sub: 'Théories, clins d’œil, coulisses et réglage des spoilers.',
  },
  {
    id: 'proces',
    num: '12',
    label: 'LE PROCÈS DU LORE',
    sub: 'Un quiz de dix questions tirées de la chronologie, des dossiers, du lexique et des fiches : score, correction expliquée et lien vers la fiche concernée.',
    extra: 'quiz qcm questions jeu épreuve',
  },
  {
    id: 'carnet-chasse',
    num: '13',
    label: 'CARNET DE CHASSE',
    sub: `Les ${huntObjectives.length} objectifs et les ${huntTitles.length} titres du carnet de chasse du simulateur, lus dans game-src : groupe de chaque objectif (dont les cinq du chapitre 6 LA MACHINE-MONDE, les cinq du chapitre 7 LA PORTE DE CUIVRE — v1.24 : Passant de cuivre, Maître des portes, Cuivre double, Brise-métamorphe, Silence d’invocateur — et les cinq du BESTIAIRE v1.22 : Fouisseur, Sosie, Aimant, Carillon, Sentinelle), façon de le remplir et progression lue dans la sauvegarde locale.`,
    extra: huntExtra,
  },
  {
    id: 'arenes-personnalisees',
    num: '14',
    label: 'ARÈNES PERSONNALISÉES',
    sub: `La page de référence des arènes personnalisées du jeu : code court de 14 caractères, 1 à 5 boss parmi les ${gameLevelStats.bosses} dans l'ordre choisi, code en base 71 (70 boss + aléatoire, anciens codes base 61 toujours valides), mutateurs, règles et barème de rang.`,
    extra: `arene arenes personnalisee personnalisees personnalisée personnalisées code court decoder code graine boss mutateurs mutateurs 1 a 5 ${gameLevelStats.bosses} boss arena arenas generateur partager meilleur score classement`,
  },
  {
    id: 'jauge-style',
    num: '15',
    label: 'JAUGE DE STYLE',
    sub: "La jauge de style du simulateur, lue dans game-src : les 8 rangs et leurs seuils réels, la montée et la retombée, ce que chaque action rapporte, et un aperçu animé qui exécute le vrai StyleSystem.",
    extra: styleExtra,
  },
  {
    id: 'sanctuaire',
    num: '16',
    label: 'SANCTUAIRE',
    sub: `Les ${SANCTUARY_UPGRADES.length} améliorations permanentes du sanctuaire (dont LANCE-CUIVRE — DÉGÂTS, nouvelle en v1.25) avec leurs coûts et effets lus dans game-src, le barème des éclats par mode et par rang, et la calculatrice du coût total jusqu'au niveau 5.`,
    extra: sanctuaryExtra,
  },
  {
    id: 'miroir',
    num: '17',
    label: 'MIROIR',
    sub: "Le mode MIROIR du simulateur, lu dans game-src/src/game/mirrorData.ts et chrono.ts : le fantôme du meilleur temps (ce qui est enregistré, 20 échantillons par seconde, 300 s maximum), les catégories normal / NG+ / mutateurs, la touche H, le DUEL de la pause (rival visible, barre ±3 s, écarts aux portes), le tableau des 3 meilleurs temps par niveau (chronos) avec le rejeu du fantôme d’un record, ce qui se passe quand le stockage est plein et une démo animée qui compare ta course à celle du fantôme.",
    extra: mirrorExtra,
  },
  {
    id: 'coop',
    num: '18',
    label: 'COOP',
    sub: "La COOP à deux joueurs refaite en v1.33 (WebRTC direct + STUN public, signalisation automatique par le courtier public PeerJS) : parcours en trois clics — MENU, JOUER EN COOP, puis CRÉER UNE PARTIE ou REJOINDRE UNE PARTIE —, code court UMK-XXXX (4 caractères, majuscules, minuscules et espaces ignorés) avec bouton COPIER LE CODE, états EN ATTENTE DU COÉQUIPIER, CONNEXION et CONNECTÉ, mode choisi par l'hôte après la connexion, six modes (campagne classique, Survie à vagues sans fin, Boss Rush, Faille, Défi du jour, Arène personnalisée), hôte seul qui fait autorité et impose la graine, le défi du jour ou le code d'arène, ennemis et boss ×1,5 PV, réanimation en 3 s, échec quand les deux sont au sol, 30 s avant l'échec sans relais TURN (réseaux qui bloquent le direct : message clair et bouton RÉESSAYER, aucun relais promis), hôte parti (fin de partie HÔTE PARTI avec le score courant, sans bascule d'hôte), rien qui ne s'enregistre, éléments synchronisés (orbes en cloche du JETEUR depuis la v1.32, mines du Mineur et arc de la Bobine, espèces v1.22, FONDEUR, espèces v1.26, REMPART et VENTOUSE v1.32, télégraphes au sol chez l'invité, LENTILLE DE FAILLE brisée par l'invité qui aveugle le gardien de 4-08 chez l'hôte), limites restantes (vraie session WebRTC entre deux machines toujours pas faite ; liaison locale de test ?test=1&local=1 ; aucun relais TURN) et paramètres de test ?test=1&lag=150, ?test=1&coopfail=1 et ?test=1&local=1 (ignorés sans ?test=1).",
    extra: coopExtra,
  },
];

/**
 * Raccourcis de recherche vers les sous-sections DUEL et CHRONOS de la section 17.
 * Ils pointent directement sur leur panneau (#mirror-duel, #mirror-chronos) et restent
 * hors de la liste à vide, qui montre toujours les 19 sections.
 */
const SECTION_PLACES: { id: string; meta: string; title: string; sub: string; extra: string; rank: string }[] = [
  {
    id: 'v169',
    meta: 'SECTION 01 · LE JEU · v1.69',
    title:
      'V1.69 — DEUX ESPÈCES NEUVES (90 → 92 : LA TRAPPE, 50 PV, 3,2 m/s, TÉLÉGRAPHE 1,0 s D’UN CERCLE ROSE VIF 0xff5ad0 DE 1,6 m QUI SUIT LE JOUEUR, 6 DÉGÂTS SI TU ES À MOINS DE 1,6 m DE L’ANCRE À LA FERMETURE (DISTANCE DROITE, PAS LE CHEMIN PARCOURU) ; LE TOURNIQUET, 46 PV, 4,2 m/s, ORBITE À 6,5 m, BOUCLIER QUI BLOQUE LES TIRS LÉGERS TANT QU’IL TOURNE, TÉLÉGRAPHE 0,95 s D’UN CERCLE BLEU 0x58c8ff DE 1,2 → 2,0 m, 5 DÉGÂTS), 36e DISPOSITION LA CAGE (4-05 LE LABYRINTHE, 6-03 LA CHAUDIÈRE, 5 BLOCS), FORME DE 5-09 LE SANCTUAIRE (NIVEAU 48, RENDU SEUL) — 92 ESPÈCES, 36 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 89 BOSS, 57 CRÂNES, MUSÉE 19/19',
    rank: 'V1.69 V169 TRAPPE LA TRAPPE TOURNIQUET LE TOURNIQUET IMMOBILE IMMOBILITÉ CERCLE ROSE BOUCLIER TOURNANT ORBITE CAGE LA CAGE MONTANT PILASTRE SANCTUAIRE 5-09 LE SANCTUAIRE FORME RENDU 92 ESPÈCES 36 DISPOSITIONS 89 BOSS 19 GARDIENS 4-05 LE LABYRINTHE 6-03 LA CHAUDIÈRE 2-05 ARCHIVES FROIDES 4-02 LES FOSSES 5-04 LA NEF BLANCHE 7-04 LE PONT DE LAMES 1-04 SALLE DES PISTONS 3-03 LE CREUSET 4-06 SANS FOND 6-04 LE CONVOYEUR CÉLESTE 50 PV 46 PV',
    sub: 'Lot de contenu seul, aucun chiffre existant touché, plus un travail de forme sur une salle. LA TRAPPE, 91e espèce (50 PV, 3,2 m/s, 520 points, soin 22, 0xff5ad0) : garde 8 à 13 m à vue, armée de 5 à 14 m à vue, télégraphe 1,0 s d’un cercle rose vif 0xff5ad0 de 1,6 m centré sur la position courante du joueur ; ancre posée à 0,60 s ; à la fin, 6 dégâts non parables si le joueur est à moins de 1,6 m de l’ancre (distance droite depuis l’ancre posée à 0,60 s, pas le chemin parcouru) ; cercle vif 0xff5ad0 tant qu’il est pris, éteint 0x9a5a78 dès qu’il a assez bougé ; frappe 0,25 s, récupération 0,8 s, recharge 2,8 à 3,6 s ; forcée en 2-05 ARCHIVES FROIDES, 4-02 LES FOSSES, 5-04 LA NEF BLANCHE, 7-04 LE PONT DE LAMES. LE TOURNIQUET, 92e espèce (46 PV, 4,2 m/s, 520 points, soin 21, 0x58c8ff) : orbite à 6,5 m autour du joueur bouclier tourné vers lui ; en chase ou spawn, les tirs légers (revolver, fusil à pompe, clous, pièces, scie, feu) sont bloqués, les coups lourds (rail, roquette, explosion, mêlée, environnement, renvoi, arc, fouet) passent ; armé de 5 à 14 m à vue : télégraphe 0,95 s d’un cercle bleu 0x58c8ff de 1,2 → 2,0 m verrouillé, 5 dégâts non parables à 2,0 m ou moins, frappe 0,45 s, récupération 0,8 s (bouclier baissé pendant l’armement, la frappe et la récupération), recharge 2,8 à 3,6 s ; forcé en 1-04 SALLE DES PISTONS, 3-03 LE CREUSET, 4-06 SANS FOND, 6-04 LE CONVOYEUR CÉLESTE. Tous deux en Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop. LA CAGE, 36e disposition (GAME_LAYOUT_COUNT = 36) en 4-05 LE LABYRINTHE et 6-03 LA CHAUDIÈRE : quatre montants 1,3 × 2,6 × 1,3 m à x ± 2,4 m et z = cz ± 2,4 m (cz = −0,52 l) et bloc bas central 2,2 × 0,95 × 2,2 m à (x ; cz), cinq blocs solides ; décor non solide à couronne ambre. FORME : 5-09 LE SANCTUAIRE (niveau 48) reçoit six pilastres d’ivoire non solides à 4392 ± 10,4 et z −3,36, −11,2, −19,04, trois arches de plafond dorées, bandes de sol, faisceau, brume et quatre lampes à arc, sans collision ni ennemi changé. Compteurs : 92 espèces, 36 dispositions, 19 gardiens, 89 boss (70 de niveau + 19 gardiens), 57 crânes, musée 19/19. Trame 6-06 HAUTE, deux passes : 9,7 ms / 13,4 ms puis 8,8 ms / 10,6 ms (v1.68 : 9,2 / 13,7 ms) : rien de concluant.',
    extra:
      'v1.69 v169 trappe la trappe tourniquet le tourniquet immobile immobilité ancre cercle rose 0xff5ad0 0x9a5a78 bouclier tournant orbite 6,5 m tir léger coup lourd 0x58c8ff cage la cage montant pilastre ivoire sanctuaire 5-09 le sanctuaire forme rendu 92 espèces 82 nouvelles 36 dispositions 89 boss 19 gardiens 19/19 70 niveaux 57 crânes 4-05 le labyrinthe 6-03 la chaudière 2-05 archives froides 4-02 les fosses 5-04 la nef blanche 7-04 le pont de lames 1-04 salle des pistons 3-03 le creuset 4-06 sans fond 6-04 le convoyeur céleste 50 pv 46 pv 3,2 m/s 4,2 m/s 1,6 m 0,40 s 1,0 s 0,95 s 1,2 m 2,0 m 2,6 m 1,3 m 2,2 m 0,95 m 4,8 m 5 dégâts 6 dégâts 0,45 s 0,8 s 2,8 à 3,6 s 9,7 ms 13,4 ms 8,8 ms 10,6 ms 9,2 ms 13,7 ms 245 247 appels 98 062 99 168 triangles 53 programmes 8 lumières budget 13 ms 1.69.0',
  },
  {
    id: 'v168',
    meta: 'SECTION 01 · LE JEU · v1.68',
    title:
      'V1.68 — DEUX ESPÈCES NEUVES (88 → 90 : LE BÛCHER, 54 PV, 2,7 m/s, TÉLÉGRAPHE 1,0 s, MUR DE FEU DE SEPT CERCLES 0xff5a28 DE 6,6 m DE LARGE À 4,0 m DE LUI, 3,0 s, 5 DÉGÂTS TOUTES LES 0,5 s ; LE DÉDOUBLÉ, 48 PV, 3,0 m/s, TÉLÉGRAPHE 0,95 s, CERCLE MENTHE 0x6affc0 DE 1,4 → 2,2 m, 5 DÉGÂTS, SE DÉDOUBLE UNE FOIS EN UNE COPIE DE 24 PV À 1,8 m APRÈS 0,90 s), 35e DISPOSITION L’ENCLUME (2-07 CHAMBRE 404, 7-02 LES PASSAGES, 5 BLOCS), CORRECTIF COOP DE LE RODEUR (CHAMP hd) — 90 ESPÈCES, 35 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 89 BOSS, 57 CRÂNES, MUSÉE 19/19',
    rank: 'V1.68 V168 BÛCHER LE BÛCHER DÉDOUBLÉ LE DÉDOUBLÉ MUR DE FEU COUPE SALLE ENCLUME L’ENCLUME RODEUR RODEUR INVISIBLE COOP 90 ESPÈCES 35 DISPOSITIONS 89 BOSS 19 GARDIENS 2-07 CHAMBRE 404 7-02 LES PASSAGES 1-05 LE DÉTROIT 1-02 LES CENDRES 54 PV 48 PV 24 PV',
    sub: 'Lot de contenu seul, aucun chiffre existant touché. LE BÛCHER, 89e espèce (54 PV, 2,7 m/s, 530 points, soin 24, 0xff5a28) : garde 8 à 13 m à vue, armé de 5 à 14 m à vue, télégraphe 1,0 s (sept cercles orange-rouge 0xff5a28 de 0,75 m espacés de 0,85 m sur 5,1 m, perpendiculaires à l’axe verrouillé, à 4,0 m de lui, 6,6 m de large), puis mur embrasé 3,0 s : 5 dégâts non parables toutes les 0,5 s à 0,75 m ou moins du mur (|player.pos.y − bûcher.pos.y| < 2,6 m, relatif au sol du BÛCHER ; un cercle dont le sol est à plus de 3 m sous lui est omis), récupération 0,8 s, recharge 3,2 à 4,0 s ; forcé en 1-05 LE DÉTROIT, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 6-02 LES GRANDS ROUAGES. LE DÉDOUBLÉ, 90e espèce (48 PV, 3,0 m/s, 515 points, soin 21, 0x4ae0a0) : garde 8 à 13 m à vue, télégraphe 0,95 s (cercle menthe 0x6affc0 de 1,4 → 2,2 m verrouillé sur le joueur, 5 dégâts non parables à 2,2 m ou moins et |player.pos.y − sol du point verrouillé| < 2,6 m, frappe 0,45 s), récupération 0,8 s, recharge 2,6 à 3,4 s ; touché sans mourir, il télégraphie 0,90 s un cercle menthe pâle 0x9affd0 de 1,0 → 2,2 m puis une copie de 24 PV naît à 1,8 m sur son flanc (gen 1, ne se dédouble jamais) ; forcé en 1-02 LES CENDRES, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU, 5-02 LES COLONNES. Tous deux en Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop. L’ENCLUME, 35e disposition (GAME_LAYOUT_COUNT = 35 dans src/data/gameLayouts.ts) en 2-07 CHAMBRE 404 et 7-02 LES PASSAGES : enclume centrale 3,4 × 2,3 × 2,6 m à z = −0,62 l, socle bas 2,2 × 0,95 × 1,4 m à −0,44 l, deux bigorneaux 1,8 × 0,95 × 1,8 m à x ± 3,2 m et z = −0,58 l, bloc bas 1,8 × 0,95 × 1,2 m à −0,84 l (cinq blocs). Coop : LE RODEUR transmet son invisibilité par le champ hd (l’invité masque corps, lueur et ombre) ; le mur de LE BÛCHER passe par les cercles tg (pas par un champ de l’instantané) et la copie de LE DÉDOUBLÉ par l’instantané d’ennemis (24 PV, sans gen). Compteurs : 90 espèces, 35 dispositions, 19 gardiens, 89 boss (70 de niveau + 19 gardiens), musée 19/19. Trame 6-06 HAUTE : 9,2 ms / 13,7 ms, 240 appels, 98 904 triangles, 53 programmes, 8 lumières (v1.67 : 6,0 / 8,7 ms) ; une passe, salle non touchée : pas un gain, médiane sous le budget de 13 ms, p95 au-dessus, non-régression non démontrée.',
    extra:
      'v1.68 v168 bûcher le bûcher bucher mur de feu nappe enflammée dédouble le dédoublé dedouble copie clone 24 pv enclume l’enclume bigorneau socle rodeur rodeur coop hd invisible invisibilité 54 pv 48 pv 2,7 m/s 3,0 m/s 0xff5a28 0x6affc0 0x9affd0 0x4ae0a0 5 dégâts 0,5 s 3,0 s 0,9 s 0,95 s 1,0 s 0,45 s 0,8 s 2,6 à 3,4 s 3,2 à 4,0 s 0,75 m 0,85 m 5,1 m 4,0 m 6,6 m 1,4 m 2,2 m 1,0 m 1,8 m 2,3 m 0,95 m 3,4 m 2,6 m 1-05 le détroit 2-04 le grand livre 3-05 la coulée 6-02 les grands rouages 1-02 les cendres 2-03 coffre-fort 02 3-07 le marteau 5-02 les colonnes 2-07 chambre 404 7-02 les passages 35 dispositions 90 espèces 80 nouvelles 89 boss 19 gardiens 19/19 70 niveaux 57 crânes 9,2 ms 13,7 ms 6,0 ms 8,7 ms 240 appels 98 904 triangles 53 programmes 8 lumières budget 13 ms 1.68.0',
  },
  {
    id: 'v167',
    meta: 'SECTION 01 · LE JEU · v1.67',
    title:
      'V1.67 — DEUX ESPÈCES NEUVES (86 → 88 : LE PROJECTEUR, 52 PV, 2,6 m/s, FAISCEAU ORANGE 0xff8a4a DE 11 m DE CHAQUE CÔTÉ QUI BALAIE 100° EN 1,3 s, 6 DÉGÂTS AU PASSAGE ; LE VITRAIL, 46 PV, 2,9 m/s, BULLE LAVANDE 0xc8a0ff DE 2,8 m QUI ABSORBE 30 POINTS DE TIRS LÉGERS, PERCÉE PAR LE COUP LOURD), 34e DISPOSITION L’ARÊTE (1-03 LE CONVOYEUR, 7-07 LE LABYRINTHE D’ÉTAIN), 19e GARDIEN LE CARROUSEL (5-08 LES MARCHES D’OR, 300 PV, RONDE ET COUPE), CORRECTION DE TEXTE DE L’AURÉOLE — 88 ESPÈCES, 34 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 89 BOSS, 57 CRÂNES, MUSÉE 19/19',
    rank: 'V1.67 V167 PROJECTEUR LE PROJECTEUR VITRAIL LE VITRAIL BULLE ARÊTE L’ARÊTE CARROUSEL LE CARROUSEL 88 ESPÈCES 34 DISPOSITIONS 89 BOSS 19 GARDIENS 5-08 LES MARCHES D’OR 1-03 LE CONVOYEUR 7-07 LE LABYRINTHE D’ÉTAIN FAISCEAU BALAYANT BOUCLIER PROTECTION RONDE COUPE 300 PV 52 PV 46 PV',
    sub: 'Lot de contenu seul, aucun chiffre existant touché. LE PROJECTEUR, 87e espèce (52 PV, 2,6 m/s, 525 points, soin 23, 0xff7a3c) : garde 9 à 14 m à vue, armé de 5 à 14 m à vue, télégraphe 1,0 s (six cercles orange 0xff8a4a le long d’un trait de 11 m de chaque côté), balayage 100° (1,75 rad) en 1,3 s (6 dégâts si le joueur est à 0,85 m ou moins du trait et à moins de 0,85 m au-dessus du sol du PROJECTEUR, une fois), murs qui coupent, récupération 0,8 s, recharge 2,8 à 3,6 s ; forcé en 1-03 LE CONVOYEUR, 2-05 ARCHIVES FROIDES, 3-03 LE CREUSET, 5-07 LE TRÔNE VIDE. LE VITRAIL, 88e espèce (46 PV, 2,9 m/s, 510 points, soin 21, 0xc8a0ff) : garde 9 à 13 m à vue, télégraphe 0,9 s (cercle lavande 0xc8a0ff de 1,2 à 2,8 m autour de lui ou de l’allié le plus proche dans 8 m), bulle de 2,8 m : 30 points de tirs légers absorbés, 14,0 s, percée par le coup lourd (rail, roquette, explosion, mêlée, arc, fouet, renvoi, environnement), recharge 4,5 à 5,5 s, ne frappe pas ; forcé en 1-08 LE VENTRE, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU, 6-08 LA DYNAMO. Tous deux en Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop, bulle par bh / ba. L’ARÊTE, 34e disposition (GAME_LAYOUT_COUNT = 34) en 1-03 LE CONVOYEUR et 7-07 LE LABYRINTHE D’ÉTAIN : arête centrale de 0,8 × 2,2 × 0,32 l m et quatre couverts bas de 1,7 × 0,95 × 1,7 m à x ± 2,8 m, z = −0,40 l et −0,72 l (cinq blocs). LE CARROUSEL, 19e gardien (ROOM_BOSSES, code coop 19) en 5-08 LES MARCHES D’OR (LE PANTHÉON, niveau 47), 300 PV, type zone, soin +40 PV : RONDE (1,0 s, six cercles rose 0xff8ad0 sur l’ellipse mesurée par salleEllipse entre les murs et la herse, centre (4320 ; −7,48), hx 7,6, hz 2,0, meule de 1,9 m sur un tour en 2,4 s, 15 dégâts, centre sûr) et COUPE (0,85 s, cercle 1,6 → 3,4 m, 13 dégâts), récupération 1,4 s, recharge 1,6 à 2,2 s, 65 / 35. Compteurs : 88 espèces, 34 dispositions, 19 gardiens, 89 boss (70 de niveau + 19 gardiens, le 19e gardien fait passer le total de 88 à 89 ; calcul du guide ROOM_BOSS_STATS.totalBosses = 70 + ROOM_BOSSES.length), musée 19/19. Correction : L’AURÉOLE (guide et bestiaire) — armement de 5 à 14 m et à vue, télégraphe ouvert de 1,2 à 1,8 m et de 2,8 à 4,2 m pendant les 1,0 s ; zones forcées dans level/level.ts. Trame 6-06 HAUTE : 6,0 ms / 8,7 ms, 248 appels, 99 194 triangles, 53 programmes, 8 lumières (v1.66 : 10,2 / 13,6 ms) ; une passe, salle non touchée : non-régression du contenu, pas un gain. Captures v167-a (PROJECTEUR en 2-05), v167-b (VITRAIL et sa bulle en 2-03), v167-c (CARROUSEL en 5-08).',
    extra:
      'v1.67 v167 projecteur le projecteur vitrail le vitrail bulle arête l’arête carrousel le carrousel faisceau balayant protection ronde coupe 52 pv 46 pv 300 pv 2,6 m/s 2,9 m/s 0xff7a3c 0xff8a4a 0xc8a0ff 0xff8ad0 0xffb0e0 6 dégâts 15 dégâts 13 dégâts 30 points 2,8 m 14,0 s 0,9 s 1,0 s 1,3 s 2,4 s 0,85 s 1,4 s 1,6 à 2,2 s 4,5 à 5,5 s 2,8 à 3,6 s 8,9 9,1 2-05 archives froides 3-03 le creuset 5-07 le trône vide 1-08 le ventre 2-03 coffre-fort 02 3-07 le marteau 6-08 la dynamo 1-03 le convoyeur 7-07 le labyrinthe d’étain 5-08 les marches d’or panthéon 19 gardiens 19/19 34 dispositions 89 boss 88 espèces 70 niveaux 57 crânes 6,0 ms 8,7 ms 10,2 ms 13,6 ms 248 appels 99 194 triangles 53 programmes 8 lumières budget 13 ms non-régression level/level.ts 1,2 à 1,8 m 2,8 à 4,2 m 5 à 14 m 7 à 12 m 1.67.0',
  },
  {
    id: 'v166',
    meta: 'SECTION 01 · LE JEU · v1.66',
    title:
      'V1.66 — DEUX ESPÈCES NEUVES (84 → 86 : L’AURÉOLE, 48 PV, 2,9 m/s, TÉLÉGRAPHE 1,0 s, COURONNE CREUSE DORÉE 0xf8c040 DE 1,8 À 4,2 m VERROUILLÉE SUR LE JOUEUR, 6 DÉGÂTS NON PARABLES DANS L’ANNEAU SEULEMENT ; LE DEVIN, 44 PV, 3,0 m/s, TÉLÉGRAPHE 1,0 s, CERCLE CYAN PÂLE 0x7ae0ff DE 1,4 → 2,2 m AU POINT PRÉVU D’APRÈS LA VITESSE DU JOUEUR, DÉCALAGE PLAFONNÉ À 9,0 m, 7 DÉGÂTS NON PARABLES ; TOUS DEUX FORCÉS DANS 4 NIVEAUX ET SURVIE DÈS LA VAGUE 12), 33e DISPOSITION LE DÉDALE EN 1-02 LES CENDRES ET 2-06 LE PÉAGE, CORRECTIONS DE TEXTE DU ROSTER (L’ÉCUEIL, LE PISTEUR) — 86 ESPÈCES, 33 DISPOSITIONS, 88 BOSS, VERSION 1.66.0',
    rank: 'V1.66 V166 AURÉOLE L’AURÉOLE COURONNE CREUSE ANNEAU CREUX DEVIN LE DEVIN PRÉDICTION ANTICIPATION DÉDALE LE DÉDALE CHICANE 33e DISPOSITION 86 ESPÈCES 33 DISPOSITIONS 88 BOSS MUSÉE 18/18 BUDGET 13 MS ÉCUEIL PISTEUR CORRECTION',
    sub: 'Lot de contenu seul, aucun chiffre existant touché. L’AURÉOLE, 85e espèce (48 PV, 2,9 m/s, 515 points, soin 22, 0xf8c040) : garde 7 à 12 m à vue, armée de 5 à 14 m à vue, télégraphe 1,0 s (couronne creuse dorée 0xf8c040 à liseré sombre, rayons 1,2 → 1,8 m et 2,8 → 4,2 m, verrouillée sur la position du joueur au début de l’armement), 6 dégâts non parables seulement dans l’anneau (plus de 1,8 m et 4,2 m ou moins du centre), le centre et l’extérieur sont sûrs, frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s ; forcée en 1-04 SALLE DES PISTONS, 2-08 LA CHAMBRE FORTE, 3-02 LES BRAISES, 6-02 LES GRANDS ROUAGES. LE DEVIN, 86e espèce (44 PV, 3,0 m/s, 505 points, soin 21, 0x7ae0ff) : garde 8 à 13 m à vue, armé de 6 à 14 m à vue, télégraphe 1,0 s (cercle cyan pâle 0x7ae0ff de 1,4 → 2,2 m centré sur la position du joueur + sa vitesse × 1,0 s, décalage plafonné à 9,0 m, verrouillé), 7 dégâts non parables à 2,2 m ou moins du point prévu, frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s ; forcé en 1-07 LES FOURCHES, 2-02 SALLE DES COMPTES, 3-08 SCORIES, 5-06 LA COURONNE. Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop. LE DÉDALE, 33e disposition (GAME_LAYOUT_COUNT = 33) en 1-02 LES CENDRES et 2-06 LE PÉAGE : trois murs solides de 2,2 m en chicane (couloir en S, passage de 0,5 w). Corrections de texte : fiche de L’ÉCUEIL (un seul cercle solide par écueil, deux écueils possibles en Survie dès la vague 16) et fiche de LE PISTEUR (niveaux forcés 1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 5-04 LA NEF BLANCHE). Captures v166-a et v166-b, traversée de 1-04 jusqu’au portail, trame 6-06 HAUTE, compteurs 86 espèces, 33 dispositions, 88 boss.',
    extra:
      'v1.66 v166 auréole l’auréole aureole couronne creuse anneau creux 48 pv 2,9 m/s 0xf8c040 1,8 m 4,2 m 1,2 m 2,8 m 1,0 s 6 dégâts non parables 2,6 à 3,4 s 0,45 s 0,8 s 7 à 12 m 5 à 14 m devin le devin devin devin 44 pv 3,0 m/s 0x7ae0ff 1,4 m 2,2 m 1,0 s 9,0 m 7 dégâts non parables 2,8 à 3,6 s 8 à 13 m 6 à 14 m prédiction point prévu vitesse dédiale le dédale dedale chicane couloir en s 33e disposition 32 → 33 33 dispositions 86 espèces 84 → 86 85e 86e 1-02 les cendres 2-06 le péage 1-04 salle des pistons 2-08 la chambre forte 3-02 les braises 6-02 les grands rouages 1-07 les fourches 2-02 salle des comptes 3-08 scories 5-06 la couronne écueil un seul cercle solide deux écueils vague 16 pisteur 2-04 le grand livre 3-05 la coulée 5-04 la nef blanche survie vague 12 tg coop 88 boss musée 18/18 pas un gain version 1.66.0',
  },
  {
    id: 'v165',
    meta: 'SECTION 01 · LE JEU · v1.65',
    title:
      'V1.65 — DEUX ESPÈCES NEUVES (82 → 84 : LE PISTEUR, 46 PV, 2,8 m/s, TÉLÉGRAPHE 1,2 s, CERCLE ROSE 0xe060a0 DE 3,2 → 2,4 m QUI POURSUIT LE JOUEUR À 4,0 m/s, 7 DÉGÂTS NON PARABLES ; L’ÉVENTAIL, 52 PV, 2,6 m/s, TÉLÉGRAPHE 1,1 s, CINQ CERCLES VERTS 0x9ae04a DE 1,5 → 2,0 m EN ÉVENTAIL SUR L’AXE VERROUILLÉ, 8 DÉGÂTS NON PARABLES ; TOUS DEUX FORCÉS DANS 4 NIVEAUX ET SURVIE DÈS LA VAGUE 12) ET 32e DISPOSITION LE BASTION EN 1-05 LE DÉTROIT ET 3-03 LE CREUSET — 84 ESPÈCES, 32 DISPOSITIONS, 88 BOSS, VERSION 1.65.0',
    rank: 'V1.65 V165 PISTEUR LE PISTEUR ÉVENTAIL L’ÉVENTAIL CERCLE QUI POURSUIT ÉVENTAIL DE CERCLES BASTION LE BASTION 32e DISPOSITION 84 ESPÈCES 32 DISPOSITIONS 88 BOSS MUSÉE 18/18 BUDGET 13 MS',
    sub: 'Lot de contenu seul, aucun chiffre existant touché. LE PISTEUR, 83e espèce (46 PV, 2,8 m/s, 510 points, soin 22, 0xe060a0) : garde 8 à 13 m à vue, armé de 6 à 15 m à vue, télégraphe 1,2 s (cercle rose 0xe060a0 à liseré sombre de 3,2 → 2,4 m dont le centre poursuit le joueur à 4,0 m/s, pas de verrou), 7 dégâts non parables si le joueur est à 2,4 m ou moins du centre, frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s ; forcé en 1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 5-04 LA NEF BLANCHE. L’ÉVENTAIL, 84e espèce (52 PV, 2,6 m/s, 530 points, soin 24, 0x9ae04a) : garde 9 à 14 m, armé de 6 à 14 m à vue, télégraphe 1,1 s (cinq cercles verts 0x9ae04a de 1,5 → 2,0 m en éventail sur l’axe verrouillé vers le joueur, un tous les 0,36 rad de −0,72 à +0,72 rad, à la distance du joueur au début entre 5 et 14 m), 8 dégâts non parables dans un seul cercle, frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s ; forcé en 1-03 LE CONVOYEUR, 2-06 LE PÉAGE, 3-07 LE MARTEAU, 6-04 LE CONVOYEUR CÉLESTE. Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop. LE BASTION, 32e disposition (GAME_LAYOUT_COUNT = 32) en 1-05 LE DÉTROIT et 3-03 LE CREUSET : sept blocs solides de 0,95 m, 1,6 m et 2,3 m (deux bastions, deux degrés moyens, deux degrés bas, un muret central). Captures v165-a et v165-b, traversée par script jusqu’au portail, trame 6-06 HAUTE, compteurs 84 espèces, 32 dispositions, 88 boss.',
    extra:
      'v1.65 v165 pisteur le pisteur 46 pv 2,8 m/s 0xe060a0 3,2 m 2,4 m 4,0 m/s 1,2 s 7 dégâts non parables 2,6 à 3,4 s 0,45 s 0,8 s poursuit poursuite traque 8 à 13 m 6 à 15 m éventail l’éventail 52 pv 2,6 m/s 0x9ae04a 1,5 m 2,0 m 1,1 s 5 cercles cinq cercles 0,36 rad 0,72 rad 8 dégâts non parables 2,8 à 3,6 s 9 à 14 m 6 à 14 m bastion le bastion 32e disposition 31 → 32 32 dispositions 84 espèces 82 → 84 83e 84e 0,95 m 1,6 m 2,3 m sept blocs muret central degrés 1-05 le détroit 3-03 le creuset 1-02 les cendres 2-04 le grand livre 3-05 la coulée 5-04 la nef blanche 1-03 le convoyeur 2-06 le péage 3-07 le marteau 6-04 le convoyeur céleste survie vague 12 tg coop 88 boss musée 18/18 pas un gain version 1.65.0',
  },
  {
    id: 'v164',
    meta: 'SECTION 01 · LE JEU · v1.64',
    title:
      'V1.64 — DEUX ESPÈCES NEUVES (80 → 82 : L’ÉCHO, 44 PV, 3,4 m/s, TÉLÉGRAPHE 1,0 s, CERCLE CYAN 0x36c8b8 DE 1,6 À 2,7 m, 5 DÉGÂTS NON PARABLES ET CHANGEMENT DE CÔTÉ ; L’ÉCUEIL, 56 PV, 2,8 m/s, TÉLÉGRAPHE 1,0 s, CERCLE ARDOISE 0x7a9ab8 DE 1,8 À 3,0 m, 4 DÉGÂTS NON PARABLES ET CERCLE SOLIDE 3,0 s ; TOUS DEUX FORCÉS DANS 4 NIVEAUX ET SURVIE DÈS LA VAGUE 12) ET 31e DISPOSITION L’AMPHITHÉÂTRE EN 2-05 ARCHIVES FROIDES ET 3-02 LES BRAISES — 82 ESPÈCES, 31 DISPOSITIONS, 88 BOSS, VERSION 1.64.0',
    rank: 'V1.64 V164 ÉCHO L’ÉCHO ÉCUEIL L’ÉCUEIL COPIEUR CERCLE SOLIDE MUR AMPHITHÉÂTRE L’AMPHITHÉÂTRE 31e DISPOSITION 82 ESPÈCES 31 DISPOSITIONS 88 BOSS MUSÉE 18/18 BUDGET 13 MS',
    sub: 'Lot de contenu seul, aucun chiffre existant touché. L’ÉCHO, 81e espèce (44 PV, 3,4 m/s, 490 points, soin 20, 0x36c8b8) : copie des pas avec un décalage fixe de 6 à 8 m, armé de 3,5 à 10 m à vue, télégraphe 1,0 s (cercle cyan 0x36c8b8 à liseré sombre de 1,6 à 2,7 m verrouillé sur le joueur), 5 dégâts non parables puis changement de côté, récupération 0,8 s, recharge 2,8 à 3,6 s ; forcé en 2-05 ARCHIVES FROIDES, 3-08 SCORIES, 4-09 LA DERNIÈRE PORTE, 6-08 LA DYNAMO. L’ÉCUEIL, 82e espèce (56 PV, 2,8 m/s, 520 points, soin 24, 0x7a9ab8) : garde 6 à 10 m, armé de 4 à 14 m à vue, télégraphe 1,0 s (cercle ardoise 0x7a9ab8 de 1,8 à 3,0 m), 4 dégâts non parables et repoussé au bord, puis cercle SOLIDE de 3,0 m pendant 3,0 s (au plus un par écueil : contrainte de position du joueur local, pas une boîte de collision), récupération 0,8 s, recharge 2,6 à 3,4 s ; forcé en 1-05 LE DÉTROIT, 3-02 LES BRAISES, 5-03 LE CHŒUR DE MARBRE, 7-02 LES PASSAGES. Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop. L’AMPHITHÉÂTRE, 31e disposition (GAME_LAYOUT_COUNT = 31) en 2-05 ARCHIVES FROIDES et 3-02 LES BRAISES : six blocs solides de 0,95 m, 1,6 m et 2,3 m (trois gradins, un pilier, deux couverts). Captures v164-a et v164-b, traversée de 2-05 jusqu’au portail par script, trame 6-06 HAUTE 13,3 ms / 18,2 ms (médiane et p95 au-dessus du budget de 13 ms, non-régression du contenu, pas un gain).',
    extra:
      'v1.64 v164 vague 69 écho l’écho echo ecueil l’écueil copie des pas décalage 6 à 8 m 44 pv 3,4 m/s 0x36c8b8 1,0 s 2,7 m 5 dégâts changement de côté 2,8 à 3,6 s 56 pv 2,8 m/s 0x7a9ab8 1,8 à 3,0 m 4 dégâts cercle solide 3,0 s 2,6 à 3,4 s amphithéâtre amphitheatre 31e disposition 30 → 31 31 dispositions 82 espèces 80 → 82 81e 82e 0,95 m 1,6 m 2,3 m six blocs 2-05 archives froides 3-02 les braises 3-08 scories 4-09 la dernière porte 6-08 la dynamo 1-05 le détroit 5-03 le chœur de marbre 7-02 les passages survie vague 12 tg coop 88 boss musée 18/18 13,3 ms 18,2 ms 244 appels 99 070 triangles pas un gain version 1.64.0',
  },
  {
    id: 'lecture-v169',
    meta: 'SECTION 01 · LE JEU · v1.69',
    title:
      'LECTURE v1.69 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : LA TRAPPE (91e ESPÈCE, 50 PV, 3,2 m/s, GARDE 8 À 13 m, ARMÉE DE 5 À 14 m À VUE, TÉLÉGRAPHE 1,0 s D’UN CERCLE 0xff5ad0 DE 1,6 m QUI SUIT LE JOUEUR, ANCRE POSÉE À 0,60 s, 6 DÉGÂTS NON PARABLES SI LE JOUEUR EST À MOINS DE 1,6 m DE L’ANCRE À LA FIN ET |player.pos.y − sol sous le joueur| < 2,6 m, CERCLE 0x9a5a78 ÉTEINT AU-DELÀ, FRAPPE 0,25 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,8 À 3,6 s ; 2-05, 4-02, 5-04, 7-04), LE TOURNIQUET (92e ESPÈCE, 46 PV, 4,2 m/s, ORBITE À 6,5 m, BOUCLIER QUI BLOQUE LES TIRS LÉGERS EN CHASE ET SPAWN, HUIT SOURCES LOURDES QUI PASSENT, TÉLÉGRAPHE 0,95 s D’UN CERCLE 0x58c8ff DE 1,2 → 2,0 m VERROUILLÉ SUR LE JOUEUR, 5 DÉGÂTS NON PARABLES À 2,0 m OU MOINS ET |player.pos.y − sol du point verrouillé| < 2,6 m, FRAPPE 0,45 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,8 À 3,6 s ; 1-04, 3-03, 4-06, 6-04), LA CAGE (36e DISPOSITION, 5 BLOCS SOLIDES, 4-05 LE LABYRINTHE ET 6-03 LA CHAUDIÈRE, GAME_LAYOUT_COUNT = 36), FORME DE 5-09 LE SANCTUAIRE (NIVEAU 48, DÉCOR NON SOLIDE SEUL, TROIS ARCHES, SIX PILASTRES, AUCUNE COLLISION NI AUCUN ENNEMI CHANGÉ), TRAME 6-06 HAUTE (DEUX PASSES 9,7 / 13,4 ms ET 8,8 / 10,6 ms CONTRE UNE PASSE 9,2 / 13,7 ms EN v1.68 ; VIVANTS DIFFÉRENTS, PAS DE COMPARAISON DIRECTE, RIEN DE CONCLUANT) — 92 ESPÈCES, 36 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 89 BOSS (70 + 19), 57 CRÂNES, MUSÉE 19/19, VERSION 1.69.0',
    rank: 'LECTURE V1.69 LECTURE-V169 V169 TRAPPE LA TRAPPE TOURNIQUET LE TOURNIQUET CAGE LA CAGE SANCTUAIRE 5-09 FORME NON REJOUÉ NON TESTÉ VERDICT ÉCARTS CORRECTIONS ANCRE IMMOBILE 92 ESPÈCES 36 DISPOSITIONS 19 GARDIENS 89 BOSS 70 + 19 57 CRÂNES MUSÉE 19/19 BUDGET 13 MS 1.69.0',
    sub: 'CE QUI CHANGE : LA TRAPPE, 91e espèce (50 PV, 3,2 m/s, rayon 0,62, hauteur 1,86, 520 points, soin 22, 0xff5ad0) : garde 8 à 13 m à vue, armée de 5 à 14 m à vue, télégraphe 1,0 s d’un cercle rose vif 0xff5ad0 de 1,6 m centré sur la position courante du joueur, ancre posée à 0,60 s, à la fin 6 dégâts non parables si le joueur est à moins de 1,6 m de l’ancre (distance droite depuis l’ancre, pas le chemin parcouru) et |player.pos.y − sol sous le joueur| < 2,6 m ; cercle éteint 0x9a5a78 dès que le joueur est à 1,6 m ou plus ; frappe 0,25 s, récupération 0,8 s, recharge 2,8 à 3,6 s ; forcée en 2-05 ARCHIVES FROIDES, 4-02 LES FOSSES, 5-04 LA NEF BLANCHE, 7-04 LE PONT DE LAMES. LE TOURNIQUET, 92e espèce (46 PV, 4,2 m/s, rayon 0,60, hauteur 1,94, 520 points, soin 21, 0x58c8ff) : orbite à 6,5 m à 4,2 m/s bouclier tourné vers le joueur, en chase ou spawn les tirs légers sont bloqués et les huit sources lourdes (rail, roquette, explosion, mêlée, environnement, renvoi, arc, fouet) passent, télégraphe 0,95 s d’un cercle 0x58c8ff de 1,2 → 2,0 m verrouillé sur le joueur, 5 dégâts non parables à 2,0 m ou moins et |player.pos.y − sol du point verrouillé| < 2,6 m, frappe 0,45 s, récupération 0,8 s (bouclier baissé pendant l’armement, la frappe et la récupération), recharge 2,8 à 3,6 s ; forcé en 1-04 SALLE DES PISTONS, 3-03 LE CREUSET, 4-06 SANS FOND, 6-04 LE CONVOYEUR CÉLESTE. Tous deux en Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop. LA CAGE, 36e disposition (GAME_LAYOUT_COUNT = 36 dans src/data/gameLayouts.ts) en 4-05 LE LABYRINTHE et 6-03 LA CHAUDIÈRE : quatre montants 1,3 × 2,6 × 1,3 m à x ± 2,4 m et z = cz ± 2,4 m (cz = −0,52 l) et bloc bas central 2,2 × 0,95 × 2,2 m à (x ; cz), cinq blocs solides, arène du gardien libre. FORME : 5-09 LE SANCTUAIRE (niveau 48, disposition « standard ») reçoit six pilastres d’ivoire non solides à 4392 ± 10,4 et z = −3,36 ; −11,2 ; −19,04, trois arches de plafond dorées à −6,72 ; −15,12 ; −23,52, bandes de sol, faisceau, brume et quatre lampes à arc, sans collision ni ennemi changé. TRAME 6-06 HAUTE : deux passes 9,7 / 13,4 ms et 8,8 / 10,6 ms (vivants 12 → 11 et 12 → 10) contre une passe 9,2 / 13,7 ms en v1.68 ; populations différentes, pas de comparaison directe, rien de concluant. COMPTEURS : 92 espèces, 36 dispositions, 19 gardiens, 89 boss (70 de niveau + 19 gardiens), 57 crânes, musée 19/19. VERSION 1.69.0. NON REJOUÉ ICI : coop à deux navigateurs, Survie dès la vague 12, autres niveaux forcés à la main, partie manuelle.',
    extra: 'lecture v1.69 lecture-v169 relu relus vérifié non rejoué non testé verdict écarts corrections erreurs précisions trappe la trappe tourniquet le tourniquet immobile immobilité ancre cercle rose 0xff5ad0 0x9a5a78 bouclier tournant orbite 6,5 m tir léger coup lourd 0x58c8ff cage la cage montant pilastre ivoire sanctuaire 5-09 le sanctuaire forme rendu 92 espèces 82 nouvelles 36 dispositions 89 boss 19 gardiens 70 + 19 19/19 70 niveaux 57 crânes 4-05 le labyrinthe 6-03 la chaudière 2-05 archives froides 4-02 les fosses 5-04 la nef blanche 7-04 le pont de lames 1-04 salle des pistons 3-03 le creuset 4-06 sans fond 6-04 le convoyeur céleste 50 pv 46 pv 3,2 m/s 4,2 m/s 1,6 m 0,40 s 1,0 s 0,95 s 1,2 m 2,0 m 2,6 m 1,3 m 2,2 m 0,95 m 4,8 m 5 dégâts 6 dégâts 0,45 s 0,8 s 2,8 à 3,6 s 9,7 ms 13,4 ms 8,8 ms 10,6 ms 9,2 ms 13,7 ms 245 247 appels 98 062 99 168 triangles 53 programmes 8 lumières budget 13 ms 1.69.0',
  },
  {
    id: 'lecture-v168',
    meta: 'SECTION 01 · LE JEU · v1.68',
    title:
      'LECTURE v1.68 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : LE BÛCHER (89e ESPÈCE, 54 PV, 2,7 m/s, GARDE 8 À 13 m, ARMÉ DE 5 À 14 m À VUE, TÉLÉGRAPHE 1,0 s DE SEPT CERCLES 0xff5a28 DE 0,75 m ESPACÉS DE 0,85 m SUR 5,1 m, À 4,0 m DE LUI, MUR DE 6,6 m DE LARGE, PUIS 3,0 s DE FLAMMES : 5 DÉGÂTS NON PARABLES TOUTES LES 0,5 s À 0,75 m OU MOINS DU SEGMENT ET |player.pos.y − bûcher.pos.y| < 2,6 m, CERCLE OMIS AU-DELÀ DE 3 m SOUS LUI ; RÉCUPÉRATION 0,8 s, RECHARGE 3,2 À 4,0 s ; 1-05, 2-04, 3-05, 6-02), LE DÉDOUBLÉ (90e ESPÈCE, 48 PV, 3,0 m/s, GARDE 8 À 13 m, ARMÉ DE 5 À 14 m À VUE, TÉLÉGRAPHE 0,95 s D’UN CERCLE 0x6affc0 DE 1,4 → 2,2 m, 5 DÉGÂTS NON PARABLES À 2,2 m OU MOINS, FRAPPE 0,45 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s ; TOUCHÉ SANS MOURIR : 0,90 s DE TÉLÉGRAPHE 0x9affd0 DE 1,0 → 2,2 m PUIS COPIE DE 24 PV À 1,8 m, gen 1 ; 1-02, 2-03, 3-07, 5-02), L’ENCLUME (35e DISPOSITION, 5 BLOCS SOLIDES, 2-07 CHAMBRE 404 ET 7-02 LES PASSAGES, GAME_LAYOUT_COUNT = 35), LE RODEUR (COOP : CHAMP hd, TROIS LIGNES, NON TESTÉ À DEUX NAVIGATEURS), TRAME 6-06 HAUTE (9,2 / 13,7 ms CONTRE 6,0 / 8,7 ms ; MÉDIANE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS, SALLE NON TOUCHÉE, PAS UN GAIN, NON-RÉGRESSION NON DÉMONTRÉE, UNE PASSE) — 90 ESPÈCES, 35 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 89 BOSS (70 + 19), 57 CRÂNES, MUSÉE 19/19, VERSION 1.68.0',
    rank: 'LECTURE V1.68 LECTURE-V168 V168 BÛCHER LE BÛCHER DÉDOUBLÉ LE DÉDOUBLÉ ENCLUME L’ENCLUME RODEUR RODEUR hd COOP NON REJOUÉ NON TESTÉ VERDICT ÉCARTS CORRECTIONS 90 ESPÈCES 35 DISPOSITIONS 19 GARDIENS 89 BOSS 70 + 19 57 CRÂNES MUSÉE 19/19 BUDGET 13 MS 1.68.0',
    sub: 'CE QUI CHANGE : LE BÛCHER, 89e espèce (54 PV, 2,7 m/s, rayon 0,60, hauteur 2,10, 530 points, soin 24, 0xff5a28) : garde 8 à 13 m à vue, armé de 5 à 14 m à vue, télégraphe 1,0 s (sept cercles orange-rouge 0xff5a28 de 0,55 → 0,75 m, pas de 0,85 m sur 5,1 m, à 4,0 m de lui, perpendiculaires à l’axe verrouillé, 6,6 m de large), puis mur embrasé 3,0 s : 5 dégâts non parables toutes les 0,5 s à 0,75 m ou moins du segment et |player.pos.y − bûcher.pos.y| < 2,6 m (relatif au sol du BÛCHER ; un cercle dont le sol est à plus de 3 m sous lui est omis), le mur ne bloque ni les tirs ni les déplacements, récupération 0,8 s, recharge 3,2 à 4,0 s ; forcé en 1-05 LE DÉTROIT, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 6-02 LES GRANDS ROUAGES. LE DÉDOUBLÉ, 90e espèce (48 PV, 3,0 m/s, rayon 0,58, hauteur 2,02, 515 points, soin 21, 0x4ae0a0) : garde 8 à 13 m à vue, armé de 5 à 14 m à vue, télégraphe 0,95 s (cercle menthe 0x6affc0 de 1,4 → 2,2 m verrouillé sur la position du joueur, 5 dégâts non parables à 2,2 m ou moins et |player.pos.y − sol du point verrouillé| < 2,6 m, frappe 0,45 s), récupération 0,8 s, recharge 2,6 à 3,4 s ; la première fois qu’un coup le laisse vivant, 0,90 s de télégraphe menthe pâle 0x9affd0 de 1,0 → 2,2 m puis une copie de 24 PV naît à 1,8 m sur son flanc (gen 1, ne se dédouble jamais ; un coup létal ou qui l’achève pendant les 0,90 s l’empêche de se dédoubler) ; forcé en 1-02 LES CENDRES, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU, 5-02 LES COLONNES. Tous deux en Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop. L’ENCLUME, 35e disposition (GAME_LAYOUT_COUNT = 35 dans src/data/gameLayouts.ts) en 2-07 CHAMBRE 404 et 7-02 LES PASSAGES : cinq blocs solides — enclume 3,4 × 2,3 × 2,6 m à z = −0,62 l, socle 2,2 × 0,95 × 1,4 m à −0,44 l, deux bigorneaux 1,8 × 0,95 × 1,8 m à x ± 3,2 m et z = −0,58 l, bloc du fond 1,8 × 0,95 × 1,2 m à −0,84 l (coordonnées recalculées : 2-07 x = 1248, w = 11, l = 30 ; 7-02 x = 5184, w = 12, l = 28) ; le couronnement d’acier du décor est sans collision. Coop : LE RODEUR transmet son invisibilité par le champ hd (trois lignes dans enemies.ts : écriture, type, lecture ; l’invité masque corps, lueur et ombre), non testé à deux navigateurs ; le mur de LE BÛCHER passe par les cercles tg (pas par un champ de l’instantané), la copie de LE DÉDOUBLÉ par l’instantané d’ennemis (24 PV, gen non transmis). Aucun chiffre existant touché. Compteurs : 90 espèces (80 nouvelles), 35 dispositions, 70 niveaux, 19 gardiens, 89 boss (70 de niveau + 19 gardiens), 57 crânes, musée 19/19. Trame 6-06 HAUTE : 9,2 ms / 13,7 ms, 240 appels, 98 904 triangles, 53 programmes, 8 lumières (v1.67 : 6,0 / 8,7 ms, 248 appels, 99 194 triangles) ; une passe, salle non touchée : pas un gain, médiane sous le budget de 13 ms, p95 au-dessus, non-régression non démontrée. NON REJOUÉ ICI : partie manuelle, coop à deux navigateurs, Survie vague 12 et plus, autres niveaux forcés (2-04, 3-05, 6-02, 1-02, 2-03, 3-07), trame. Légendes v168-a, v168-b, v168-c réécrites d’après les images.',
    extra:
      'lecture v1.68 lecture-v168 relu relus vérifié non rejoué non testé verdict écarts corrections erreurs précisions bûcher le bûcher bucher mur de feu nappe enflammée dédouble le dédoublé dedouble copie clone gen 1 24 pv enclume l’enclume bigorneau socle couronnement acier collide false rodeur rodeur coop hd invisible invisibilité 54 pv 48 pv 2,7 m/s 3,0 m/s 0xff5a28 0x6affc0 0x9affd0 0x4ae0a0 5 dégâts 0,5 s 3,0 s 0,9 s 0,95 s 1,0 s 0,45 s 0,8 s 2,6 à 3,4 s 3,2 à 4,0 s 0,75 m 0,85 m 5,1 m 4,0 m 6,6 m 1,4 m 2,2 m 1,0 m 1,8 m 2,3 m 0,95 m 3,4 m 2,6 m 3 m sous lui player.pos.y sol du bûcher sol du point verrouillé tg instantané gen non transmis 1-05 le détroit 2-04 le grand livre 3-05 la coulée 6-02 les grands rouages 1-02 les cendres 2-03 coffre-fort 02 3-07 le marteau 5-02 les colonnes 2-07 chambre 404 7-02 les passages 35 dispositions 90 espèces 80 nouvelles 89 boss 19 gardiens 70 + 19 19/19 70 niveaux 57 crânes 9,2 ms 13,7 ms 6,0 ms 8,7 ms 240 appels 98 904 triangles 53 programmes 8 lumières budget 13 ms pas un gain non-régression non démontrée une passe 1.68.0 légendes v168-a v168-b v168-c coop deux navigateurs survie vague 12 vague 15 vague 16 partie manuelle',
  },
  {
    id: 'lecture-v167',
    meta: 'SECTION 01 · LE JEU · v1.67',
    title:
      "LECTURE v1.67 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : LE PROJECTEUR (87e ESPÈCE, 2-05 ARCHIVES FROIDES, 3-03 LE CREUSET, 5-07 LE TRÔNE VIDE, 1-03 LE CONVOYEUR ; 52 PV, 2,6 m/s, garde 9 à 14 m, armé de 5 à 14 m à vue, télégraphe 1,0 s de six cercles 0xff8a4a de 1,1 m à ±3 / ±6,5 / ±10 m sur l’axe verrouillé, balayage de 100° (1,75 rad) en 1,3 s, 6 dégâts non parables au passage à 0,85 m ou moins du trait et à moins de 0,85 m au-dessus du sol du PROJECTEUR, murs qui coupent, récupération 0,8 s, recharge 2,8 à 3,6 s), LE VITRAIL (88e ESPÈCE, 1-08 LE VENTRE, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU, 6-08 LA DYNAMO ; 46 PV, 2,9 m/s, garde 9 à 13 m, télégraphe 0,9 s d’un cercle 0xc8a0ff de 1,2 → 2,8 m sur lui ou l’allié le plus proche dans 8 m, bulle de 2,8 m : 30 points de tirs légers absorbés, 14,0 s, brisée par le coup lourd — rail, rocket, explosion, melee, environment, reflect, arc, whiplash — qui passe, recharge 4,5 à 5,5 s, aucun dégât direct), L’ARÊTE (34e DISPOSITION, ARÊTE 0,8 × 2,2 × 0,32 l m ET 4 COUVERTS 1,7 × 0,95 × 1,7 m, 5 BLOCS, 1-03 LE CONVOYEUR ET 7-07 LE LABYRINTHE D’ÉTAIN), LE CARROUSEL (19e GARDIEN, 300 PV, 5-08 LES MARCHES D’OR, RONDE 1,0 s / 15 DÉGÂTS, COUPE 0,85 s / 13 DÉGÂTS, RÉCUPÉRATION 1,4 s, RECHARGE 1,6 À 2,2 s, ELLIPSE (4320 ; −7,48) hx 7,6 hz 2,0 MESURÉE PAR salleEllipse), TRAME 6-06 HAUTE (6,0 ms / 8,7 ms CONTRE 10,2 / 13,6 ms ; SOUS LE BUDGET DE 13 ms, NON-RÉGRESSION DU CONTENU, PAS UN GAIN, UNE SEULE SALLE, UNE PASSE, EN RENDU LOGICIEL) — 88 ESPÈCES, 34 DISPOSITIONS, 70 NIVEAUX, 19 GARDIENS, 89 BOSS (70 + 19), MUSÉE 19/19, VERSION 1.67.0",
    rank: "LECTURE V1.67 PROJECTEUR LE PROJECTEUR VITRAIL LE VITRAIL ARÊTE L’ARÊTE CARROUSEL LE CARROUSEL 88 ESPÈCES 34 DISPOSITIONS 19 GARDIENS 89 BOSS MUSÉE 19/19 BUDGET 13 MS VERDICT",
    sub: "CE QUI CHANGE : LE PROJECTEUR, 87e espèce (52 PV, 2,6 m/s, rayon 0,62, hauteur 2,12, 525 points, soin 23, 0xff7a3c), garde 9 à 14 m à vue, armé de 5 à 14 m à vue, télégraphe 1,0 s (six cercles orange 0xff8a4a de 1,1 m à ±3, ±6,5 et ±10 m sur l’axe verrouillé), balayage de 100° (1,75 rad) en 1,3 s du côté de l’orbite : 6 dégâts non parables une fois par balayage si le joueur est à 0,85 m ou moins du trait et à moins de 0,85 m au-dessus du sol du PROJECTEUR (player.pos.y − enemy.pos.y < 0,85), trait à mi-hauteur (pos.y + 0,55) coupé par les murs, récupération 0,8 s, recharge 2,8 à 3,6 s ; forcé en 1-03 LE CONVOYEUR, 2-05 ARCHIVES FROIDES, 3-03 LE CREUSET, 5-07 LE TRÔNE VIDE. LE VITRAIL, 88e espèce (46 PV, 2,9 m/s, rayon 0,60, hauteur 2,04, 510 points, soin 21, 0xc8a0ff), garde 9 à 13 m à vue, télégraphe 0,9 s (cercle 0xc8a0ff de 1,2 à 2,8 m sur lui ou l’allié vivant le plus proche dans 8 m, hors gardiens, boss, sentinelles, cible), bulle de 2,8 m : 30 points de tirs légers absorbés (l’excédent d’un tir léger qui dépasse les points restants passe au porteur), 14,0 s, brisée par le coup lourd (rail, rocket, explosion, melee, environment, reflect, arc, whiplash) qui passe au porteur ; quand la bulle est sur un allié, le VITRAIL n’est pas protégé ; recharge 4,5 à 5,5 s, aucun dégât direct ; forcé en 1-08 LE VENTRE, 2-03 COFFRE-FORT 02, 3-07 LE MARTEAU, 6-08 LA DYNAMO. Tous deux en Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop, bulle par bh / ba. L’ARÊTE, 34e disposition (GAME_LAYOUT_COUNT = 34 dans src/data/gameLayouts.ts) en 1-03 LE CONVOYEUR et 7-07 LE LABYRINTHE D’ÉTAIN : arête centrale 0,8 × 2,2 × 0,32 l m et quatre couverts bas 1,7 × 0,95 × 1,7 m à x ± 2,8 m, z = −0,40 l et −0,72 l (cinq blocs solides). LE CARROUSEL, 19e gardien (ROOM_BOSSES, code coop 19) en 5-08 LES MARCHES D’OR (LE PANTHÉON, niveau 47), 300 PV, type zone, soin +40 PV : RONDE (1,0 s, six cercles 0xff8ad0 de 1,9 m sur l’ellipse mesurée par salleEllipse, centre (4320 ; −7,48), hx 7,6, hz 2,0, meule sur un tour en 2,4 s, 15 dégâts, centre sûr) et COUPE (0,85 s, cercle 1,6 → 3,4 m, 13 dégâts), 0,45 s d’attaque après COUPE, récupération 1,4 s sans bonus de dégâts, recharge 1,6 à 2,2 s, tirage 65 / 35. Corrections de texte : L’AURÉOLE (guide et bestiaire) — armement de 5 à 14 m et à vue, télégraphe ouvert de 1,2 à 1,8 m et de 2,8 à 4,2 m pendant les 1,0 s ; zones forcées dans level/level.ts ; total des boss 89 = 70 boss de niveau + 19 gardiens (calcul du guide ROOM_BOSS_STATS.totalBosses = 70 + ROOM_BOSSES.length ; le 19e gardien fait passer le total de 88 à 89). TRAME 6-06 HAUTE : 6,0 ms de médiane / 8,7 ms de p95, 248 appels, 99 194 triangles, 53 programmes, 8 lumières (v1.66 : 10,2 / 13,6 ms, 230 appels, 97 450 triangles, 34 programmes, 8 lumières) ; une passe, salle non touchée : non-régression du contenu, pas un gain. LÉGENDES : v167-a, v167-b et v167-c réécrites d’après les images (PROJECTEUR, luminaire orange à tête jaune vif sur un bloc de cuivre, trait jaune-blanc à mi-hauteur, anneau rose-rouge à gauche ; VITRAIL violet pâle dans une bulle violette avec un allié vert à l’intérieur, enseigne rose COFFRE-FORT 02 ; CARROUSEL, robot cubique rose vif au centre, trois grands anneaux rose vif au sol, autres espèces autour).",
    extra:
      "lecture v1.67 lecture-v167 v167 projecteur le projecteur vitrail le vitrail arete arête l’arête carrousel le carrousel 88 espèces 34 dispositions 70 niveaux 19 gardiens 89 boss 70 + 19 19/19 musée 52 pv 46 pv 300 pv 2,6 m/s 2,9 m/s 0xff7a3c 0xff8a4a 0xc8a0ff 0xff8ad0 0xffb0e0 1,1 m 1,9 m 3,4 m 11 m 0,85 m 1,75 rad 100° 1,3 s 1,0 s 0,9 s 0,8 s 0,45 s 2,4 s 0,85 s 1,4 s 5 à 14 m 9 à 14 m 9 à 13 m 2,8 à 3,6 s 4,5 à 5,5 s 1,6 à 2,2 s 1,2 à 2,8 m 30 points 14,0 s 2,8 m 5 blocs 0,8 × 2,2 × 0,32 l 1,7 × 0,95 × 1,7 8,9 9,1 1-03 le convoyeur 2-05 archives froides 3-03 le creuset 5-07 le trône vide 1-08 le ventre 2-03 coffre-fort 02 3-07 le marteau 6-08 la dynamo 7-07 le labyrinthe d’étain 5-08 les marches d’or panthéon ellipse 4320 −7,48 hx 7,6 hz 2,0 salleellipse 65 35 centre sûr 0,1 m forcee forcée level/level.ts game_layout_count 34 jeu de tirs légers coup lourd rail roquette explosion mêlée environnement renvoi arc fouet bh ba tg récupération 0,3 s attaque 0,45 s 6,0 ms 8,7 ms 10,2 ms 13,6 ms 248 appels 99 194 triangles 53 programmes 8 lumières budget 13 ms non-régression pas un gain une seule passe rendu logiciel non rejoué coop deux pages survie vague 12 vague 15 vague 16 1.67.0 légendes v167-a v167-b v167-c 89 = 70 + 19 room_boss_stats player.pos.y hauteur mi-hauteur pos.y + 0,55 1.67.0",
  },
  {
    id: 'lecture-v166',
    meta: 'SECTION 01 · LE JEU · v1.66',
    title:
      "LECTURE v1.66 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : L’AURÉOLE (85e ESPÈCE, 1-04 SALLE DES PISTONS, 2-08 LA CHAMBRE FORTE, 3-02 LES BRAISES, 6-02 LES GRANDS ROUAGES ; 48 PV, 2,9 m/s, 515 points, soin 22, 0xf8c040, garde 7 à 12 m, armée de 5 à 14 m à vue, télégraphe 1,0 s, couronne creuse 1,2 → 1,8 m et 2,8 → 4,2 m verrouillée sur le joueur, 6 dégâts non parables dans l’anneau seulement, centre et extérieur sûrs, frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s), LE DEVIN (86e ESPÈCE, 1-07 LES FOURCHES, 2-02 SALLE DES COMPTES, 3-08 SCORIES, 5-06 LA COURONNE ; 44 PV, 3,0 m/s, 505 points, soin 21, 0x7ae0ff, garde 8 à 13 m, armé de 6 à 14 m à vue, télégraphe 1,0 s, cercle cyan pâle 1,4 → 2,2 m au point prévu position + vitesse × 1,0 s plafonné à 9,0 m, 7 dégâts non parables à 2,2 m ou moins, frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s), LE DÉDALE (33e DISPOSITION, 3 MURS SOLIDES DE 2,2 m, 0,8 m D’ÉPAISSEUR, PASSAGE 0,5 w, 1-02 LES CENDRES ET 2-06 LE PÉAGE), TRAME 6-06 HAUTE (10,2 ms / 13,6 ms CONTRE 12,8 / 19,0 ms ; MÉDIANE SOUS LE BUDGET DE 13 ms, p95 JUSTE AU-DESSUS, NON-RÉGRESSION DU CONTENU, PAS UN GAIN, UNE SEULE SALLE, UNE PASSE, EN RENDU LOGICIEL)",
    rank: "LECTURE V1.66 AURÉOLE L’AURÉOLE DEVIN LE DEVIN DÉDALE LE DÉDALE 86 ESPÈCES 33 DISPOSITIONS 88 BOSS MUSÉE 18/18 BUDGET 13 MS VERDICT",
    sub: "CE QUI CHANGE : L’AURÉOLE, 85e espèce (48 PV, 2,9 m/s, rayon 0,60, hauteur 2,02, 515 points, soin 22, 0xf8c040), garde 7 à 12 m à vue, armée de 5 à 14 m à vue, télégraphe 1,0 s (couronne creuse dorée 0xf8c040 à liseré sombre dont les rayons grandissent de 1,2 à 1,8 m et de 2,8 à 4,2 m, verrouillée sur la position du joueur au début de l’armement), puis si le joueur est à plus de 1,8 m et à 4,2 m ou moins du centre (|Δy| < 2,6 m) : 6 dégâts non parables, le disque intérieur et l’extérieur sont sûrs, frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s ; forcée en 1-04 SALLE DES PISTONS, 2-08 LA CHAMBRE FORTE, 3-02 LES BRAISES, 6-02 LES GRANDS ROUAGES. LE DEVIN, 86e espèce (44 PV, 3,0 m/s, rayon 0,56, hauteur 1,98, 505 points, soin 21, 0x7ae0ff), garde 8 à 13 m, armé de 6 à 14 m à vue, télégraphe 1,0 s (cercle cyan pâle 0x7ae0ff dont le rayon grandit de 1,4 à 2,2 m, centré sur le point prévu position + vitesse × 1,0 s, décalage plafonné à 9,0 m), puis si le joueur est à 2,2 m ou moins du point (|Δy| < 2,6 m) : 7 dégâts non parables, frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s ; forcé en 1-07 LES FOURCHES, 2-02 SALLE DES COMPTES, 3-08 SCORIES, 5-06 LA COURONNE. Tous deux en Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop, correctif de sol sur le sol de référence gy quand |gy − sol du joueur| > 2,6 m. LE DÉDALE, 33e disposition (GAME_LAYOUT_COUNT = 33) en 1-02 LES CENDRES et 2-06 LE PÉAGE : trois murs solides de 2,2 m de haut, 0,8 m d’épaisseur, 1,5 w de large, en chicane gauche / droite / gauche, passage de 0,5 w. Corrections de texte du roster : fiche de L’ÉCUEIL (un seul cercle solide par écueil, deux écueils possibles en Survie dès la vague 16) et fiche de LE PISTEUR (niveaux forcés 1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 5-04 LA NEF BLANCHE) ; fiche de L’ÉVENTAIL inchangée. TRAME 6-06 HAUTE : 10,2 ms de médiane / 13,6 ms de p95, 230 appels, 97 450 triangles, 34 programmes, 8 lumières (v1.65 : 12,8 / 19,0 ms ; autre passe du lot : 13,0 / 32,0 ms) ; médiane sous le budget de 13 ms, p95 juste au-dessus, une seule salle, une passe retenue, en rendu logiciel : non-régression du contenu, pas un gain. PRÉCISIONS : l’armement de L’AURÉOLE part de 5 à 14 m (la garde est 7 à 12 m) ; le correctif de sol ne déplace pas le verrou x/z ; les zones forcées sont dans level/level.ts et non levels.ts ; les placements v1.46 à v1.65 sont à |dx| ≤ 8,4 et le filtre de prise teste |dx| ≤ 9,0. Légendes v166-a et v166-b réécrites d’après les images.",
    extra:
      "lecture v1.66 lecture-v166 v166 auréole l’auréole aureole devin le devin dédiale dédale le dédale 86 espèces 33 dispositions 88 boss musée 18/18 48 pv 44 pv 2,9 m/s 3,0 m/s 0xf8c040 0x7ae0ff 1,8 m 4,2 m 1,2 m 2,8 m 1,4 m 2,2 m 1,0 s 9,0 m 6 dégâts 7 dégâts non parables 0,45 s 0,8 s 2,6 à 3,4 s 2,8 à 3,6 s 7 à 12 m 5 à 14 m 8 à 13 m 6 à 14 m couronne creuse anneau creux point prévu prédiction vitesse chicane couloir en s 2,2 m 0,8 m 0,5 w 1-02 les cendres 2-06 le péage 1-04 salle des pistons 2-08 la chambre forte 3-02 les braises 6-02 les grands rouages 1-07 les fourches 2-02 salle des comptes 3-08 scories 5-06 la couronne écueil un seul cercle solide deux écueils vague 16 pisteur 2-04 le grand livre 3-05 la coulée 5-04 la nef blanche éventail inchangé survie vague 12 tg coop correctif de sol gy −59,9 10,2 ms 13,6 ms 12,8 ms 19,0 ms 13,0 ms 32,0 ms 230 appels 97 450 triangles 34 programmes 8 lumières budgét 13 ms p95 non-régression pas un gain une seule salle une passe rendu logiciel coquille 6-04 5-04 enemyroster 84 espèces 32 dispositions 8,4 9,0 level/level.ts levels.ts version 1.66.0",
  },
  {
    id: 'lecture-v165',
    meta: 'SECTION 01 · LE JEU · v1.65',
    title:
      "LECTURE v1.65 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : LE PISTEUR (83e ESPÈCE, 1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 5-04 LA NEF BLANCHE ; 46 PV, 2,8 m/s, TÉLÉGRAPHE 1,2 s, CERCLE ROSE 0xe060a0 DE 3,2 À 2,4 m DONT LE CENTRE POURSUIT LE JOUEUR À 4,0 m/s — PAS DE VERROU —, 7 DÉGÂTS NON PARABLES, FRAPPE 0,45 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s), L’ÉVENTAIL (84e ESPÈCE, 1-03 LE CONVOYEUR, 2-06 LE PÉAGE, 3-07 LE MARTEAU, 6-04 LE CONVOYEUR CÉLESTE ; 52 PV, 2,6 m/s, TÉLÉGRAPHE 1,1 s, CINQ CERCLES VERTS 0x9ae04a DE 1,5 À 2,0 m EN ÉVENTAIL SUR L’AXE VERROUILLÉ, 8 DÉGÂTS NON PARABLES UNE SEULE FOIS, FRAPPE 0,45 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,8 À 3,6 s), LE BASTION (32e DISPOSITION, 7 BLOCS SOLIDES DE 0,95 m, 1,6 m ET 2,3 m, 1-05 LE DÉTROIT ET 3-03 LE CREUSET), TRAME 6-06 HAUTE (12,8 ms / 19,0 ms CONTRE 13,3 / 18,2 ms ; MÉDIANE DE JUSTESSE SOUS LE BUDGET DE 13 ms, p95 AU-DESSUS, NON-RÉGRESSION DU CONTENU, PAS UN GAIN, UNE SEULE PASSE)",
    rank: "LECTURE V1.65 PISTEUR LE PISTEUR ÉVENTAIL L’ÉVENTAIL BASTION LE BASTION 84 ESPÈCES 32 DISPOSITIONS 88 BOSS MUSÉE 18/18 BUDGET 13 MS VERDICT",
    sub: "CE QUI CHANGE : LE PISTEUR, 83e espèce (46 PV, 2,8 m/s, rayon 0,58, hauteur 2,05, 510 points, soin 22, 0xe060a0), garde 8 à 13 m à vue, armé de 6 à 15 m à vue, télégraphe 1,2 s (cercle rose 0xe060a0 à liseré sombre de 3,2 à 2,4 m dont le centre n’est pas verrouillé : il se déplace vers le joueur à 4,0 m/s), puis si le joueur est à 2,4 m ou moins du centre (|Δy| < 2,6 m) : 7 dégâts non parables, frappe 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s ; forcé en 1-02 LES CENDRES, 2-04 LE GRAND LIVRE, 3-05 LA COULÉE, 5-04 LA NEF BLANCHE. L’ÉVENTAIL, 84e espèce (52 PV, 2,6 m/s, rayon 0,62, hauteur 2,15, 530 points, soin 24, 0x9ae04a), garde 9 à 14 m, armé de 6 à 14 m à vue, télégraphe 1,1 s (cinq cercles verts 0x9ae04a dont le rayon grandit de 1,5 à 2,0 m, en éventail sur l’axe verrouillé vers le joueur, un tous les 0,36 rad de −0,72 à +0,72 rad, à la distance du joueur au début, 6 à 14 m en pratique), puis 8 dégâts non parables une seule fois dans un seul cercle, frappe 0,45 s, récupération 0,8 s, recharge 2,8 à 3,6 s ; forcé en 1-03 LE CONVOYEUR, 2-06 LE PÉAGE, 3-07 LE MARTEAU, 6-04 LE CONVOYEUR CÉLESTE. Tous deux en Survie dès la vague 12 (1 jusqu’à 15, 2 dès 16), télégraphes tg en coop. LE BASTION, 32e disposition (GAME_LAYOUT_COUNT = 32) en 1-05 LE DÉTROIT et 3-03 LE CREUSET : sept blocs solides de 0,95 m, 1,6 m et 2,3 m (deux bastions, deux degrés moyens, deux degrés bas, un muret central). TRAME 6-06 HAUTE : 12,8 ms de médiane / 19,0 ms de p95, 235 appels, 112 820 triangles, 54 programmes, 8 lumières, update 4,7 ms, scène 6,7 ms, rendu 7,5 ms (v1.64 : 13,3 / 18,2 ms, 244 appels, 99 070 triangles) ; la médiane passe de justesse sous le budget de 13 ms, le p95 le dépasse, une seule passe, salle non touchée : pas un gain. Écart dans game-src : le texte de comportement de LE PISTEUR dans enemyRoster.ts cite 6-04 au lieu de 5-04 (l’annonce et le placement réel donnent 5-04 LA NEF BLANCHE).",
    extra:
      'lecture v1.65 lecture-v165 v165 pisteur le pisteur eventail l’éventail bastion le bastion 84 espèces 32 dispositions 88 boss musée 18/18 46 pv 52 pv 2,8 m/s 2,6 m/s 0xe060a0 0x9ae04a 3,2 m 2,4 m 4,0 m/s 1,2 s 1,1 s 1,5 m 2,0 m 5 cercles 0,36 rad 0,72 rad 7 dégâts 8 dégâts non parables 0,45 s 0,8 s 2,6 à 3,4 s 2,8 à 3,6 s centre non verrouillé pas de verrou poursuit 6 à 14 m 5 à 14 m 1-02 les cendres 2-04 le grand livre 3-05 la coulée 5-04 la nef blanche 1-03 le convoyeur 2-06 le péage 3-07 le marteau 6-04 le convoyeur céleste 1-05 le détroit 3-03 le creuset sept blocs 0,95 m 1,6 m 2,3 m muret central degrés 12,8 ms 19,0 ms 13,3 ms 18,2 ms 235 appels 112 820 triangles 54 programmes 8 lumières pas un gain budget 13 ms p95 coquille 6-04 5-04 enemyroster 84 espèces 32 dispositions version 1.65.0',
  },
  {
    id: 'lecture-v164',
    meta: 'SECTION 01 · LE JEU · v1.64',
    title:
      "LECTURE v1.64 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : L’ÉCHO (81e ESPÈCE, 2-05 ARCHIVES FROIDES, 3-08 SCORIES, 4-09 LA DERNIÈRE PORTE, 6-08 LA DYNAMO ; 44 PV, 3,4 m/s, DÉCALAGE FIXE DE 6 À 8 m, TÉLÉGRAPHE 1,0 s, CERCLE CYAN 0x36c8b8 DE 1,6 À 2,7 m, 5 DÉGÂTS NON PARABLES ET CHANGEMENT DE CÔTÉ ; RÉCUPÉRATION 0,8 s, RECHARGE 2,8 À 3,6 s), L’ÉCUEIL (82e ESPÈCE, 1-05 LE DÉTROIT, 3-02 LES BRAISES, 5-03 LE CHŒUR DE MARBRE, 7-02 LES PASSAGES ; 56 PV, 2,8 m/s, TÉLÉGRAPHE 1,0 s, CERCLE ARDOISE 0x7a9ab8 DE 1,8 À 3,0 m, 4 DÉGÂTS NON PARABLES ET POUSSÉE À 3,05 m, CERCLE « SOLIDE » 3,0 s : CONTRAINTE DE POSITION DU JOUEUR LOCAL DANS aiEcueil, PAS UNE BOÎTE DE PHYSICS.ts, AU PLUS UN PAR ÉCUEIL ; RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s), L’AMPHITHÉÂTRE (31e DISPOSITION, 6 BLOCS SOLIDES DE 0,95 m, 1,6 m ET 2,3 m, 2-05 ET 3-02), TRAME 6-06 HAUTE (13,3 ms / 18,2 ms CONTRE 11,2 / 16,7 ms ; MÉDIANE ET p95 AU-DESSUS DU BUDGET DE 13 ms, NON-RÉGRESSION DU CONTENU, PAS UN GAIN, UNE SEULE PASSE)",
    rank: "LECTURE V1.64 ÉCHO L’ÉCHO ÉCUEIL L’ÉCUEIL AMPHITHÉÂTRE L’AMPHITHÉÂTRE 82 ESPÈCES 31 DISPOSITIONS 88 BOSS MUSÉE 18/18 BUDGET 13 MS VERDICT",
    sub: "CE QUI CHANGE : L’ÉCHO, 81e espèce (44 PV, 3,4 m/s, rayon 0,55, 490 points, soin 20, 0x36c8b8), décalage fixe de 6 à 8 m recopiant les pas du joueur, armé de 3,5 à 10 m à vue, télégraphe 1,0 s (cercle cyan 0x36c8b8 à liseré sombre de 1,6 à 2,7 m verrouillé sur le joueur), puis si le joueur est dans le cercle (≤ 2,7 m, |Δy| < 2,6 m) : 5 dégâts non parables, changement de côté à la fin de l’attaque (0,45 s), récupération 0,8 s, recharge 2,8 à 3,6 s ; forcé en 2-05 ARCHIVES FROIDES, 3-08 SCORIES, 4-09 LA DERNIÈRE PORTE, 6-08 LA DYNAMO. L’ÉCUEIL, 82e espèce (56 PV, 2,8 m/s, rayon 0,64, 520 points, soin 24, 0x7a9ab8), garde 6 à 10 m, armé de 4 à 14 m à vue, télégraphe 1,0 s (cercle ardoise 0x7a9ab8 de 1,8 à 3,0 m), puis si le joueur est dans le cercle (≤ 3,0 m, |Δy| < 2,6 m) : 4 dégâts non parables et joueur poussé à 3,05 m ; le cercle devient alors « solide » 3,0 s : ce n’est pas une boîte de collision de engine/physics.ts, c’est une contrainte de position dans aiEcueil sur le joueur local de l’hôte (remis à 3,02 m du centre, vitesse entrante annulée) tant que wardT > 0, au plus un cercle par écueil, et un double saut (4,65 m) passe au-dessus (|Δy| < 2,6 m) ; attaque 0,5 s, récupération 0,8 s, recharge 2,6 à 3,4 s ; forcé en 1-05 LE DÉTROIT, 3-02 LES BRAISES, 5-03 LE CHŒUR DE MARBRE, 7-02 LES PASSAGES. Tous deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16), douzième emplacement imposé (p.x + 7 pour L’ÉCHO, p.x − 7 pour L’ÉCUEIL, z = −5,5). L’AMPHITHÉÂTRE, 31e disposition (GAME_LAYOUT_COUNT = 31) en 2-05 ARCHIVES FROIDES et 3-02 LES BRAISES : trois gradins 0,95 m, 1,6 m, 2,3 m, pilier 2,3 m, deux couverts 0,95 m ; six blocs solides. TRAME 6-06 HAUTE (une passe) : 13,3 ms de médiane / 18,2 ms de p95 contre 11,2 / 16,7 ms en v1.63, 244 appels, 99 070 triangles, 53 programmes, 8 lumières ; médiane et p95 au-dessus du budget de 13 ms, salle non touchée, non-régression du contenu, pas un gain. CORRECTIONS : cercle solide dit « au plus un par écueil » et non une boîte de physics.ts, filtre NOUVEAUTÉS porté à v1.16–v1.64, légendes v164-a et v164-b réécrites d’après les images. NON REJOUÉ : aucune partie à la main, traversée de 2-05 par script seulement, coop à deux pages non rejouée pour les tg et le cercle solide, aucune partie en Survie, une seule salle profilée sur une seule passe.",
    extra:
      "lecture v1.64 lecture-v164 v164 vague 69 écho l’écho echo ecueil l’écueil copie des pas décalage 6 a 8 m 81e 82e 80 → 82 44 pv 56 pv 3,4 m/s 2,8 m/s 0x36c8b8 0x7a9ab8 490 points 520 points soin 20 soin 24 3,5 a 10 m 4 a 14 m 6 a 10 m 1,0 s 0,45 s 0,5 s 0,8 s 2,8 a 3,6 s 2,6 a 3,4 s 1,6 a 2,7 m 1,8 a 3,0 m 2,7 m 3,0 m 3,05 m 3,02 m 5 degats 4 degats non parables changement de cote cercle solide 3,0 s wardt 2,6 m |Δy| 2,6 m double saut 4,65 m saut 2,56 m physics.ts aiEcueil pas une boite de collision au plus un par ecueil 2 ecueils survie vague 16 vague 12 vague 15 plafond douzieme emplacement 12e p.x + 7 p.x − 7 2-05 archives froides 3-08 scories 4-09 la derniere porte 6-08 la dynamo 1-05 le detroit 3-02 les braises 5-03 le choeur de marbre 7-02 les passages amphitheatre amphitheâtre 31e disposition 30 → 31 6 blocs 0,95 m 1,6 m 2,3 m gradins pilier couverts 31 dispositions game_layout_count 82 especes 72 nouveaux venus 88 boss musee 18/18 6-06 haute 13,3 ms 18,2 ms 11,2 ms 16,7 ms 244 appels 99 070 triangles 53 programmes 8 lumieres 13 ms budget mediane au-dessus p95 au-dessus non-regression salle non touchee pas un gain une seule passe legende v164-a v164-b non verifie non rejoue coop a deux pages traversee par script survie vague 12 une seule salle profilée corrige boite solide un seul a la fois 2 4 m illegible archives froides ocre-tan rose-violet tapis rouge embleme dore anneau bleu-gris",
  },
  {
    id: 'v163',
    meta: 'SECTION 01 · LE JEU · v1.63',
    title:
      'V1.63 — DEUX ESPÈCES NEUVES (78 → 80 : LE PIVOT, 46 PV, 4,2 m/s, TÉLÉGRAPHE 1,0 s, CERCLE MAGENTA 0xe060ff DE 1,7 À 2,9 m, 6 DÉGÂTS NON PARABLES ET ÉCHANGE DE PLACE, FORCÉ EN 2-03, 3-03, 4-03, 7-05 ; L’ENTRAVE, 50 PV, 3,6 m/s, TÉLÉGRAPHE 1,0 s, CERCLE VERT 0x6aff9a DE 1,6 À 2,6 m, 5 DÉGÂTS NON PARABLES ET CHAÎNE DE 2,0 s AU POINT VERROUILLÉ, RAYON 2,6 m, FORCÉE EN 1-08, 2-06, 3-07, 5-07 ; TOUTES DEUX SURVIE VAGUE 12) ET 30e DISPOSITION BELVÉDÈRE SUR PILOTIS EN 1-08 LE VENTRE ET 2-03 COFFRE-FORT 02 (SEPT BLOCS SOLIDES)',
    rank: 'V1.63 PIVOT LE PIVOT ENTRAVE L’ENTRAVE BELVÉDÈRE SUR PILOTIS 80 ESPÈCES 30 DISPOSITIONS 88 BOSS MUSÉE 18/18',
    sub: 'Lot de contenu seul. LE PIVOT, 79e espèce (46 PV, 4,2 m/s, 480 points, soin 20, 0xc05ad8) : garde 8 à 13 m à vue, armé de 5 à 18 m, télégraphe 1,0 s (cercle magenta 0xe060ff à liseré sombre 1,7 → 2,9 m sur la position verrouillée du joueur + anneau 1,3 m à ses pieds), puis 6 dégâts non parables et échange de place (le joueur prend la place du PIVOT, le PIVOT celle du joueur, joueur invulnérable 0,5 s), récupération 0,8 s, recharge 2,6 à 3,4 s ; forcé en 2-03 COFFRE-FORT 02, 3-03 LE CREUSET, 4-03 LE LAC NOIR, 7-05 LA SALLE DES SERRURES. L’ENTRAVE, 80e espèce (50 PV, 3,6 m/s, 500 points, soin 22, 0x4ad88a) : garde 7 à 12 m à vue, armée de 5 à 16 m, télégraphe 1,0 s (cercle vert 0x6aff9a à liseré sombre 1,6 → 2,6 m), puis 5 dégâts non parables et chaîne de 2,0 s au point verrouillé (rayon 2,6 m, vitesse d’éloignement annulée, le dash ne la rompt pas, sa mort la rompt), récupération 0,8 s, recharge 3,0 à 3,8 s ; forcée en 1-08 LE VENTRE, 2-06 LE PÉAGE, 3-07 LE MARTEAU, 5-07 LE TRÔNE VIDE. Toutes deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16), télégraphes au sol transmis à l’invité par le champ tg. BELVÉDÈRE SUR PILOTIS, 30e disposition (sept blocs solides : tour de guet 2,3 m, promenade haute 1,1 m, retour sur pilotis 1,1 m, degrés 0,72 m et 0,36 m, deux couverts 0,95 m) sur 1-08 LE VENTRE et 2-03 COFFRE-FORT 02. Aucun chiffre existant touché. Trame 6-06 HAUTE, une passe : 11,2 ms de médiane / 16,7 ms de p95 (médiane sous le budget de 13 ms, p95 au-dessus) — non-régression du contenu, pas un gain (la 6-06 n’est pas touchée). Captures v163-a (LE PIVOT en 2-03) et v163-b (L’ENTRAVE en 1-08). Compteurs : 80 espèces, 30 dispositions, 88 boss, musée 18/18.',
    extra:
      'v1.63 v163 pivot le pivot entrave l’entrave belvédère sur pilotis belvedere 30e disposition 80 espèces 78 → 80 79e 80e 46 pv 50 pv 4,2 m/s 3,6 m/s 480 points 500 points 0xc05ad8 0x4ad88a 1,0 s 0,9 s télégraphe cercle magenta 0xe060ff cercle vert 0x6aff9a 1,7 à 2,9 m 1,6 à 2,6 m 2,9 m 2,6 m 1,3 m 6 dégâts 5 dégâts échange de place 2,0 s chaîne enchaîné dash 0,8 s 2,6 à 3,4 s 3,0 à 3,8 s 2-03 coffre-fort 02 3-03 le creuset 4-03 le lac noir 7-05 la salle des serrures 1-08 le ventre 2-06 le péage 3-07 le marteau 5-07 le trône vide survie vague 12 vague 15 vague 16 tg coop tour 2,3 m promenade 1,1 m retour sur pilotis degrés 0,72 m 0,36 m couverts 0,95 m sept blocs 30 dispositions 88 boss musée 18/18 6-06 haute 11,2 ms 16,7 ms 27,6 ms 35,5 ms 250 appels 98 300 triangles 53 programmes 8 lumières 13 ms non-régression pas un gain design-v163 render-perf-v163-table v163-a v163-b',
  },
  {
    id: 'lecture-v163',
    meta: 'SECTION 01 · LE JEU · v1.63',
    title:
      'LECTURE v1.63 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : LE PIVOT (79e ESPÈCE, 2-03 COFFRE-FORT 02, 3-03 LE CREUSET, 4-03 LE LAC NOIR, 7-05 LA SALLE DES SERRURES ; 46 PV, 4,2 m/s, TÉLÉGRAPHE 1,0 s, CERCLE MAGENTA 0xe060ff DE 1,7 À 2,9 m, 6 DÉGÂTS NON PARABLES ET ÉCHANGE DE PLACE, INVULNÉRABILITÉ 0,5 s, RÉCUPÉRATION 0,8 s, RECHARGE 2,6 À 3,4 s), L’ENTRAVE (80e ESPÈCE, 1-08 LE VENTRE, 2-06 LE PÉAGE, 3-07 LE MARTEAU, 5-07 LE TRÔNE VIDE ; 50 PV, 3,6 m/s, TÉLÉGRAPHE 1,0 s, CERCLE VERT 0x6aff9a DE 1,6 À 2,6 m, 5 DÉGÂTS NON PARABLES ET CHAÎNE DE 2,0 s AU POINT VERROUILLÉ DANS 2,6 m), BELVÉDÈRE SUR PILOTIS (30e DISPOSITION, 7 BLOCS SOLIDES, 1-08 ET 2-03), TRAME 6-06 HAUTE (11,2 ms / 16,7 ms CONTRE 27,6 / 35,5 ms ; NON-RÉGRESSION DU CONTENU, PAS UN GAIN, UNE SEULE PASSE)',
    rank: 'LECTURE V1.63 PIVOT LE PIVOT ENTRAVE L’ENTRAVE BELVÉDÈRE SUR PILOTIS 80 ESPÈCES 30 DISPOSITIONS 88 BOSS MUSÉE 18/18 BUDGET 13 MS VERDICT',
    sub: 'CE QUI CHANGE : LE PIVOT, 79e espèce (46 PV, 4,2 m/s, rayon 0,56, 480 points, soin 20, 0xc05ad8), garde 8 à 13 m à vue, armé de 5 à 18 m, télégraphe 1,0 s (cercle magenta 0xe060ff à liseré sombre de 1,7 à 2,9 m verrouillé sur le joueur + anneau 1,3 m à ses pieds), puis si le joueur est dans le cercle (≤ 2,9 m, |Δy| < 2,6 m) : 6 dégâts non parables et échange de place (le joueur à la place du PIVOT, le PIVOT à la place du joueur, joueur invulnérable 0,5 s), attaque 0,45 s, récupération 0,8 s, recharge 2,6 à 3,4 s ; forcé en 2-03 COFFRE-FORT 02, 3-03 LE CREUSET, 4-03 LE LAC NOIR, 7-05 LA SALLE DES SERRURES. L’ENTRAVE, 80e espèce (50 PV, 3,6 m/s, rayon 0,62, 500 points, soin 22, 0x4ad88a), garde 7 à 12 m, armée de 5 à 16 m, télégraphe 1,0 s (cercle vert 0x6aff9a de 1,6 à 2,6 m), puis si le joueur est dans le cercle (≤ 2,6 m, |Δy| < 2,6 m) : 5 dégâts non parables et chaîne de 2,0 s au point verrouillé (rayon 2,6 m, vitesse d’éloignement annulée, rappel au-delà de 2,6 m hors dash, le dash ne la rompt pas, sa mort la rompt), attaque 0,6 s, récupération 0,8 s, recharge 3,0 à 3,8 s ; forcée en 1-08 LE VENTRE, 2-06 LE PÉAGE, 3-07 LE MARTEAU, 5-07 LE TRÔNE VIDE. Toutes deux en Survie dès la vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16), onzième emplacement imposé (p.x + 7 pour LE PIVOT, p.x − 7 pour L’ENTRAVE, z = −5,5). BELVÉDÈRE SUR PILOTIS, 30e disposition (GAME_LAYOUT_COUNT = 30) en 1-08 LE VENTRE et 2-03 COFFRE-FORT 02 : tour 2,3 m, promenade 1,1 m, retour sur pilotis 1,1 m, degrés 0,72 m et 0,36 m, deux couverts 0,95 m ; sept blocs solides. TRAME 6-06 HAUTE (une passe) : 11,2 ms de médiane / 16,7 ms de p95 contre 27,6 / 35,5 ms en v1.62, 250 appels, 98 300 triangles, 53 programmes, 8 lumières ; médiane sous le budget de 13 ms, p95 au-dessus ; salle non touchée, non-régression du contenu, pas un gain. CORRECTIONS : |Δy| de L’ENTRAVE 2,6 m (et non 2,4 m), onzième emplacement imposé pour LE PIVOT et L’ENTRAVE, légendes v163-a et v163-b réécrites d’après les images. NON REJOUÉ ICI : coop à deux pages, Survie au-delà de la vague 12, traversée jouée à la main, une seule mesure de trame.',
    extra:
      'lecture v1.63 lecture-v163 v163 pivot le pivot entrave l’entrave belvedere belvédère sur pilotis 79e 80e 78 → 80 46 pv 50 pv 4,2 m/s 3,6 m/s 0xc05ad8 0x4ad88a 480 points 500 points soin 20 soin 22 8 a 13 m 7 a 12 m 5 a 18 m 5 a 16 m 1,0 s 0xe060ff 0x6aff9a 1,3 m 1,7 a 2,9 m 1,6 a 2,6 m 2,9 m 2,6 m 2,6 m |Δy| 2,6 m 6 degats 5 degats non parables echange de place 0,5 s 0,32 s 2,0 s chaine enchainé dash 0,6 s 0,45 s 0,8 s 2,6 a 3,4 s 3,0 a 3,8 s 2-03 coffre-fort 02 3-03 le creuset 4-03 le lac noir 7-05 la salle des serrures 1-08 le ventre 2-06 le peage 3-07 le marteau 5-07 le trone vide survie vague 12 vague 15 vague 16 plafond tg coop onzieme emplacement 11e p.x + 7 p.x − 7 tour 2,3 m 2,4 x 2,3 x 2,4 promenade 1,1 m retour sur pilotis degres 0,72 m 0,36 m couverts 0,95 m sept blocs 30 dispositions game_layout_count 80 especes 88 boss musee 18/18 6-06 haute 11,2 ms 16,7 ms 27,6 ms 35,5 ms 12,0 ms 16,0 ms 250 appels 98 300 triangles 53 programmes 8 lumieres 13 ms non-regression salle non touchee pas un gain une seule passe ecart non attribue legende v163-a v163-b non verifie non rejoue coop a deux pages survie vague 12 traversee a la main signal |Δy| corrige 2,4 m 11e emplacement',
  },
  {
    id: 'v162',
    meta: 'SECTION 01 · LE JEU · v1.62',
    title:
      'V1.62 — 18e GARDIEN DE SALLE LE FOURCHEUR EN 1-06 LES FOURCHES (LE PRÉLUDE, 285 PV, TYPE ZONE, FOURCHE 1,0 s / 13 DÉGÂTS, POINTE 0,95 s / 12 DÉGÂTS, RÉCUPÉRATION 1,4 s À ×1,5, SOIN +40 PV, CODE COOP 18) ET 8e TYPE DE DANGER DALLES À POINTES (1-05 FONDERIE 09, 2-05 ARCHIVES FROIDES, 5-07 LE TRÔNE VIDE ; RAYON 1,9 m, DÉCLENCHEMENT 2,6 m, 1,0 s / 0,8 s / 1,2 s, 7 DÉGÂTS TOUTES LES 0,4 s, ÉTEINT EN BAS) — 18 GARDIENS, 8 DANGERS, 70 BOSS DE NIVEAU, 88 BOSS, 78 ESPÈCES, 29 DISPOSITIONS, 70 NIVEAUX, MUSÉE 18/18',
    rank: 'V1.62 FOURCHEUR LE FOURCHEUR DALLES À POINTES 18 GARDIENS 8 DANGERS 88 BOSS MUSÉE 18/18',
    sub: 'Lot de contenu seul. LE FOURCHEUR, 18e gardien de salle (17 → 18), en 1-06 LES FOURCHES (LE PRÉLUDE) : 285 PV, type zone, 1 500 points, soin +40 PV, code coop 18, herse commune, musée 18/18 ; il garde 8 à 13 m à 1,43 m/s (CFG.salle.speed × 0,55) ; FOURCHE : télégraphe 1,0 s, deux branches en V à ±0,42 rad autour de l’axe verrouillé, 14 m sur 2,2 m chacune (demi-largeur 1,1 m), cercles rouges 0xff5a6a à liseré sombre de 1,3 m, quatre par branche à 2 / 6 / 10 / 14 m (seuls ceux posés sur le sol de la salle sont dessinés, huit au plus, six mesurés en 1-06), 13 dégâts non parables, un seul coup ; POINTE : télégraphe 0,95 s, un cercle rouge 0xff5a6a de 2,8 m verrouillé sur la position du joueur (borné à 14 m), 12 dégâts non parables dans le cercle ; état attack 0,45 s, récupération 1,4 s (dégâts ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m), recharge 1,6 à 2,2 s ; télégraphes transmis à l’invité par le champ tg ; hors pool de Survie comme les 17 autres gardiens. DALLES À POINTES, 8e type de danger de salle (7 → 8), type « pointes » dans level.ts : rayon 1,9 m, déclenchement quand le joueur passe à 2,6 m ou moins (|y| < 1,5), télégraphe 1,0 s (anneau rouge clignotant qui grandit de 0,45 à 1 × le rayon), actif 0,8 s (neuf piquets de fer sortis, zone de 1,9 m, 7 dégâts toutes les 0,4 s comme les autres dangers), repos 1,2 s ; blesse en HAUT et en MOYEN, éteinte en BAS (hazardZones renvoie []) ; trois niveaux seulement : 1-05 FONDERIE 09, 2-05 ARCHIVES FROIDES, 5-07 LE TRÔNE VIDE ; HAZARD_BY_CHAPTER reste à sept types, aucun danger existant modifié. Traversée de 1-06 LES FOURCHES par script (LE FOURCHEUR tué 285 → 0, 9 ennemis tués, drapeaux du puzzle forcés, marche à 7,5 m/s) : sortie atteinte à z = −38,63, levelCompleteTimer 1,58, pendingComplete { level: 5, kills: 9, total: 9 }. Trame 6-06 HAUTE (1 passe, graine 20261227, g.begin(55), point de contrôle (4824 ; 9), 140 pas vers z = −10 puis 100 pas sur place, profile(24, 6)) : 27,6 ms / 35,5 ms contre 12,0 / 16,0 en v1.61, 269 appels, 149 768 triangles, 56 programmes, 8 lumières, 12 vivants au départ, 10 à la fin ; médiane ET p95 au-dessus du budget de 13 ms, PLUS HAUTE que la v1.61, PAS UN GAIN, salle non touchée (aucune dalle à pointes en 6-06), écart non attribué au code. Compteurs : 18 gardiens, 8 dangers, 70 niveaux, 70 boss de niveau, 88 boss, 78 espèces, 29 dispositions, 57 crânes, 10 ambiances, musée 18/18, version 1.62.0. Captures v162-a (LE FOURCHEUR en 1-06 LES FOURCHES) et v162-b (la dalle à pointes en 5-07 LE TRÔNE VIDE).',
    extra:
      'v1.62 v162 fourcheur le fourcheur 18e gardien gardien de salle 1-06 les fourches le prelude 285 pv zone fourche pointe 1,0 s 0,95 s 0,42 rad 14 m 2,2 m 1,1 m 1,3 m 2,8 m 13 degats 12 degats 1,4 s 1,5 x1,5 1,6 a 2,2 s anneau dore 0xffe08a 0xff5a6a +40 pv 1500 points code coop 18 tg musee 18/18 dalles a pointes dalle a pointes pointes 8e danger 8e type de danger 7 a 8 rayon 1,9 m declenchement 2,6 m 1,0 s 0,8 s 1,2 s 7 degats 0,4 s piquets de fer 1-05 fonderie 09 2-05 archives froides 5-07 le trone vide 18 gardiens 8 dangers 88 boss 70 boss de niveau 78 especes 29 dispositions 70 niveaux 57 cranes 10 ambiances survie hors pool 6-06 haute 27,6 ms 35,5 ms 12,0 ms 16,0 ms 269 appels 149 768 triangles 56 programmes 8 lumieres 13 ms pas un gain salle non touchee design-v162 render-perf-v162-table v162-a v162-b lecture v1.62 lecture-v162',
  },
  {
    id: 'lecture-v162',
    meta: 'SECTION 01 · LE JEU · v1.62',
    title:
      'LECTURE v1.62 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : LE FOURCHEUR (18e GARDIEN, 1-06 LES FOURCHES, 285 PV, FOURCHE 1,0 s / 13 DÉGÂTS, POINTE 0,95 s / 12 DÉGÂTS, RÉCUPÉRATION 1,4 s À ×1,5, SOIN +40 PV, CODE COOP 18), DALLES À POINTES (8e TYPE DE DANGER, 1-05 FONDERIE 09, 2-05 ARCHIVES FROIDES, 5-07 LE TRÔNE VIDE ; RAYON 1,9 m, 2,6 m, 1,0 s / 0,8 s / 1,2 s, 7 DÉGÂTS TOUTES LES 0,4 s), TRAME 6-06 HAUTE SANS GAIN (27,6 ms / 35,5 ms, BUDGET DE 13 ms NON TENU, SALLE NON TOUCHÉE)',
    rank: 'LECTURE V1.62 FOURCHEUR LE FOURCHEUR DALLES À POINTES 18 GARDIENS 8 DANGERS 88 BOSS MUSÉE 18/18 BUDGET 13 MS VERDICT',
    sub: 'CE QUI CHANGE : LE FOURCHEUR, 18e gardien de salle (17 → 18), en 1-06 LES FOURCHES (LE PRÉLUDE, niveau 5) : 285 PV, type zone, 1 500 points, soin +40 PV, code coop 18, herse commune, musée 18/18 ; il garde 8 à 13 m à 1,43 m/s (CFG.salle.speed × 0,55) ; FOURCHE : télégraphe 1,0 s, deux branches à ±0,42 rad autour de l’axe verrouillé, 14 m sur 2,2 m chacune (demi-largeur 1,1 m), cercles rouges 0xff5a6a à liseré sombre de 1,3 m, quatre par branche à 2 / 6 / 10 / 14 m (huit au plus, ceux hors du sol ignorés), 13 dégâts non parables, un seul coup ; POINTE : télégraphe 0,95 s, un cercle rouge 0xff5a6a de 2,8 m verrouillé sur la position du joueur (borné à 14 m), 12 dégâts non parables ; état attack 0,45 s, récupération 1,4 s (dégâts ×1,5, anneau doré 0xffe08a de 1,5 à 2,5 m, sans liseré sombre), recharge 1,6 à 2,2 s ; hors pool de Survie comme les 17 autres gardiens. DALLES À POINTES, 8e type de danger de salle (7 → 8), type « pointes » dans level.ts : rayon 1,9 m, déclenchement quand le joueur passe à 2,6 m ou moins (|y| < 1,5), télégraphe 1,0 s (anneau rouge 0xff4a5a clignotant qui grandit de 0,45 à 1 × le rayon), actif 0,8 s (neuf piquets d’acier à pointe 0xffe0e0, zone de 1,9 m, 7 dégâts toutes les 0,4 s comme les autres dangers), repos 1,2 s ; blesse en HAUT et en MOYEN, éteinte en BAS (hazardZones renvoie []) ; trois niveaux seulement : 1-05 FONDERIE 09, 2-05 ARCHIVES FROIDES, 5-07 LE TRÔNE VIDE ; HAZARD_BY_CHAPTER reste à sept types, aucun danger existant modifié. CE QUI EST VÉRIFIÉ PAR LECTURE : bossData.ts, enemies.ts, level.ts, levels.ts, game.ts, version.ts ; aucun chiffre faux dans l’annonce du chat jeu. CORRECTIONS : légendes v162-a et v162-b réécrites d’après les images (bloc rouge lumineux et lampe jaune pâle au mur gauche, quatre cercles visibles ; enseigne « LE TRÔNE VIDE » en lettres claires, non en miroir, en partie masquée par l’anneau jaune suspendu), coquille « 1,05 FONDERIE 09 » corrigée en « 1-05 FONDERIE 09 », anneau de récupération sans 6e champ tg, dalle = anneau 0xff4a5a sur plaque sombre (pas un disque plein). TRAME 6-06 HAUTE (1 passe) : 27,6 ms / 35,5 ms contre 12,0 / 16,0 en v1.61, 269 appels, 149 768 triangles, 56 programmes, 8 lumières, 12 vivants au départ, 10 à la fin ; non-régression du contenu (la 6-06 n’est pas touchée), PAS un gain, budget de 13 ms NON tenu (médiane et p95 au-dessus), écart non attribué au code. Compteurs : 18 gardiens, 8 dangers, 70 niveaux, 70 boss de niveau, 88 boss, 78 espèces, 29 dispositions, 57 crânes, 10 ambiances, musée 18/18, version 1.62.0. NON VÉRIFIÉ : pas de partie jouée à la main, relevés en jeu du chat jeu non rejoués, trame non rejouée, coop à deux machines non testée, salles 1-06, 1-05, 2-05 et 5-07 non profilées.',
    extra:
      'lecture v1.62 lecture-v162 v162 fourcheur le fourcheur dalles a pointes dalle a pointes pointes 8e type de danger 18 gardiens 8 dangers 88 boss musee 18/18 285 pv 1-06 les fourches le prelude 1500 points +40 pv code coop 18 1,43 m/s 8 a 13 m 1,0 s 0,95 s 0,42 rad 14 m 2,2 m 1,1 m 1,3 m 2,8 m 13 degats 12 degats 0,45 s 1,4 s 1,6 a 2,2 s 1,5 x1,5 0xff5a6a 0xffe08a 0xff4a5a 0xffe0e0 1,9 m 2,6 m 0,8 s 1,2 s 7 degats 0,4 s neuf piquets 1-05 fonderie 09 2-05 archives froides 5-07 le trone vide 78 especes 29 dispositions 70 niveaux 57 cranes 10 ambiances trame 6-06 haute 27,6 ms 35,5 ms 12,0 ms 16,0 ms 269 appels 149 768 triangles 56 programmes 8 lumieres 13 ms non-regression salle non touchee pas un gain budget non tenu ecart non attribue au code legende v162-a v162-b 1,05 coquille aucun chiffre faux non verifie',
  },
  {
    id: 'v161',
    meta: 'SECTION 01 · LE JEU · v1.61',
    title: 'V1.61 — DEUX ESPÈCES NEUVES (76 → 78 : LE RODEUR EN 2-02 SALLE DES COMPTES, 2-04 LE GRAND LIVRE, 2-05 ARCHIVES FROIDES, 2-06 LE PÉAGE, 40 PV, INVISIBLE EN APPROCHE, CERCLE VIOLET DE 1,6 À 2,8 m, TÉLÉGRAPHE 1,0 s, 14 DÉGÂTS ; LE PHARE EN 7-02 LES PASSAGES, 7-04 LE PONT DE LAMES, 7-07 LA FORGE DES PORTES, 7-09 LE GRAND PASSAGE, 46 PV, CINQ CERCLES CYAN, TÉLÉGRAPHE 1,0 s, RAYON CONTINU DE 16 m PENDANT 2,2 s, 6 DÉGÂTS TOUTES LES 0,7 s, 18 AU PLUS) ET 29e DISPOSITION REMPARTS CROISÉS EN 3-05 LA COULÉE ET 3-07 LE MARTEAU — 78 ESPÈCES, 29 DISPOSITIONS, 70 NIVEAUX, 70 BOSS DE NIVEAU, 17 GARDIENS, 87 BOSS, 57 CRÂNES, 10 AMBIANCES, MUSÉE 17/17',
    rank: 'V1.61 RODEUR PHARE REMPARTS CROISÉS 78 ESPÈCES 29 DISPOSITIONS 87 BOSS MUSÉE 17/17',
    sub: 'Lot de contenu seul. LE RODEUR, embuscade de LE COFFRE (2-02 SALLE DES COMPTES, 2-04 LE GRAND LIVRE, 2-05 ARCHIVES FROIDES, 2-06 LE PÉAGE) : 40 PV, 3,6 m/s, rayon 0,55, hauteur 1,95, couleur 0x7a68c8, cadavre 0x2e2650, 22 PV rendus, 540 points ; invisible à l’apparition et en traque, anneau violet 0x6a5cc8 de 0,55 m à ses pieds ; garde 4 à 8 m, attaque armée sous 9 m ; télégraphe 1,0 s (cercle violet 0x9a8cff à liseré sombre, rayon 1,6 → 2,8 m au point verrouillé), puis jusqu’à 14 dégâts non parables au centre et 4 au bord ; état attack 0,45 s, récupération visible 0,7 s, recharge 2,4 à 3,2 s. LE PHARE, projecteur de LA PORTE DE CUIVRE (7-02 LES PASSAGES, 7-04 LE PONT DE LAMES, 7-07 LA FORGE DES PORTES, 7-09 LE GRAND PASSAGE) : 46 PV, 2,4 m/s, rayon 0,60, hauteur 2,25, couleur 0x38c8d8, cadavre 0x144a52, 22 PV rendus, 570 points ; garde 8 à 14 m, attaque armée de 4 à 16 m à vue ; télégraphe 1,0 s (cinq cercles cyan 0x38d8e8 à liseré sombre, rayon 0,9 m, centrés à 2,5 / 5,5 / 8,5 / 11,5 / 14,5 m sur l’axe verrouillé, la visée suit 0,6 s puis se fige), puis rayon continu de 16 m pendant 2,2 s : 6 dégâts non parables toutes les 0,7 s (et non 0,5 s : images d’invulnérabilité du joueur 0,6 s) à moins de 0,75 m de l’axe et avant le mur, trois touches au plus, 18 dégâts, arrêté par un mur ; récupération 0,8 s, recharge 3,2 à 4,0 s. Tous deux imposés en dur (V161_FORCED, dixième emplacement à (p.x − 5,5 ; −5,5)), pool des chapitres 2 et 7 dès le palier 2, Survie vague 12 (1 jusqu’à 15, 2 dès 16), coop par le champ tg (hidden non transmis à l’invité). DISPOSITION (28 → 29) : REMPARTS CROISÉS, en 3-05 LA COULÉE et 3-07 LE MARTEAU seulement : rempart bas 0,95 m à deux degrés à gauche, rempart haut 1,60 m à trois degrés à droite, mur central 4,2 × 2,4 × 0,8 m, deux couverts de 0,95 m, dix blocs solides (layoutBlocks). ERRATA v1.60 : commentaire bossData.ts reformulé, index 3 = chapitre 4 L’ABÎME, niveau 36 = 4-07 LE SILENCE. Aucun chiffre existant touché.',
    extra:
      'v1.61 v161 rodeur le rodeur phare le phare remparts croises remparts croisés 2-02 salle des comptes 2-04 le grand livre 2-05 archives froides 2-06 le peage 7-02 les passages 7-04 le pont de lames 7-07 la forge des portes 7-09 le grand passage 3-05 la coulee 3-07 le marteau 40 pv 46 pv 3,6 m/s 2,4 m/s 0x7a68c8 0x38c8d8 0x6a5cc8 0x9a8cff 0x38d8e8 1,0 s 0,7 s 0,45 s 0,8 s 2,2 s 0,75 m 2,8 m 14 degats 18 degats 16 m invisible embuscade rayon continu 29 dispositions 78 especes 87 boss musee 17/17 survie vague 12 tg coop hidden design-v161 render-perf-v161-table lecture v1.61 lecture-v161',
  },
  {
    id: 'lecture-v161',
    meta: 'SECTION 01 · LE JEU · v1.61',
    title: 'LECTURE v1.61 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : LE RODEUR, LE PHARE, REMPARTS CROISÉS, TRAME 6-06 HAUTE PLUS HAUTE QUE LA v1.60 (PAS UN GAIN, BUDGET 13 ms)',
    rank: 'LECTURE V1.61 RODEUR PHARE REMPARTS CROISÉS PAS UN GAIN BUDGET 13 MS VERDICT',
    sub: 'CE QUI CHANGE : LE RODEUR en 2-02 SALLE DES COMPTES, 2-04 LE GRAND LIVRE, 2-05 ARCHIVES FROIDES, 2-06 LE PÉAGE (40 PV, 3,6 m/s, rayon 0,55, couleur 0x7a68c8, 540 points ; invisible à l’apparition et en traque, anneau violet 0x6a5cc8 de 0,55 m aux pieds ; garde 4 à 8 m, armé sous 9 m ; télégraphe 1,0 s, cercle violet 0x9a8cff de 1,6 à 2,8 m verrouillé sur le joueur ; jusqu’à 14 dégâts non parables au centre et 4 au bord ; frappe 0,45 s, récupération visible 0,7 s, recharge 2,4 à 3,2 s ; visible 0,7 s au début de la traque) et LE PHARE en 7-02 LES PASSAGES, 7-04 LE PONT DE LAMES, 7-07 LA FORGE DES PORTES, 7-09 LE GRAND PASSAGE (46 PV, 2,4 m/s, rayon 0,60, couleur 0x38c8d8, 570 points ; garde 8 à 14 m, armé de 4 à 16 m à vue ; télégraphe 1,0 s, cinq cercles cyan 0x38d8e8 de 0,9 m à 2,5 / 5,5 / 8,5 / 11,5 / 14,5 m, la visée suit 0,6 s puis se fige ; rayon continu de 16 m pendant 2,2 s, 6 dégâts non parables toutes les 0,7 s, demi-largeur 0,75 m (test |perp| < 0,75 + 0,02 m, soit 0,77 m de l’axe), trois touches au plus, 18 dégâts, arrêté par un mur ; récupération 0,8 s, recharge 3,2 à 4,0 s). REMPARTS CROISÉS, 29e disposition, en 3-05 LA COULÉE et 3-07 LE MARTEAU seulement : rempart bas 0,95 m à deux degrés à gauche, rempart haut 1,60 m à trois degrés à droite, mur central 4,2 × 2,4 × 0,8 m, deux couverts de 0,95 m, dix blocs solides. CE QUI EST VÉRIFIÉ PAR LECTURE : enemies.ts, enemyRoster.ts, level.ts, levels.ts, bossData.ts, enemyModels.ts, enemySprites.ts, renderData.ts, player.ts, game.ts, version.ts. AUCUN CHIFFRE FAUX : précisions sur la bande de 0,75 m (demi-largeur) et sur les 0,7 premières secondes de traque du RODEUR. LÉGENDES v161-a ET v161-b RÉÉCRITES D’APRÈS LES IMAGES (panneau sombre à bord clair ; PHARE sans lames horizontales, lentille carrée cyan-blanc dans un cadre orange, corps rouge-orange, anneau jaune pâle et disque rouge-orange ; enseigne LA COULÉE au-dessus de la porte éclairée jaune-vert en 3-05). TRAME 6-06 HAUTE (1 passe) : 12,0 ms / 16,0 ms contre 7,2 / 8,8 en v1.60, 234 appels, 106 236 triangles, 52 programmes, 8 lumières, 12 vivants au départ, 10 à la fin ; médiane sous le budget de 13 ms, p95 au-dessus, PLUS HAUTE que la v1.60, PAS UN GAIN, salle non touchée, écart non attribué au code. Compteurs : 78 espèces, 29 dispositions, 70 niveaux, 70 boss de niveau, 17 gardiens, 87 boss, 57 crânes, 10 ambiances, musée 17/17, version 1.61.0. NON VÉRIFIÉ : relevés en jeu du chat jeu, trame non rejouée, pas de partie jouée à la main, coop à deux machines.',
    extra:
      'lecture v1.61 lecture-v161 v161 rodeur le rodeur phare le phare remparts croisés remparts croises 29e disposition 3-05 la coulée 3-07 le marteau 2-02 salle des comptes 7-02 les passages 40 pv 46 pv 3,6 m/s 2,4 m/s 0x7a68c8 0x38c8d8 0x6a5cc8 0x9a8cff 0x38d8e8 1,0 s 0,7 s 0,45 s 0,8 s 2,2 s 0,75 m 0,77 m 0,02 m 2,8 m 14 dégâts 18 dégâts 6 dégâts 16 m dix blocs 78 espèces 29 dispositions 87 boss trame 6-06 haute 12,0 ms 16,0 ms 7,2 ms 8,8 ms 234 appels 106 236 triangles 52 programmes 8 lumières pas un gain salle non touchée écart non attribué au code 13 ms légende v161-a v161-b aucun chiffre faux non vérifié',
  },
  {
    id: 'v160',
    meta: 'SECTION 01 · LE JEU · v1.60',
    title: 'V1.60 — DEUX ESPÈCES NEUVES (74 → 76 : LE MORTIER EN 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-06 SANS FOND, 4-09 LA DERNIÈRE PORTE, 44 PV, OBUS EN CLOCHE PAR-DESSUS LE COUVERT, TÉLÉGRAPHE 1,05 s, 16 DÉGÂTS ; LE CHANTRE EN 5-02 LES COLONNES, 5-04 LA NEF BLANCHE, 5-07 LE TRÔNE VIDE, 5-08 LES MARCHES D’OR, 42 PV, RENFORT 24 POINTS PENDANT 6,0 s SUR QUATRE ALLIÉS, TÉLÉGRAPHE 1,0 s) ET 17e GARDIEN DE SALLE LE NOYEUR EN 4-07 LE SILENCE (L’ABÎME, 325 PV, ZONE, MARÉE, BOURBIER, CRUE À 50 % PUIS NOYADE, SOIN +40 PV, COOP 17) — 76 ESPÈCES, 28 DISPOSITIONS, 70 NIVEAUX, 70 BOSS DE NIVEAU, 17 GARDIENS, 87 BOSS, 57 CRÂNES, 10 AMBIANCES, MUSÉE 17/17',
    rank: 'V1.60 MORTIER CHANTRE NOYEUR 17e GARDIEN 76 ESPÈCES 87 BOSS MUSÉE 17/17',
    sub: 'Lot de contenu seul. LE MORTIER, artillerie de L’ABÎME (4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-06 SANS FOND, 4-09 LA DERNIÈRE PORTE) : 44 PV, 2,6 m/s, rayon 0,68, hauteur 2,2, couleur 0xc87830, cadavre 0x5a3214, 22 PV rendus, 550 points ; garde 10 à 18 m, aucune ligne de vue nécessaire, attaque armée dès 6 à 24 m ; télégraphe 1,05 s (cercle ambre 0xffb040 à liseré sombre 0xffe08a, rayon 1,6 → 2,8 m au point verrouillé), puis obus en cloche de 0,75 s sur le cercle : 16 dégâts au centre, 16 × (0,65 + 0,35 × (1 − d/2,8)), non parables, une fois ; état attack 0,9 s, recharge 3,0 à 3,8 s. LE CHANTRE, soutien du PANTHÉON (5-02 LES COLONNES, 5-04 LA NEF BLANCHE, 5-07 LE TRÔNE VIDE, 5-08 LES MARCHES D’OR) : 42 PV, 3,0 m/s, rayon 0,62, hauteur 2,15, couleur 0xe0c060, cadavre 0x5c4a1c, 22 PV rendus, 560 points ; garde 9 à 15 m, ne frappe pas ; télégraphe 1,0 s (cercle doré 0xffe070 à liseré sombre, rayon 2,0 → 7,0 m), puis RENFORT de 24 points pendant 6,0 s à quatre alliés vivants au plus dans 7,0 m (anneau doré à leurs pieds, absorbe les dégâts avant les PV) ; état attack 0,4 s, recharge 4,0 à 5,0 s. Tous deux imposés en dur (V160_FORCED, 9e emplacement à (p.x + 5,5 ; −5,5)), pool du chapitre dès le palier 2, Survie vague 12 (1 jusqu’à 15, 2 dès 16), coop par le champ tg. GARDIEN : LE NOYEUR, 17e boss de salle, 4-07 LE SILENCE, chapitre L’ABÎME, 325 PV, type zone, catégories zone et contrôle, soin +40 PV, 1 500 points ; MARÉE (télégraphe 0,95 s, quatre cercles 2,4 / 4,6 / 6,8 / 9,0 m, onde de 2,4 à 9,0 m en 1,0 s à 6,6 m/s, 12 dégâts au passage du front), BOURBIER (télégraphe 1,0 s, quatre cercles de 1,9 m, 11 dégâts), CRUE à 50 % des PV ou moins (télégraphe 1,0 s, cercle 1,4 → 9,0 m) qui ouvre la phase 2 : NOYADE (télégraphe 1,05 s, cercle de 3,4 m, 15 dégâts) et recharge 1,3 à 1,8 s au lieu de 1,6 à 2,2 s ; récupération 1,4 s, dégâts ×1,5 pendant la récupération. Musée 17/17. Aucun chiffre existant touché.',
    extra:
      'v1.60 v160 mortier le mortier chantre le chantre noyeur le noyeur 17e gardien gardien de salle 4-02 les fosses 4-03 le lac noir 4-06 sans fond 4-09 la derniere porte 5-02 les colonnes 5-04 la nef blanche 5-07 le trone vide 5-08 les marches d or 4-07 le silence 44 pv 42 pv 325 pv 2,6 m/s 3,0 m/s 0xc87830 0xe0c060 0xffb040 0xffe070 1,05 s 1,0 s 0,75 s 0,9 s 0,4 s 0,95 s 2,8 m 7,0 m 24 points 6,0 s renfort 16 degats 12 degats 11 degats 15 degats maree bourbier crue noyade phase 2 76 especes 28 dispositions 87 boss musee 17/17 survie vague 12 tg coop design-v160 render-perf-v160-table lecture v1.60 lecture-v160',
  },
  {
    id: 'lecture-v160',
    meta: 'SECTION 01 · LE JEU · v1.60',
    title: 'LECTURE v1.60 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : LE MORTIER ET LE CHANTRE ATTAQUE PAR ATTAQUE, LE NOYEUR PHASE PAR PHASE, TRAME 6-06 HAUTE (NON-RÉGRESSION, BUDGET 13 ms)',
    rank: 'LECTURE V1.60 MORTIER CHANTRE NOYEUR 17e GARDIEN NON-RÉGRESSION BUDGET 13 MS VERDICT',
    sub: 'CE QUI CHANGE : LE MORTIER en 4-02 LES FOSSES, 4-03 LE LAC NOIR, 4-06 SANS FOND, 4-09 LA DERNIÈRE PORTE (44 PV, 2,6 m/s, garde 10 à 18 m sans ligne de vue, armée dès 6 à 24 m, télégraphe 1,05 s, cercle ambre 0xffb040 de 1,6 à 2,8 m sur la position verrouillée, obus en cloche 0,75 s, 16 dégâts au centre dégressifs 16 × (0,65 + 0,35 × (1 − d/2,8)), 0,9 s puis recharge 3,0 à 3,8 s) et LE CHANTRE en 5-02 LES COLONNES, 5-04 LA NEF BLANCHE, 5-07 LE TRÔNE VIDE, 5-08 LES MARCHES D’OR (42 PV, 3,0 m/s, garde 9 à 15 m, ne frappe pas, télégraphe 1,0 s, cercle doré 0xffe070 de 2,0 à 7,0 m, RENFORT 24 points pendant 6,0 s sur 4 alliés dans 7,0 m, anneau doré aux pieds, 0,4 s puis recharge 4,0 à 5,0 s), toutes deux en Survie vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16), pool des chapitres 4 et 5 dès le palier 2, neuvième emplacement à (p.x + 5,5 ; −5,5), coop par le champ tg. LE NOYEUR, 17e gardien de salle en 4-07 LE SILENCE (L’ABÎME, chapitre 4, niveau 36), 325 PV, type zone, code coop 17, MARÉE 0,95 s / 12 dégâts, BOURBIER 1,0 s / 11 dégâts, CRUE à 50 % des PV puis NOYADE 1,05 s / 15 dégâts, récupération 1,4 s à ×1,5, recharge 1,6 à 2,2 s puis 1,3 à 1,8 s, soin +40 PV, musée 17/17. CE QUI EST VÉRIFIÉ PAR LECTURE : enemies.ts, enemyRoster.ts, level.ts, levels.ts, bossData.ts, enemyModels.ts, game.ts, version.ts, gameRoomBosses.ts. ERATUM DU CHAT JEU : 4-07 est en L’ABÎME, chapitre 4 (pas chapitre 3) ; chapter: 3 de bossData.ts est l’index 0..6. LÉGENDES v160-a ET v160-b RÉÉCRITES D’APRÈS LES IMAGES (flamme dorée du CHANTRE et non halo sur un allié ; bande magenta au linteau ; panneau noir à bord rose ; fût droit du MORTIER vu de face). TRAME 6-06 HAUTE (1 passe) : 7,2 ms / 8,8 ms contre 11,4 / 16,0 en v1.59, 250 appels, 99 582 triangles, 53 programmes, 8 lumières, 12 vivants au départ, 11 à la fin, sous le budget de 13 ms, non-régression et pas un gain ; la salle 6-06 n’est pas touchée. Compteurs : 76 espèces, 28 dispositions, 70 niveaux, 70 boss de niveau, 17 gardiens, 87 boss, 57 crânes, 10 ambiances, musée 17/17. NON VÉRIFIÉ : relevés en jeu du chat jeu, trame non rejouée, pas de partie jouée à la main.',
    extra:
      'lecture v1.60 lecture-v160 v160 ce qui change ce qui est verifie ce qui ne l est pas corrections verdict mortier le mortier chantre le chantre noyeur le noyeur 17e gardien 4-02 4-03 4-06 4-09 5-02 5-04 5-07 5-08 4-07 le silence chapitre 4 l abime index 3 niveau 36 44 pv 42 pv 325 pv 2,6 m/s 3,0 m/s garde 10 18 m garde 9 15 m 6 24 m sans ligne de vue cansee 1,05 s 1,0 s 0,75 s 0,9 s 0,4 s 0,95 s 0xffb040 0xffe070 1,6 2,8 m 2,0 7,0 m renfort 24 points 6,0 s 4 allies 7,0 m anneau dore 16 degats degressifs 0,65 0,35 maree 12 degats bourbier 11 degats crue 50 % phase 2 noyade 15 degats 1,4 s x1,5 1,6 2,2 s 1,3 1,8 s soin +40 pv code coop 17 musee 17/17 76 especes 28 dispositions 87 boss 57 cranes 10 ambiances survie vague 12 tg trame 6-06 haute 7,2 ms 8,8 ms 11,4 ms 16,0 ms 250 appels 99 582 triangles 53 programmes 8 lumieres 12 vivants 11 13 ms non-regression pas un gain salle non touchee legende v160-a v160-b flamme doree chapitre 4 et non chapitre 3 non verifie',
  },
  {
    id: 'lecture-v159',
    meta: 'SECTION 01 · LE JEU · v1.59',
    title: 'LECTURE v1.59 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, CORRECTIONS ET VERDICT : LE BOUTOIR ET LA RONDE ATTAQUE PAR ATTAQUE, COULOIR DES MARTYRS BLOC PAR BLOC, TRAME 6-06 HAUTE (NON-RÉGRESSION, BUDGET 13 ms)',
    rank: 'LECTURE V1.59 BOUTOIR RONDE COULOIR DES MARTYRS NON-RÉGRESSION BUDGET 13 MS VERDICT',
    sub: 'CE QUI CHANGE : LE BOUTOIR en 3-03, 3-05, 3-07, 3-08 (52 PV, 3,0 m/s, garde 8 à 14 m, armée dès 5 à 16 m en vue, 0,95 s, six cercles 0xff5a3c de 1,0 à 1,5 m à 2,4 / 5,0 / 7,6 / 10,2 / 12,8 / 15,4 m, charge 19 m/s sur 16 m, 15 dégâts non parables à 1,9 m ou moins, poussée 12, secousse 0,36, récupération 1,0 s, recharge 3,0 à 3,8 s) et LA RONDE en 6-02, 6-04, 6-05, 6-08 (44 PV, 2,9 m/s, garde 9 à 14 m, armée dès 5 à 15 m en vue, trois cercles 0xc9a0ff de 1,4 à 2,4 m sur la position du joueur, 0,95 s chacun, 8 dégâts et secousse 0,12 par cercle, 0,35 s puis recharge 3,0 à 3,8 s), toutes deux en Survie vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et en coop par le champ tg. COULOIR DES MARTYRS, 28e disposition en 5-02 LES COLONNES et 5-06 LA COURONNE : huit blocs solides de marbre (deux murs 0,8 × 1,15 × 0,30 l à x ± 2,2 formant un couloir de 3,6 m, muret 3,2 × 0,95 × 0,8 derrière le couloir à x − 4,0 m, galerie 2,8 × 0,95 × 0,30 l à deux degrés 0,64 et 0,32 m, deux blocs 1,6 × 0,95 × 1,6) ; décor dressV159Layout en collide = false. CE QUI EST VÉRIFIÉ PAR LECTURE : enemies.ts, enemyRoster.ts, level.ts, levels.ts, enemyModels.ts, game.ts, version.ts, gameLayouts.ts. CORRECTIONS AU TEXTE SITE : légendes v159-a et v159-b réécrites d’après les images (un seul anneau jaune, étaux et non pinces, toit vitré et non banderoles, cloche lilas), muret derrière le couloir et non sur le flanc gauche, 5-02 était en COULOIR CENTRAL et 5-06 en SALLE OUVERTE. TRAME 6-06 HAUTE (1 passe) : 11,4 ms / 16,0 ms contre 9,1 / 19,2 en v1.58, 249 appels, 98 620 triangles, 53 programmes, 12 vivants au départ, 10 à la fin, sous le budget de 13 ms, non-régression et pas un gain ; le pool du chapitre 6 reçoit LA RONDE. Compteurs : 74 espèces, 28 dispositions, 70 niveaux, 70 boss de niveau, 16 gardiens, 86 boss, 57 crânes, 10 ambiances, musée 16/16. NON VÉRIFIÉ : relevés en jeu du chat jeu, trame non rejouée, pas de partie jouée à la main.',
    extra:
      'lecture v1.59 lecture-v159 v159 ce qui change ce qui est verifie ce qui ne l est pas corrections verdict boutoir ronde martyrs couloir des martyrs 52 pv 44 pv 3,0 m/s 2,9 m/s garde 8 14 m garde 9 14 m 5 16 m 5 15 m cansee 0,95 s 0xff5a3c 0xc9a0ff 1,0 1,5 m 2,4 5,0 7,6 10,2 12,8 15,4 m 19 m/s 16 m 1,4 s 1,9 m 15 degats 8 degats poussee 12 secousse 0,36 0,12 1,0 s 0,35 s 3,0 3,8 s triple verrou 1,4 2,4 m 5-02 les colonnes 5-06 la couronne 3-03 3-05 3-07 3-08 6-02 6-04 6-05 6-08 martyrs 28e disposition 8 blocs solides marbre 0,8 1,15 0,30 l 3,6 m muret 3,2 0,95 0,8 galerie 2,8 0,95 0,30 l degres 0,64 0,32 m blocs 1,6 0,95 1,6 collide false dressv159layout couloir central salle ouverte gameLayouts 28 74 especes 86 boss 57 cranes 10 ambiances musee 16/16 1.59.0 2026-12-27 trame 6-06 haute 11,4 ms 16,0 ms 9,1 ms 19,2 ms 249 appels 98 620 triangles 53 programmes 12 vivants 10 226 99 788 52 13 ms non-regression pas un gain pool chapitre 6 ronde legende v159-a v159-b un seul anneau jaune etaux toit vitre cloche lilas non verifie',
  },
  {
    id: 'v159',
    meta: 'SECTION 01 · LE JEU · v1.59',
    title: 'V1.59 — DEUX ESPÈCES NEUVES (72 → 74 : LE BOUTOIR EN 3-03 LE CREUSET, 3-05 LA COULÉE, 3-07 LE MARTEAU, 3-08 SCORIES, 52 PV, COULOIR ROUGE 0,95 s, CHARGE 19 m/s SUR 16 m, 15 DÉGÂTS ; LA RONDE EN 6-02 LES GRANDS ROUAGES, 6-04 LE CONVOYEUR CÉLESTE, 6-05 L’HORLOGE MÈRE, 6-08 LA DYNAMO, 44 PV, TROIS CERCLES VIOLETS 0,95 s, 8 DÉGÂTS CHACUN) ET 28e DISPOSITION COULOIR DES MARTYRS (5-02 LES COLONNES, 5-06 LA COURONNE) — 74 ESPÈCES, 28 DISPOSITIONS, 86 BOSS, 16 GARDIENS, MUSÉE 16/16 — TRAME 6-06 HAUTE 11,4 ms / 16,0 ms, NON-RÉGRESSION, BUDGET 13 ms',
    rank: 'V1.59 BOUTOIR RONDE COULOIR DES MARTYRS 74 ESPÈCES 28 DISPOSITIONS 86 BOSS 16 GARDIENS',
    sub: 'Lot de contenu seul. LE BOUTOIR, espèce de charge de LA FOURNAISE (3-03, 3-05, 3-07, 3-08) : 52 PV, 3,0 m/s, garde 8 à 14 m, armement 0,95 s dès 5 à 16 m en vue, couloir rouge 0xff5a3c de six cercles de 1,0 à 1,5 m sur 16 m, charge 19 m/s sur 16 m, 15 dégâts non parables à 1,9 m ou moins, récupération 1,0 s, recharge 3,0 à 3,8 s. LA RONDE, espèce à triple verrou de LA MACHINE-MONDE (6-02, 6-04, 6-05, 6-08) : 44 PV, 2,9 m/s, garde 9 à 14 m, armement dès 5 à 15 m en vue, trois cercles violets 0xc9a0ff de 1,4 à 2,4 m, 0,95 s chacun, 8 dégâts non parables par cercle, 0,35 s puis recharge 3,0 à 3,8 s. Toutes deux en Survie vague 12 (1 jusqu’à la vague 15, 2 dès la vague 16) et en coop par le champ tg. COULOIR DES MARTYRS (martyrs), 28e disposition, en 5-02 LES COLONNES et 5-06 LA COURONNE : huit blocs solides dans layoutBlocks (deux murs 0,8 × 1,15 × 0,30 l formant un couloir de 3,6 m, muret 3,2 × 0,95 × 0,8, galerie 2,8 × 0,95 × 0,30 l à deux degrés 0,64 et 0,32 m, deux blocs 1,6 × 0,95 × 1,6) ; décor dressV159Layout sans collision. Aucun chiffre existant touché. Trame 6-06 HAUTE (1 passe) : 11,4 ms / 16,0 ms contre 9,1 / 19,2 en v1.58, sous le budget de 13 ms, pas un gain. Captures v159-a (3-03 LE CREUSET, LE BOUTOIR) et v159-b (6-02 LES GRANDS ROUAGES, LA RONDE), lecture #lecture-v159, bloc #design-v159, tableau #render-perf-v159-table.',
    extra:
      'v1.59 v159 boutoir le boutoir ronde la ronde martyrs couloir des martyrs 28e disposition 5-02 les colonnes 5-06 la couronne 3-03 le creuset 3-05 la coulee 3-07 le marteau 3-08 scories 6-02 les grands rouages 6-04 le convoyeur celeste 6-05 l horloge mere 6-08 la dynamo 52 pv 44 pv 3,0 m/s 2,9 m/s 19 m/s 16 m 0,95 s 1,0 s 0,35 s 15 degats 8 degats 3,0 3,8 s telegraphe 0xff5a3c 0xc9a0ff 0xb0543a 0x7a6ab0 survie vague 12 coop tg 74 especes 28 dispositions 13 ms 11,4 ms 16,0 ms 9,1 ms 19,2 ms 249 appels 98 620 triangles design-v159 render-perf-v159-table',
  },
  {
    id: 'v158',
    meta: 'SECTION 01 · LE JEU · v1.58',
    title: 'V1.58 — ERRATA (NIVEAU 23 = 3-04 SOUFFLET 03 ; markTree REVÉRIFIÉ SUR 2-02, 3-02, 5-04, 7-02 ET LE PRÉLUDE), DEUX ESPÈCES NEUVES (70 → 72 : L’ENRAYEUR EN 7-02 7-05 7-08 7-09, LE SUINTEMENT EN 4-02 4-03 4-06 4-09) ET 27e DISPOSITION ESTRADE DES NOYÉS (4-02, 4-06) — 72 ESPÈCES, 27 DISPOSITIONS, 86 BOSS, 16 GARDIENS, MUSÉE 16/16 — TRAME 6-06 HAUTE 9,1 ms / 19,2 ms',
    rank: 'V1.58 ENRAYEUR SUINTEMENT ESTRADE DES NOYÉS ERRATA SOUFFLET 03 72 ESPÈCES 27 DISPOSITIONS',
    sub: 'Errata : le niveau 23 est 3-04 SOUFFLET 03 (LES CLOCHES = 4-04, niveau 33, LE SONNEUR), commentaires de bossData.ts corrigés (lignes 1503 et 1803) ; contrôle markTree revérifié par matrices sur 2-02, 3-02, 5-04, 6-04 et 7-02 (crânes sans défi, m0 1 → 0,5735, m8 0 → 0,8192) et sur l’objet de lore du Prélude, unique ; les crânes à défi (27 sur 57 : cage, caisse, herse, engrenage, dont 42 = 5-03) ne tournent pas tant qu’ils sont verrouillés. L’ENRAYEUR (chapitre 7, 40 PV, 3,2 m/s, garde 8 à 14 m, attaque armée dès 5 à 15 m en vue, télégraphe 0,95 s, cercle bleu de 2,0 à 3,0 m, 8 dégâts non parables, vitesse ×0,45 pendant 3,0 s, recharge 2,8 à 3,6 s) et LE SUINTEMENT (chapitre 4, 48 PV, 2,8 m/s, garde 9 à 15 m, attaque armée dès 6 à 16 m en vue, télégraphe 0,95 s, cercle vert de 1,4 à 2,4 m puis flaque de 2,4 m pendant 4,5 s, 8 dégâts toutes les 0,6 s, recharge 3,2 à 4,0 s), Survie vague 18 ; ESTRADE DES NOYÉS, 27e disposition (neuf blocs solides : estrade de basalte 5,6 m et 0,55 m, deux piliers de 2,1 m, deux degrés, quatre blocs de couvert de 1,8 m sur 0,95 m, en 4-02 et 4-06 ; décor sans collision) ; aucun chiffre existant touché ; trame 6-06 HAUTE 9,1 ms / 19,2 ms, non-régression sous le budget de 13 ms, pas un gain ; captures v158-a (L’ENRAYEUR en 7-02) et v158-b (ESTRADE DES NOYÉS en 4-06) ; lecture #lecture-v158, bloc #design-v158, tableau #render-perf-v158-table, version 1.58.0.',
    extra:
      'v1.58 v158 enrayeur l enrayeur suintement le suintement errata 3-04 soufflet 03 les cloches 4-04 niveau 23 niveau 33 7-02 7-05 7-08 7-09 4-02 4-03 4-06 4-09 40 pv 48 pv 3,2 m/s 2,8 m/s garde 8 14 m garde 9 15 m declenchement 5 15 m 6 16 m cansee telegraphe 0,95 s cercle bleu 0x6ab8ff 2,0 3,0 m 8 degats non parables ×0,45 3,0 s recharge 2,8 3,6 s cercle vert 0x9aff6a 1,4 2,4 m flaque 2,4 m 4,5 s 0,6 s recharge 3,2 4,0 s survie vague 18 estrade des noyes estrade 27e disposition basalte 5,6 m 0,55 m piliers 2,1 m degres 0,28 0,42 m blocs de couvert 1,8 m 0,95 m solides collision 9 blocs 4-02 les fosses 4-06 sans fond 0x45f0d0 0xcfc0ee marktree cranes d or objet de lore prelude 2-02 3-02 5-04 6-04 7-02 m0 0,5735 m8 0,8192 0,96 rad cranes a defi 27 sur 57 5-03 42 verrouilles 72 especes 27 dispositions 70 niveaux 70 boss 16 gardiens 86 boss 57 cranes 10 ambiances musee 16/16 trame 6-06 haute 9,1 ms 19,2 ms 226 appels 99 788 triangles 52 programmes budget 13 ms non-regression pas un gain 6-06 non touchee captures v158-a v158-b lecture-v158 1.58.0',
  },
  {
    id: 'lecture-v158',
    meta: 'SECTION 01 · LE JEU · v1.58',
    title: 'LECTURE v1.58 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, ERRATA ET VERDICT : L’ENRAYEUR ET LE SUINTEMENT ATTAQUE PAR ATTAQUE, ESTRADE DES NOYÉS, RELEVÉ markTree SUR 5 CRÂNES, TRAME 6-06 HAUTE (NON-RÉGRESSION)',
    rank: 'LECTURE V1.58 ENRAYEUR SUINTEMENT ESTRADE DES NOYÉS MARKTREE NON-RÉGRESSION VERDICT',
    sub: 'CE QUI CHANGE : errata du niveau 23 (3-04 SOUFFLET 03, LES CLOCHES = 4-04) dans bossData.ts (lignes 1503 et 1803) ; relevé markTree sur 5 crânes sans défi (2-02, 3-02, 5-04, 6-04, 7-02 : rotation 0,96 rad, m0 1 → 0,5735, m8 0 → 0,8192) et sur l’objet de lore, unique et au Prélude ; les crânes à défi (27 sur 57, dont 5-03) ne tournent pas tant qu’ils sont verrouillés. L’ENRAYEUR en 7-02, 7-05, 7-08, 7-09 (40 PV, 3,2 m/s, garde 8 à 14 m, attaque armée dès 5 à 15 m en vue, 0,95 s, cercle bleu 0x6ab8ff de 2,0 à 3,0 m, 8 dégâts non parables, ×0,45 pendant 3,0 s, recharge 2,8 à 3,6 s) et LE SUINTEMENT en 4-02, 4-03, 4-06, 4-09 (48 PV, 2,8 m/s, garde 9 à 15 m, attaque armée dès 6 à 16 m en vue, 0,95 s, cercle vert 0x9aff6a de 1,4 à 2,4 m, flaque de 2,4 m pendant 4,5 s, 8 dégâts toutes les 0,6 s, distance au sol, recharge 3,2 à 4,0 s), Survie vague 18 ; comment esquiver chaque attaque. ESTRADE DES NOYÉS, 27e disposition en 4-02 et 4-06 (neuf blocs solides : estrade 5,6 × 0,55 m, deux piliers 2,1 m, deux degrés 0,28 / 0,42 m, quatre blocs de couvert 1,8 × 0,95 m ; décor sans collision). CE QUI EST VÉRIFIÉ PAR LECTURE : enemies.ts, enemyRoster.ts, level.ts, levels.ts, bossData.ts, enemyModels.ts, enemySprites.ts, game.ts, version.ts (1.58.0), compteurs 72 espèces / 27 dispositions / 70 niveaux / 70 boss / 16 gardiens / 86 boss / 57 crânes / 10 ambiances / musée 16/16. CE QUI NE L’EST PAS : relevé des matrices (5 crânes sans défi + Prélude) et trame 6-06 HAUTE (9,1 / 19,2 ms, une seule passe, 226 appels, 99 788 triangles, 52 programmes, 8 lumières) non rejoués par le lot de site ; équilibrage des deux espèces, fenêtre de 0,95 s et intérêt de combat de l’estrade non testés en jeu manuel ; coop à deux machines non testée. CORRECTIONS AU TEXTE DU CHAT JEU : budget de trame 13 ms (et non 14) ; estrade solide (9 blocs) et non « aucune collision nouvelle » ; 27 crânes à défi dont 42 oublié ; fenêtre de déclenchement 5 à 15 m / 6 à 16 m ; légendes v158-a et v158-b réécrites d’après les images ; coquille « controllé ». VERDICT : lot jeu conforme, trame en non-régression, pas un gain.',
    extra:
      'lecture v1.58 v158 ce qui change ce qui est verifie ce qui ne l est pas errata verdict enrayeur l enrayeur frein de cuivre 7-02 7-05 7-08 7-09 40 pv 3,2 m/s garde 8 14 m declenchement 5 15 m cansee 0,95 s cercle bleu 0x6ab8ff 2,0 3,0 m 8 degats non parables secousse 0,18 ×0,45 3,0 s grip 3,0 s recharge 2,8 3,6 s esquiver dash suintement le suintement flaque vivante 4-02 4-03 4-06 4-09 48 pv 2,8 m/s garde 9 15 m declenchement 6 16 m 0,95 s cercle vert 0x9aff6a 1,4 2,4 m flaque 2,4 m 4,5 s 8 degats 0,6 s poolcd distance au sol sauter ne suffit pas recharge 3,2 4,0 s survie vague 18 1 jusqu a 19 2 des 20 estrade des noyes 27e disposition 4-02 4-06 9 blocs solides collision estrade 5,6 0,55 m piliers 2,1 m degres 0,28 0,42 m blocs de couvert 1,8 0,95 m decor collide false halle aux cuves galeries surelevees 0x45f0d0 0xcfc0ee marktree 5 cranes sans defi 2-02 3-02 5-04 6-04 7-02 m0 0,5735 m8 0,8192 0,96 rad 27 cranes a defi sur 57 12 cages 12 caisses 2 engrenages 1 herse 5-02 41 5-03 42 5-06 45 5-08 47 7-04 63 7-06 65 7-08 67 7-10 69 prelude secretObject 0,6 rad/s trame 6-06 haute 9,1 ms 19,2 ms 226 appels 99 788 triangles 52 programmes 8 lumieres 14,7 18,9 ms 236 appels 101 492 triangles 55 programmes budget 13 ms non-regression pas un gain 6-06 non touchee 72 especes 27 dispositions 70 niveaux 70 boss 16 gardiens 86 boss 57 cranes 10 ambiances musee 16/16 1.58.0 2fb828b 78f107c b5b8854 legende v158-a v158-b corrigee',
  },
  {
    id: 'v157',
    meta: 'SECTION 01 · LE JEU · v1.57',
    title: 'V1.57 — CORRECTIF DES CRÂNES D’OR ET DE L’OBJET DE LORE (mark → markTree, level.ts) ET 16e GARDIEN DE SALLE LE TAMBOUR EN 3-04 SOUFFLET 03 (315 PV, TYPE ZONE, BATTUE 1,0 s / 15 DÉGÂTS, BANDE 0,95 s / 12 DÉGÂTS, COOP 16) — 16 GARDIENS, 86 BOSS, MUSÉE 16/16',
    rank: 'V1.57 TAMBOUR 3-04 SOUFFLET 03 CRÂNES D OR OBJET DE LORE 16 GARDIENS',
    sub: 'Correctif : les crânes d’or (c.mesh) et l’objet de lore (secretObject) passent de mark() à markTree() dans level/level.ts ; leurs enfants, gelés par matrixWorldAutoUpdate = false, ne suivaient plus la rotation ni l’oscillation du parent : les crânes d’or tournent de nouveau et l’objet de lore oscille de nouveau ; vérifié par la matrice monde d’un enfant du crâne (6-04) et celle de l’objet de lore (Prélude), pas sur les 57 crânes. 16e gardien de salle : LE TAMBOUR en 3-04 SOUFFLET 03 (LA FOURNAISE, niveau 23, ambiance NUIT DE BRAISES ÉTOUFFÉES ; pas 3-04 LES CLOCHES : LES CLOCHES est 4-04, dans L’ABÎME), qui n’avait ni gardien ni second boss, 315 PV, type zone, BATTUE (télégraphe 1,0 s, cercles ambre à liseré sombre de 2,4 m et 3,2 m, 15 dégâts, recul 9) et BANDE (télégraphe 0,95 s, cinq cercles de 1,6 m, 16 m sur 2,6 m, 12 dégâts, recul 10), comment esquiver chaque attaque, récupération 1,4 s à ×1,5, recharge 1,6 à 2,2 s, herse commune, soin +40 PV, code coop 16 ; aucun PV, dégât, seuil ni vitesse existant touché. Captures v157-a (LE TAMBOUR de face, deux anneaux jaunes au sol) et v157-b (le gardien de près, la herse fermée au fond), trame 6-06 HAUTE 14,7 ms / 18,9 ms sur une seule passe, pas un gain (236 appels, 101 492 triangles, 55 programmes, 8 lumières).',
    extra:
      'v1.57 v157 tambour le tambour 16e gardien de salle 3-04 3-04 soufflet 03 la fournaise niveau 23 nuit de braises etouffees 315 pv type zone battue 1,0 s 2,4 m 3,2 m 15 degats recul 9 bande 0,95 s 1,6 m 16 m 2,6 m 12 degats recul 10 esquiver esquive recuperation 1,4 s 1,5 recharge 1,6 2,2 s 0xffd24a 0x10140a liseré sombre 6e champ tg code coop 16 soin +40 pv heal 40 herse room_bosses 16 gardiens 86 boss 70 16 musee 16/16 chapitres 3-04 3-06 3-09 twin_boss 24 46 correctif cranes d or c.mesh secretObject mark markTree matrixworldautoupdate level.ts mergeStaticGeometry rotation oscillation 6-04 prelude 70 especes 26 dispositions 10 ambiances 57 cranes 70 niveaux 7 chapitres trame 6-06 haute 14,7 ms 18,9 ms 236 appels 101 492 triangles 55 programmes 8 lumieres 12 vivants 11 fin 1.57.0 captures v157-a v157-b design-v157 lecture-v157 render-perf-v157-table errata 3-04 soufflet 03',
  },
  {
    id: 'lecture-v157',
    meta: 'SECTION 01 · LE JEU · v1.57',
    title: 'LECTURE v1.57 — CE QUI CHANGE, CE QUI EST VÉRIFIÉ, CE QUI NE L’EST PAS, ERRATA ET VERDICT : CORRECTIF markTree DES CRÂNES D’OR ET DE L’OBJET DE LORE, LE TAMBOUR EN 3-04 SOUFFLET 03, TRAME 6-06 HAUTE (UNE SEULE PASSE)',
    rank: 'LECTURE V1.57 TAMBOUR MARKTREE ERRATA SOUFFLET 03 VERDICT',
    sub: 'CE QUI CHANGE : markTree(c.mesh) et markTree(this.secretObject) dans level/level.ts (mergeStaticGeometry), les crânes d’or tournent et l’objet de lore oscille de nouveau ; 16e gardien LE TAMBOUR en 3-04 SOUFFLET 03, niveau 23, LA FOURNAISE, NUIT DE BRAISES ÉTOUFFÉES, 315 PV, type zone, soin +40 PV, code coop 16, BATTUE 1,0 s (2,4 m / 3,2 m, 15 dégâts) et BANDE 0,95 s (16 m × 2,6 m, 12 dégâts), comment esquiver, récupération 1,4 s à ×1,5, recharge 1,6 à 2,2 s. CE QUI EST VÉRIFIÉ PAR LECTURE : level.ts, bossData.ts, enemies.ts, game.ts (heal(40, false), toast, points 1 500 de base doublés pour l’élite), levels.ts (3-04 SOUFFLET 03), renderData.ts (ambiance 8), version.ts (1.57.0), compteurs 16 gardiens / 86 boss / musée 16/16 / 70 espèces / 26 dispositions / 70 niveaux / 57 crânes / 10 ambiances. CE QUI NE L’EST PAS : relevé des matrices sur 6-04 et le Prélude seulement, pas sur les 57 crânes ; trame 6-06 HAUTE (14,7 / 18,9 ms) non rejouée par le lot de site, une seule passe, médiane dans la plage des passes v1.56 (11,4 à 14,9 ms), p95 en baisse, pas un gain ; équilibrage et soin +40 non mesurés en jeu manuel ; coop à deux machines non testée. ERRATA : 3-04 est SOUFFLET 03, pas LES CLOCHES (4-04, L’ABÎME, LE SONNEUR) ; le commentaire de bossData.ts dit encore le contraire ; l’anneau au sol de v157-b est sombre. VERDICT.',
    extra:
      'lecture v1.57 v157 ce qui change ce qui est verifie ce qui ne l est pas errata verdict tambour le tambour 3-04 soufflet 03 niveau 23 la fournaise nuit de braises etouffees 315 pv zone soin +40 pv heal 40 code coop 16 battue 1,0 s 2,4 m 3,2 m 15 degats recul 9 bande 0,95 s 5 cercles 1,6 m 16 m 2,6 m 12 degats recul 10 esquiver recuperation 1,4 s 1,5 recharge 1,6 2,2 s 0xffd24a 0x10140a 0xffe08a correctif mark markTree c.mesh secretObject level.ts mergeStaticGeometry cranes d or objet de lore rotation oscillation 6-04 prelude 57 cranes non controles trame 6-06 haute 14,7 ms 18,9 ms une seule passe 12,3 20,4 ms 4 passes 11,4 14,9 ms 236 appels 101 492 triangles 55 programmes 8 lumieres pas un gain herse musee 16/16 16 gardiens 86 boss 70 16 70 especes 26 dispositions 70 niveaux 10 ambiances 57 cranes 1.57.0 247edc6 79184f7 9d2edf6 errata 3-04 soufflet 03 4-04 les cloches abime sonneur bossData commentaire faux v157-b anneau sombre',
  },
  {
    id: 'v156',
    meta: 'SECTION 01 · LE JEU · v1.56',
    title: 'V1.56 — PERFORMANCE SEULE : TRAME 6-06 HAUTE APPARIÉE DE 15,1 ms / 19,5 ms (v1.55.0) À 12,3 ms / 20,4 ms (v1.56.0), MÉDIANE SOUS 13 ms SANS MARGE NETTE',
    rank: 'V1.56 PERFORMANCE TRAME 6-06 12,3 MS',
    sub: 'Gel des matrices statiques du niveau (updateMatrixWorld 5,1 → 1,2 ms), ennemis (plus d’allocation par type et par trame, sortie immédiate des types invisibles), particules (tampons réaffichés seulement si une particule bouge), halos et vapeurs (index par niveau). Aucun chiffre d’équilibrage touché, aucun décor retiré, aucune qualité baissée : 70 espèces, 85 boss, 15 gardiens, 26 dispositions, 10 ambiances, 57 crânes, 70 niveaux.',
    extra:
      'v1.56 v156 performance seule trame 6-06 le carillon haute appariee meme graine 20261227 12 vivants 11 fin 15,1 19,5 12,3 20,4 ms updateMatrixWorld 5,1 1,2 ms 235 appels 53 programmes 8 lumieres 99 120 triangles budget 13 ms mediane tenue sans marge nette p95 17,7 25,5 ms gel matrices statiques matrixAutoUpdate matrixWorldAutoUpdate spinners swings bobs ennemis VIS_M allocation particules blood 1400 sparks 400 steam 220 index par niveau glowsByLevel jetsByLevel smokeByLevel captures v156-a 6-06 v156-b 5-03 pese-or 1.56.0',
  },
  {
    id: 'lecture-v156',
    meta: 'SECTION 01 · LE JEU · v1.56',
    title: 'LECTURE v1.56 — PERFORMANCE SEULE : CE QUI A ÉTÉ OPTIMISÉ, CE QUI COÛTAIT CHER, LA MESURE APPARIÉE ET LE SEUL DÉFAUT TROUVÉ',
    rank: 'LECTURE V1.56 PERFORMANCE MATRICES MESURE APPARIEE',
    sub: 'CE QUI COÛTAIT CHER, CE QUI EST FAIT DANS LE CODE, RISQUE OU RÉSERVE, VERDICT — gel des matrices statiques du niveau (level/level.ts mergeStaticGeometry, updateMatrixWorld 5,1 → 1,1 ms), ennemis (enemies.ts TypeVisuals.update, sortie immédiate, temporaires VIS_M), particules (fx.ts bloodDirty, sparkDirty, steamDirty), index par niveau (glowsByLevel, jetsByLevel, smokeByLevel) ; mesure appariée 6-06 HAUTE en deux colonnes : v1.55.0 (60be8ec) 15,1 ms / 19,5 ms contre v1.56.0 12,3 ms / 20,4 ms, budget de 13 ms tenu sans marge nette, p95 au-dessus ; pourquoi le 14,7 ms / 27,5 ms publié de la v1.55 n’est pas comparable ; défaut trouvé : les enfants des crânes d’or et de l’objet de lore sont gelés (mark() au lieu de markTree(), level.ts lignes 4836 et 4854) et ne tournent plus à l’écran.',
    extra:
      'lecture v1.56 ce qui a ete optimise ce qui coutait cher risque reserve verdict gel matrices statiques updateMatrixWorld 5,1 1,1 ms 3,9 5,2 ms scene 16 436 objets 15 727 matrixAutoUpdate mark markTree crânes d or secretObject objet de lore figes enfants geles ne tournent plus level.ts 4836 4854 4937 4968 ennemis typevisuals update sortie immediate VIS_M VIS_Q VIS_E VIS_S VIS_P VIS_SM VIS_SQ 70 types particules bloodDirty sparkDirty steamDirty 1400 400 220 needsUpdate tampon fige index par niveau glowsByLevel jetsByLevel smokeByLevel 70 salles mesure appariee 6-06 le carillon haute graine 20261227 12 vivants 11 fin martyr 3 passes 4 passes 15,1 19,5 12,3 20,4 ms 235 appels 53 programmes 8 lumieres 99 120 triangles budget 13 ms sans marge nette 14,9 ms p95 17,7 25,5 ms navigateur cloud 14,7 27,5 ms 247 appels 106 744 triangles non appariee non comparable gain 2,8 ms 70 especes 26 dispositions 85 boss 15 gardiens 70 niveaux 57 cranes musee 15/15 10 ambiances 1.56.0',
  },
  {
    id: 'lecture-v155',
    meta: 'SECTION 01 · LE JEU · v1.55',
    title: 'LECTURE v1.55 — LE PESE-OR, LA SOUPAPE ET TERRASSES DE MARBRE : CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE',
    rank: 'LECTURE V1.55 PESE-OR SOUPAPE TERRASSES DE MARBRE',
    sub: 'CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE — LE PESE-OR (LE SCELLEUR), LA SOUPAPE (LA LOUPE), TERRASSES DE MARBRE (JUBÉ DES ORANTS, TRÉMIE DES ROUAGES), relus dans enemyRoster.ts, enemies.ts et level/level.ts ; chiffres, compteurs 70 espèces et 26 dispositions, trame 6-06 HAUTE 14,7 ms / 27,5 ms dite comme une régression.',
    extra:
      'lecture v1.55 ce qu elle fait comment la contre ou on la rencontre en quoi elle differe pese-or peseor balance scelleur soupape buse loupe terrasses de marbre jube des orants tremie des rouages 38 pv 3,1 m/s 44 pv 3,4 m/s 0,9 s 0xf4ff4a 0xff3ad0 12 degats non parables 26e disposition 70 especes 26 dispositions 85 boss 15 gardiens 10 ambiances 57 cranes 70 niveaux trame 6-06 haute 14,7 ms 27,5 ms regression 247 appels 106 744 triangles 53 programmes 12 vivants non appariee v155-a v155-b',
  },
  {
    id: 'v155',
    meta: 'SECTION 01 · LE JEU · v1.55',
    title: 'V1.55 — LE PESE-OR (5-03, LE PANTHÉON ; CHAPITRE 5) ET LA SOUPAPE (6-02, LA MACHINE-MONDE ; CHAPITRE 6), DEUX ESPÈCES NEUVES (68 → 70), 26e DISPOSITION TERRASSES DE MARBRE',
    rank: 'V1.55 ESPECES PESE-OR SOUPAPE 70',
    sub: 'LE PESE-OR (chapitre 5 LE PANTHÉON, 5-03, 5-04, 5-06, 5-08, 38 PV, 3,1 m/s) : télégraphe 0,9 s (cercle jaune-vert 0xf4ff4a sous le joueur verrouillé, 1,4 → 2,0 m, et grand cercle derrière lui, 4,4 → 5,6 m, centré à 5,6 m sur l’axe balance → joueur) ; rester dedans ou reculer coûte 12 dégâts non parables, avancer de plus de 2,0 m ou se décaler de plus de 2,0 m sur le côté t’en sort. LA SOUPAPE (chapitre 6 LA MACHINE-MONDE, 6-02, 6-04, 6-05, 6-08, 44 PV, 3,4 m/s) : télégraphe 0,9 s (cercles magenta 0xff3ad0 concentriques au point verrouillé, 2,2 → 3,2 m et 0,7 → 1,0 m) ; rester au sol dedans coûte 12 dégâts non parables, un saut, un dash, un bloc à 0,6 m ou la sortie du cercle t’en sort. 26e disposition TERRASSES DE MARBRE en 5-03 LE CHŒUR DE MARBRE (8 blocs de marbre, trois degrés 0,3 / 0,6 / 0,9 m, balustrades 1,1 m, escalier central de 2,8 m, aucun shader neuf). Pool des chapitres 5 et 6 aux paliers 2 à 5 (premier niveau servi : 5-04 et 6-04), Survie vague 16, télégraphes hôte et invité (canal tg), liseré sombre sous les deux télégraphes ; 70 espèces, 85 boss, 15 gardiens, 26 dispositions, 10 ambiances, 57 crânes ; trame 6-06 HAUTE 14,7 ms / 27,5 ms (247 appels, 106 744 triangles, 53 programmes ; non appariée, le pool du chapitre 6 reçoit LA SOUPAPE).',
    extra:
      'v1.55 v155 especes 70 pese-or le pese-or peseor balance soupape la soupape buse 68 70 chapitre 5 le pantheon aurore d ivoire chapitre 6 la machine-monde coeur de cuivre 5-03 le choeur de marbre 5-04 la nef blanche 5-06 la couronne 5-08 les marches d or 6-02 les grands rouages 6-04 le convoyeur celeste 6-05 l horloge mere 6-08 la dynamo terrasses de marbre 26e disposition 8 blocs trois degres 0,3 0,6 0,9 m balustrade 1,1 m 2,8 m escalier central pese 0,9 s cercles jaune-vert 0xf4ff4a 1,4 2,0 m 4,4 5,6 m 5,6 m derriere 11,2 m rester reculer 12 degats non parables 38 pv 3,1 m/s 0,9 s cercles magenta 0xff3ad0 2,2 3,2 m 0,7 1,0 m saut dash bloc 0,6 m 12 degats non parables 44 pv 3,4 m/s scelleur loupe liseré sombre 0x10140a opacite 1 pool paliers 2 a 5 premier niveau 5-04 6-04 stage 1 survie vague 16 vague 16 champ tg 6e champ aucune session deux vraies machines trame 6-06 haute 14,7 ms 27,5 ms 247 appels 106 744 triangles 53 programmes 12 vivants non appariee capture v155-a v155-b 1.55.0',
  },
  {
    id: 'v154',
    meta: 'SECTION 01 · LE JEU · v1.54',
    title: 'V1.54 — LE MIROIR (2-03, LE COFFRE ; CHAPITRE 2) ET LA LOUPE (3-02, LA FOURNAISE ; CHAPITRE 3), DEUX ESPÈCES NEUVES (66 → 68)',
    rank: 'V1.54 ESPECES MIROIR LOUPE 68',
    sub: 'LE MIROIR (chapitre 2 LE COFFRE, 2-03, 2-04, 2-05, 2-08, 34 PV, 3,2 m/s) : télégraphe 0,9 s (cercle doré à ses pieds et trois cercles dorés sur la ligne vers le joueur), puis glace levée 1,3 s : les tirs légers de face ne le blessent pas et repartent en orbe dorée parable (7 dégâts, 18 m/s, une par 0,2 s) ; explosion, railcannon, corps à corps, environnement, renvoi, arc, fouet, flancs et dos passent ; LA LOUPE (chapitre 3 LA FOURNAISE, 3-02, 3-04, 3-05, 3-08, 40 PV, 3,0 m/s) : télégraphe 0,9 s (cercle orange de 2,4 m au point verrouillé sur le joueur), 12 dégâts non parables si tu restes dedans, foyer éteint sans dégât et récupération 0,5 s si tu sors ; pools aux paliers 2 à 5 (premier niveau 2-04, 3-04), Survie vague 12 ; trame 6-06 HAUTE 11,6 ms / 17,0 ms, 244 appels, 105 688 triangles, 53 programmes, 12 vivants ; 68 espèces, 85 boss, 15 gardiens, 25 dispositions, 10 ambiances.',
    extra:
      'v1.54 v154 especes 68 miroir le miroir loupe la loupe 66 68 chapitre 2 le coffre heure bleue chapitre 3 la fournaise coeur de braise 2-03 coffre-fort 02 2-04 le grand livre 2-05 archives froides 2-08 la chambre forte 3-02 les braises 3-04 soufflet 03 3-05 la coulee 3-08 scories glace 1,3 s 34 pv 3,2 m/s tirs legers de face orbe doree 0xffe9a0 parable 7 degats 18 m/s 0,2 s cercles dores 0xffd870 0,9 s 2,5 5,0 7,5 m rempart bouclier explosion railcannon corps a corps environnement renvoi arc fouet whiplash dos foyer 2,4 m cercle orange 0xff9a40 12 degats non parables distance horizontale saut reouverture 0,5 s 40 pv 3,0 m/s scelleur sourciere pool paliers 2 a 5 premier niveau 2-04 3-04 stage 1 survie vague 12 champ tg champ pr hote affichage seul aucune session deux vraies machines trame 6-06 haute 11,6 ms 17,0 ms 244 appels 105 688 triangles 53 programmes 12 vivants scene non appariee capture v154-a v154-b 1.54.0 lecture v1.54',
  },
  {
    id: 'lecture-v154',
    meta: 'SECTION 01 · LE JEU · v1.54',
    title: 'LECTURE v1.54 — LE MIROIR ET LA LOUPE : CE QU’ELLES FONT, COMMENT LES CONTRE, OÙ ON LES RENCONTRE, EN QUOI ELLES DIFFÈRENT DE L’ESPÈCE LA PLUS PROCHE',
    rank: 'LECTURE V1.54 MIROIR LOUPE',
    sub: 'CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE — LE MIROIR (LE REMPART, LE BOUCLIER), LA LOUPE (LE SCELLEUR, LA SOURICIÈRE), relus dans enemies.ts et enemyRoster.ts ; chiffres, compteurs 68 espèces, trame 6-06 HAUTE 11,6 ms (244 appels, 105 688 triangles, 53 programmes).',
    extra:
      'lecture v1.54 ce qu elle fait comment la contre ou on la rencontre en quoi elle differe de l espece la plus proche miroir le miroir rempart bouclier 2-03 coffre-fort 02 le coffre heure bleue glace 1,3 s tirs legers de face orbe doree parable 7 degats 18 m/s 0,2 s 34 pv 3,2 m/s explosion railcannon corps a corps environnement renvoi arc fouet whiplash dos loupe la loupe scelleur sourciere 3-02 les braises la fournaise coeur de braise foyer 2,4 m cercle orange 0xff9a40 0,9 s 12 degats non parables distance horizontale saut reouverture 0,5 s 40 pv 3,0 m/s premier niveau 2-04 3-04 stage 1 survie vague 12 champ tg champ pr affichage seul aucune session deux vraies machines 68 especes 85 boss 15 gardiens 25 dispositions 10 ambiances trame 6-06 haute 11,6 ms 17,0 ms 244 appels 105 688 triangles 53 programmes 12 vivants scene non appariee v154-a v154-b',
  },
  {
    id: 'v153',
    meta: 'SECTION 01 · LE JEU · v1.53',
    title: 'V1.53 — LE BALAYEUR (6-02, LA MACHINE-MONDE) ET LA CLOISON (7-02, LA PORTE DE CUIVRE), DEUX ESPÈCES NEUVES (64 → 66)',
    rank: 'V1.53 ESPECES BALAYEUR CLOISON 66',
    sub: 'LE BALAYEUR (chapitre 6, 6-02, 6-04, 6-05, 6-08, 36 PV, 2,6 m/s) : télégraphe 0,9 s (six cercles turquoise), puis rideau de courant de 28 m de large qui balaie la salle vers l’entrée à 9,5 m/s pendant 3,2 s, 12 dégâts, non parable, le dash passe ; LA CLOISON (chapitre 7, 7-02, 7-04, 7-07, 7-08, 38 PV, 2,8 m/s) : aucun dégât direct, télégraphe 0,9 s (cercle cuivre à 2,6 m devant elle), puis cloison de cuivre de 2,6 m sur 1,9 m pendant 6 s qui coupe tirs et ligne de vue ; pools aux paliers 2 à 5, Survie vagues 14 et 16 ; trame 6-06 HAUTE 10,7 ms / 15,3 ms, 244 appels, 105 688 triangles, 53 programmes ; 66 espèces, 85 boss, 15 gardiens, 25 dispositions, 10 ambiances.',
    extra:
      'v1.53 v153 especes 66 balayeur le balayeur 6-02 les grands rouages 6-04 le convoyeur celeste 6-05 l horloge mere 6-08 la dynamo machine-monde coeur de cuivre rideau de courant 28 m 9,5 m/s 3,2 s 12 degats 0,9 s six cercles turquoise 0x7af0e0 36 pv 2,6 m/s dash cloison la cloison 7-02 les passages 7-04 le pont de lames 7-07 le labyrinthe d etain 7-08 la forge des portes porte de cuivre seuil de cuivre cloison de cuivre 2,6 m 1,9 m 0,3 m 6 s 0,9 s cercle cuivre 0xffb050 2,6 m 38 pv 2,8 m/s aucun degat ligne de vue raycast cansee champ cl tg survie vague 14 vague 16 pool paliers 2 a 5 premier niveau 6-04 7-04 stage 1 saut 2,0 m 2,56 m 85 boss 15 gardiens 25 dispositions 10 ambiances trame 6-06 haute 10,7 ms 15,3 ms 244 appels 105 688 triangles 53 programmes 12 vivants capture v153-a v153-b 1.53.0 lecture v1.53',
  },
  {
    id: 'lecture-v153',
    meta: 'SECTION 01 · LE JEU · v1.53',
    title: 'LECTURE v1.53 — LE BALAYEUR ET LA CLOISON : CE QU’ELLES FONT, COMMENT LES CONTRE, OÙ ON LES RENCONTRE, EN QUOI ELLES DIFFÈRENT DE L’ESPÈCE LA PLUS PROCHE',
    rank: 'LECTURE V1.53 BALAYEUR CLOISON',
    sub: 'CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE — LE BALAYEUR (LE CLAIRON), LA CLOISON (LE PAVIOS, LE REMPART), relus dans enemies.ts et enemyRoster.ts ; chiffres, compteurs 66 espèces, trame 6-06 HAUTE 10,7 ms (244 appels, 105 688 triangles, 53 programmes).',
    extra:
      'lecture v1.53 ce qu elle fait comment la contre ou on la rencontre en quoi elle differe de l espece la plus proche balayeur clairon 6-02 les grands rouages machine-monde coeur de cuivre rideau de courant 28 m 9,5 m/s 3,2 s 12 degats 0,9 s six cercles turquoise 36 pv 2,6 m/s dash saut cloison pavios rempart 7-02 les passages porte de cuivre seuil de cuivre cloison de cuivre 2,6 m 1,9 m 0,3 m 6 s 0,9 s cercle cuivre 2,6 m 38 pv 2,8 m/s aucun degat ligne de vue champ cl tg affichage seul premiere niveau 6-04 7-04 saut 2,0 m 2,56 m signature aucun degat 66 especes 85 boss 15 gardiens 25 dispositions 10 ambiances trame 6-06 haute 10,7 ms 15,3 ms 244 appels 105 688 triangles 53 programmes 12 vivants v153-a v153-b',
  },
  {
    id: 'v152',
    meta: 'SECTION 01 · LE JEU · v1.52',
    title: 'V1.52 — LE SONNEUR, QUINZIÈME GARDIEN DE SALLE EN 4-04 LES CLOCHES, ET CLOCHES DE BASALTE (24 → 25)',
    rank: 'V1.52 SONNEUR GARDIEN DE SALLE CLOCHES DE BASALTE 15 GARDIENS 25 DISPOSITIONS',
    sub: 'LE SONNEUR (4-04 LES CLOCHES, L’ABÎME, 320 PV, type zone, code coop 15) : VOLÉE DE CLOCHE (télégraphe 0,9 s, 5 orbes parables, 8 dégâts, 16 m/s) et GLAS (télégraphe 1,1 s, les 4 cloches de l’arène sonnent, 14 dégâts dans 3,4 m sous chaque cloche), récupération 1,5 s à ×1,5 ; disposition CLOCHES DE BASALTE en 4-04 et 4-07 LE SILENCE ; trame 6-06 HAUTE 12,5 ms / 17,1 ms, 231 appels, 98 978 triangles, 53 programmes ; 85 boss, 15 gardiens, musée 15/15.',
    extra:
      'v1.52 v152 sonneur le sonneur gardien de salle 4-04 4-04 les cloches l abime neant violet 320 pv type zone code coop 15 volee de cloche 0,9 s 5 orbes parables 8 degats 16 m/s glas 1,1 s 4 cloches 3,4 m 14 degats recul 10 recuperation 1,5 s 1,5 anneau dore recharge 1,5 2,1 s ce qui le differe des 14 autres gardiens 15e gardien cloches de basalte cloches 24 25 4-07 le silence forced layout steles basalte cloche de laiton suspendue chaine 85 boss 15 gardiens musee 15/15 25 dispositions trame 6-06 haute 12,5 ms 17,1 ms 231 appels 98 978 triangles 53 programmes capture v152-sonneur v152-sonneur-recover 1.52.0 lecture v1.52',
  },
  {
    id: 'lecture-v152',
    meta: 'SECTION 01 · LE JEU · v1.52',
    title: 'LECTURE v1.52 — LE SONNEUR (CE QU’IL FAIT, COMMENT LE CONTRE, OÙ LE RENCONTRER) ET CLOCHES DE BASALTE (25e DISPOSITION)',
    rank: 'LECTURE V1.52 SONNEUR CLOCHES DE BASALTE',
    sub: 'CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE — LE SONNEUR, 15e entrée de ROOM_BOSSES, 4-04 LES CLOCHES : VOLÉE DE CLOCHE et GLAS, récupération 1,5 s à ×1,5 ; CLOCHES DE BASALTE, 25e disposition (blocs de basalte, cloches de laiton suspendues en 4-04) ; carte des gardiens 14 → 15 ; compteurs relus dans game-src ; trame 6-06 HAUTE.',
    extra:
      'lecture v1.52 ce qu il fait comment le contre ou on le rencontre sonneur glas volee de cloche 4-04 les cloches clotches de basalte 25e disposition steles basalte cloches de laiton suspendues 4-07 le silence carte des gardiens 14 15 85 boss 15 gardiens musee 15/15 25 dispositions trame 6-06 haute 12,5 ms 17,1 ms 231 appels 98 978 triangles 53 programmes 1.52.0',
  },
  {
    id: 'v151',
    meta: 'SECTION 01 · LE JEU · v1.51',
    title: 'V1.51 — QUATRE ESPÈCES NEUVES POUR LES CHAPITRES 4 À 7 : LE RÉPÉTEUR, LE PERFORATEUR, L’ACCUMULATEUR, LE GRAVEUR',
    rank: 'V1.51 ESPECES RÉPÉTEUR PERFORATEUR ACCUMULATEUR GRAVEUR 64',
    sub: 'QUATRE ESPÈCES NEUVES (60 → 64), UNE PAR CHAPITRE 4 À 7 : LE RÉPÉTEUR en 4-02, 4-04, 4-07 et 4-09 (cercle violet sur le passé du joueur, 1,2 s plus tôt, orbe en cloche 12 dégâts) ; LE PERFORATEUR en 5-02, 5-04, 5-06 et 5-08 (orbe non parable 10 dégâts, 12 m/s, 22 m, qui traverse murs et couverts) ; L’ACCUMULATEUR en 6-02, 6-04, 6-05 et 6-08 (salve d’orbes parables 6 dégâts, 1 puis 2, 3, 4 et 5, jamais moins) ; LE GRAVEUR en 7-04, 7-05, 7-07 et 7-09 (croix de cuivre de 9 m sur 1,8 m, 12 dégâts, non parable) ; trame 6-06 HAUTE 12,7 ms / 16,6 ms, 230 appels, 98 382 triangles, 53 programmes.',
    extra:
      'v1.51 v151 especes 64 repeteur le repeteur 4-02 4-04 4-07 4-09 4-02 les fosses 4-04 les cloches 4-07 le silence 4-09 la derniere porte l abime neant violet passe 1,2 s cercle violet 2,0 m orbe en cloche 0,95 s 12 degats 0,8 s perforateur le perforateur 5-02 5-04 5-06 5-08 les colonnes la nef blanche la couronne les marches d or pantheon aurore d ivoire orbe non parable 10 degats 12 m/s 22 m traverse murs piliers couverts 0,75 s accumulateur l accumulateur 6-02 6-04 6-05 6-08 les grands rouages le convoyeur celeste l horloge mere la dynamo machine-monde coeur de cuivre salve 1 2 3 4 5 orbes 6 degats 17 m/s 0,14 s 0,75 s ambre graveur le graveur 7-04 7-05 7-07 7-09 le pont de lames la salle des serrures le labyrinthe d etain le grand passage porte de cuivre seuil de cuivre croix de cuivre 9 m 1,8 m neuf cercles 0,9 s 12 degats survie vague 12 vague 14 vague 16 pool paliers 2 a 5 stage 1 a 4 des le 4e niveau 4-04 5-04 6-04 7-04 troisieme emplacement impose 6-06 sans espece v1.51 guetteur bourron trame 6-06 haute 12,7 ms 16,6 ms 230 appels 98 382 triangles 53 programmes mediane sous budget 13 ms p95 au-dessus 10,3 12,6 245 100 314 capture v151-fosses 4-02 les fosses 84 boss 14 gardiens 24 dispositions 10 ambiances musee 14/14 70 niveaux 57 cranes 1.51.0',
  },
  {
    id: 'lecture-v151',
    meta: 'SECTION 01 · LE JEU · v1.51',
    title: 'LECTURE v1.51 — LE RÉPÉTEUR, LE PERFORATEUR, L’ACCUMULATEUR ET LE GRAVEUR : CE QU’ILS FONT, COMMENT LES CONTRE, OÙ ON LES RENCONTRE',
    rank: 'LECTURE V1.51 ESPECES RÉPÉTEUR PERFORATEUR ACCUMULATEUR GRAVEUR',
    sub: 'CE QU’ELLE FAIT, COMMENT LA CONTRE, OÙ ON LA RENCONTRE, EN QUOI ELLE DIFFÈRE DE L’ESPÈCE LA PLUS PROCHE — LE RÉPÉTEUR (JETEUR), LE PERFORATEUR (REMPART, LUCARNE), L’ACCUMULATEUR (RAFALE), LE GRAVEUR (PENDU, JETEUR), relus dans enemies.ts et enemyRoster.ts ; chiffres, compteurs 64 espèces, trame 6-06 HAUTE 12,7 ms (230 appels, 98 382 triangles, 53 programmes).',
    extra:
      'lecture v1.51 ce qu elle fait comment la contre ou on la rencontre en quoi elle differe de l espece la plus proche repeteur jeteur 4-02 les fosses abime neant violet passe 1,2 s cercle violet 2,0 m orbe en cloche 12 degats perforateur rempart lucarne orbe rempart parable 5-02 les colonnes pantheon aurore d ivoire orbe non parable 10 degats 12 m/s 1,85 s 22 m traverse murs piliers couverts pierce accumulateur rafale 6-02 les grands rouages machine-monde coeur de cuivre salve 1 2 3 4 5 orbes 6 degats 17 m/s 0,14 s ambre graveur pendu jeteur 7-04 le pont de lames porte de cuivre seuil de cuivre croix 9 m 1,8 m neuf cercles 0,9 s 12 degats coins surs 64 especes 84 boss 14 gardiens 24 dispositions 10 ambiances musee 14/14 trame 6-06 haute 12,7 ms 16,6 ms 230 appels 98 382 triangles 53 programmes mediane sous budget 13 ms p95 au-dessus guetteur bourron 10,3 12,6 245 100 314',
  },
  {
    id: 'v150',
    meta: 'SECTION 01 · LE JEU · v1.50',
    title: 'V1.50 — TROIS SALLES NEUVES (JUBÉ DES ORANTS, TRÉMIE DES ROUAGES, PONT DE CUIVRE) ET LA DIXIÈME AMBIANCE REFLUX DE CUIVRE',
    rank: 'V1.50 SALLES DISPOSITIONS AMBIANCE REFLUX DE CUIVRE',
    sub: 'TROIS DISPOSITIONS DE SALLE NEUVES (21 → 24), UNE PAR CHAPITRE 5 À 7 : JUBÉ DES ORANTS en 5-07 (deux galeries surélevées reliées par une tribune, quatre balustrades de marbre), TRÉMIE DES ROUAGES en 6-02 (tranchée en travers, deux passerelles étroites de 1,9 m), PONT DE CUIVRE en 7-09 (une passerelle de 2,6 m au-dessus de la tranchée) ; dixième ambiance REFLUX DE CUIVRE (index 9) que le code donne à 7-03 et 7-10 (index 62 et 69 ; 7-02 et 7-09 gardent SEUIL DE CUIVRE) ; 24 dispositions, 10 ambiances ; trame 6-06 HAUTE 10,3 ms / 12,6 ms, 6-06 inchangée.',
    extra:
      'v1.50 v150 salles dispositions 24 ambiances 10 dixieme ambiance reflux de cuivre 7-03 7-10 7-02 7-09 jube des orants 5-07 le trone vide tremie des rouages 6-02 les grands rouages pont de cuivre 7-09 le grand passage galeries surelevees 0,9 m tribune balustrades marbre 1,35 m tranchee 0,95 m passerelles etroites 1,9 m passerelle 2,6 m piliers de rouages piliers de cuivre brume 0x0e2622 densite 0,017 patine 0x3a9a86 contre-jour 0xffa050 aucun chiffre d equilibrage touche aucun nouveau shader normales de relief contre-jour brume ombres eclairage trame 6-06 haute 10,3 ms 12,6 ms 245 appels 100 314 triangles 53 programmes budget 13 ms respecte 6-06 inchangee captures v150-jube v150-pont 21 dispositions 9 ambiances room_layout_names chapter_ambience 70 niveaux 7 chapitres 84 boss 14 gardiens musee 14/14 60 especes 57 cranes 1.50.0',
  },
  {
    id: 'lecture-v150',
    meta: 'SECTION 01 · LE JEU · v1.50',
    title: 'LECTURE v1.50 — TROIS DISPOSITIONS DE SALLE NEUVES (5-07 LE TRÔNE VIDE, 6-02, 7-09), DIXIÈME AMBIANCE REFLUX DE CUIVRE, TRAME 6-06 INCHANGÉE',
    rank: 'LECTURE V1.50 SALLES AMBIANCES 24 10 JUBE ORANTS REFLUX CUIVRE',
    sub: 'CE QUE LA SALLE IMPOSE, COMMENT ON Y SURVIT, OÙ ON LA RENCONTRE — JUBÉ DES ORANTS (5-07 LE TRÔNE VIDE, deux galeries surélevées de 0,9 m, tribune, allée de 2,8 m), TRÉMIE DES ROUAGES (6-02, tranchée de 0,95 m, deux passerelles de 1,9 m), PONT DE CUIVRE (7-09, passerelle unique de 2,6 m) relus dans level.ts ; fiche REFLUX DE CUIVRE (CHAPTER_AMBIENCE[9], brume 0x0e2622, densité 0,017), que le code donne à 7-03 et 7-10 ; panneau des chiffres, compteurs 24 dispositions et 10 ambiances, trame 6-06 HAUTE sous le budget de 13 ms.',
    extra:
      'lecture v1.50 ce que la salle impose comment on y survit ou on la rencontre jube des orants jube 5-07 le trone vide pantheon tremie des rouages tremie 6-02 les grands rouages machine-monde pont de cuivre 7-09 le grand passage porte de cuivre reflux de cuivre dixieme ambiance chapitre 7 7-03 7-10 7-02 7-09 seuil de cuivre brume 0x0e2622 densite 0,017 galeries surelevees 0,9 m tribune 2,2 m balustrades 1,35 m allee 2,8 m tranchee 0,95 m passerelles 1,9 m passerelle 2,6 m piliers de rouages piliers de cuivre 24 dispositions 10 ambiances trame 6-06 haute 10,3 ms 12,6 ms 245 appels 100 314 triangles 53 programmes budget 13 ms respecte 9,0 15,1 244 100 206 71 6-06 inchangee aucun chiffre d equilibrage touche',
  },
  {
    id: 'lecture-v149',
    meta: 'SECTION 01 · LE JEU · v1.49',
    title: 'LECTURE v1.49 — LE FONDEUR, QUATORZIÈME GARDIEN DE SALLE (3-06, LE CREUSET)',
    rank: 'LECTURE V1.49 FONDEUR GARDIEN 3-06 CREUSET',
    sub: 'CE QU’IL FAIT, COMMENT LE CONTRE, OÙ ON LE RENCONTRE — 320 PV, type zone, JET DE FONTE (télégraphe 0,9 s, bande de 9 m sur 2,6 m, 13 dégâts et recul), BAIN DE FONTE (télégraphe 1,2 s, trois plaques froides de 1,8 m, 9 dégâts toutes les 0,6 s), RÉCUPÉRATION 1,6 s à ×1,5, soin +40 PV, code coop 14, carte des 14 gardiens de salle, trame 6-06 HAUTE sous le budget de 13 ms.',
    extra:
      'le fondeur fondeur 14e gardien quatorzieme gardien 3-06 le creuset la fournaise jet de fonte bain de fonte plaques froides 1,8 m 9 m 2,6 m 13 degats 9 degats 0,9 s 1,2 s 1,6 s 1,5 +40 pv soin code coop 14 lecture v1.49 gardiens de salle 13 14 entrees room_bosses 84 boss 14 gardiens musee 14/14 60 especes 57 cranes 70 niveaux 21 dispositions 9 ambiances trame 6-06 haute 9,0 ms 15,1 ms 244 appels 100 206 triangles 71 programmes budget 13 ms respecte 8,3 12,6 19,9 24,7 update 2,0 ms ecart v1.48 venait de la mesure',
  },
  {
    id: 'sim-roster',
    meta: 'SECTION 02 · BESTIAIRE DU MODULE',
    title: `ROSTER — LES ${ENEMY_ROSTER_STATS.total} ESPÈCES DU MODULE`,
    rank: 'ROSTER ESPECES',
    sub: `Les ${ENEMY_ROSTER_STATS.total} espèces du jeu maison lues dans enemyRoster.ts : rôle, comportement, contre, PV, vitesse, soin, points, chapitre d'apparition et vague de Survie, dont les ${NEW_ENEMY_TYPES.length} nouveautés de la v1.16 (Guêpe, Martyr, Baliste, Bélier, Tisseur), les ${V118_ENEMY_TYPES.length} de la v1.18 (Bombardier, Lameur) et les ${V121_ENEMY_TYPES.length} de la v1.21 (Mineur, Bobine) et les ${V122_ENEMY_TYPES.length} de la v1.22 (Fouisseur, Sosie, Aimant, Carillon) le ${V124_ENEMY_TYPES.length} de la v1.24 (Fondeur, chapitre 7, vague 11 de la Survie) les ${V126_ENEMY_TYPES.length} de la v1.26 (Harpon, Pendu, Ricocheur, Pavios ; chapitres 5 à 7, vague 12 de la Survie) et les ${V127_ENEMY_TYPES.length} de la v1.27 (Gémeau, Ouvreur, Épine, Nocturne ; chapitres 6 et 7, vague 14 de la Survie). Les SENTINELLES, mini-boss de salle des chapitres 3 à 7 (trois types : brute de mêlée, TIREUSE à distance depuis la v1.23 et ZONE depuis la v1.24), ne sont pas comptées dans les espèces. Les archétypes de boss de la v1.19 (Horloger, Cœur de la Machine-Monde) et de la v1.24 (Métamorphe, Invocateur) sont dans la grille des boss.`,
    extra: rosterExtra,
  },
  {
    id: 'sim-porte-cuivre',
    meta: 'SECTION 02 · CHAPITRE 7',
    title: 'LA PORTE DE CUIVRE — CHAPITRE 7 ET ATLAS DE LA DESCENTE',
    rank: 'PORTE DE CUIVRE CHAPITRE 7 ATLAS',
    sub: `Le septième chapitre lu dans game-src : dix niveaux 7-01 à 7-10, dix boss de 420 à 700 PV (Métamorphe à 75 %, 50 % et 25 % des PV, Invocateur et ses portes de cuivre), cinq crânes d'or dont la herse de cuivre (secret « porte », niveau 7-08), le danger COURANT (2,1 m, cycle 0,9 s / 1,3 s / 2,4 s, 7 dégâts toutes les 0,4 s), l'ambiance SEUIL DE CUIVRE, le décor de cuivre enrichi et fusionné de la v1.26 (plaques, chaînes, câbles, poussière dorée, trois lectures de salle ; scène 3D non contrôlée à l'image dans le navigateur de test, à voir à la main) et l'atlas de la descente : dispositions PASSAGES DE CUIVRE et HERSES DE CUIVRE, cinq crânes, emplacements des trois sentinelles (ZONE en 7-02, 7-05, 7-08 et 7-10) et salle cachée du 7-01 avec son socle au LANCE-CUIVRE (touche 6, trois modes, six fers, +500 points, bloodisfuel.copper.v1).`,
    extra:
      'porte de cuivre chapitre 7 ch7 seuil de cuivre 7-01 7-02 7-03 7-04 7-05 7-06 7-07 7-08 7-09 7-10 atlas descente schema carte passages de cuivre herses de cuivre cinq cranes cinq crânes herse de cuivre porte secret courant 2,1 m 75 % 50 % 25 % metamorphe mue invocateur appel des portes fondeur 24e espece sentinelle zone sentinelles 7-05 7-02 7-08 7-10 420 700 pv seuil de cuivre lance-cuivre lance cuivre salle cachee salle cachée du 7-01 touche 6 trois modes fer chaud coulee coulée maree marée de fonte socle',
  },
  {
    id: 'sim-boss-archetypes',
    meta: 'SECTION 02 · BOSS PAR TYPE D’ATTAQUE',
    title: 'BOSS PAR TYPE D’ATTAQUE — LES 70 BOSS TRIÉS',
    rank: 'BOSS PAR TYPE ATTAQUE ARCHETYPE ARCHETYPES',
    sub: `Les ${BOSS_ATTACK_TYPE_STATS.bosses} boss triés sur leur type d’attaque réel lu dans bossData.ts (champ attackType, v1.25) : tir ${BOSS_ATTACK_TYPE_STATS.counts.tir}, mêlée ${BOSS_ATTACK_TYPE_STATS.counts.melee}, zone ${BOSS_ATTACK_TYPE_STATS.counts.zone}, invocation ${BOSS_ATTACK_TYPE_STATS.counts.invocation}, mixte ${BOSS_ATTACK_TYPE_STATS.counts.mixte}, contrôle ${BOSS_ATTACK_TYPE_STATS.counts.controle} en type résumé (la téléportation est un complément chez les ${BOSS_ATTACK_TYPE_STATS.categoryCounts.controle} boss), avec filtre par type, la phrase d’attaque réelle de chaque boss et les probabilités de la boucle commune (tir / mêlée / contrôle) lues par bossAttackOdds sur chaque fiche ; puis, en lecture complémentaire clairement distincte, les ${BOSS_ARCHETYPE_STATS.kinds} archétypes (champ kind de bossRoster.ts). ${BOSS_ATTACK_TYPES_NOTE}`,
    extra:
      'boss par type d attaque type d attaque attacktype attacktypes tri 70 boss 70 filtre tir melee melee zone invocation controle controle mixte mixte type resume categories reelles teleportation probabilités probabilites odds pourcentage tir melee controle 38 10 2 3 0 17 gardien mere des larves choeur avare creuset wyrm ange titan oracle duelliste inquisiteur horloger coeur de la machine croix celeste frappe sismique decret radiant danse des lames sentence de feu aiguilles du temps surcharge mue appel des portes boss par archetype archetype archetypes metamorph 3 metamorphes invocateur 3 invocateurs oeil de la faille 4-08 lentille de faille paupieres regard balayant aveugle 8 boss de salle 78 gardien de l abime regarde le sol ' +
      BOSS_ARCHETYPE_GROUPS.map((group) => `${group.label} ${group.kind} ${group.count} ${group.bosses.map((boss) => `${boss.name} ${boss.levelCode} ${boss.hp} pv ${boss.attackType} ${boss.attackTypeLabel} ${boss.attackSummary}`).join(' ')}`).join(' '),
  },
  {
    id: 'sim-rendu',
    meta: 'SECTION 02 · RENDU & QUALITÉ',
    title: 'QUALITÉ GRAPHIQUE, POST-TRAITEMENT ET AMBIANCES',
    rank: 'QUALITE RENDU AMBIANCE',
    sub: `Les trois qualités BAS / MOYEN / HAUT lues dans renderData.ts et settings.ts (rendu interne, bloom, MSAA / FXAA, ombres, reflets, particules), la chaîne de post-traitement HDR jusqu'au tone mapping filmique ACES (bloom séparable, étalonnage, FXAA), les paramètres PostMood et les ${RENDER_CHAPTERS.length} ambiances par chapitre, dont CŒUR DE CUIVRE (LA MACHINE-MONDE) et SEUIL DE CUIVRE (LA PORTE DE CUIVRE, v1.24). S'y ajoutent les ${HAZARD_ROWS.length} dangers de salle (un par chapitre : brûlures, broyeurs, forges, failles, lames, vapeur, courant de cuivre au chapitre 7), télégraphiés puis actifs et éteints en QUALITÉ BAS, et la performance : mesure v1.23 en HAUT de ${RENDER_PERF.beforeMinMs} à ${RENDER_PERF.beforeMaxMs} ms avant à ${RENDER_PERF.afterMinMs} à ${RENDER_PERF.afterMaxMs} ms selon le chapitre sur rendu logiciel ${RENDER_PERF.resolution} (headless, pas un GPU réel) ; pour la v1.24, budget HAUT sous ${RENDER_PERF_V124.highBudgetMs} ms et médianes BAS bruitées ; pour la v1.25, le correctif qui plafonne lampes et halos en MOYEN et en BAS (3 / 3 / 2 lampes, 18 / 12 / 8 halos) et les mesures v1.25 en HAUT, MOYEN et BAS (médiane et p95) sur 1-03, 4-03, 6-06 et 7-05, rendu logiciel headless (pas un GPU réel) : le budget HAUT sous 13 ms n’y est pas tenu partout (seul 1-03 passe) et doit être remesuré sur un vrai GPU. Pour la v1.26, la cause (appels de dessin, environ 25 µs par appel, CPU saturé), le correctif (fusion statique du décor par matériau et drapeau d’ombre, armes compressées par matériau, lots d’ennemis masqués sans ennemi vivant, dôme de ciel dessiné après la scène) et le tableau avant/après en HAUT (médiane, p95, appels) et BAS sur 1-03, 4-03, 6-06 et 7-05 : MOYEN non relevé, rendu logiciel, pas un GPU réel.`,
    extra: renderExtra,
  },
  {
    id: 'mirror-duel',
    meta: 'SECTION 17 · DUEL',
    title: 'DUEL CONTRE LE FANTÔME',
    rank: 'DUEL RIVAL',
    sub: "Le fantôme devient un rival orange : barre d'avance ou de retard ±3 s avec sa démo animée, écarts affichés aux portes du niveau, touche H et préférence gardée dans bloodisfuel.mirror.v1.",
    extra:
      'duel duel contre le fantome rival rival visible rival orange barre d avance barre de retard barre du duel barre ±3 s bareme 3 secondes demo animee demonstration porte portes ecarts aux portes ecarts aux franchissements de porte franchissement porte du sas porte de l arene porte du boss porte scellee touche h masquer le rival rival masque pause bouton duel option duel bloodisfuel.mirror.v1',
  },
  {
    id: 'mirror-chronos',
    meta: 'SECTION 17 · CHRONOS',
    title: 'CHRONOS — TOP 3 DES TEMPS',
    rank: 'CHRONOS TOP 3',
    sub: "Le tableau des 3 meilleurs temps par niveau et par catégorie (normal, NG+, mutateurs) : lecture des lignes, note obtenue, rejeu du fantôme d'un record et règles du top 3.",
    extra:
      'chronos chrono ecran chronos tableau des records records personnels par niveau top 3 top3 3 meilleurs temps meilleurs temps rang obtenu note rejouer le fantome rejouer le fantome d un record rejeu depuis les chronos fantome indisponible bloodisfuel.chronos.v1 ancien record nouveau jeu +',
  },
];

/** Lowercase, strip accents and unify quotes so “Enfer” matches “enfer” and “cœur” matches “coeur”. */
export function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/æ/g, 'ae')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

/** `rankTitle` : titre utilisé pour le classement seulement (un raccourci DUEL/CHRONOS se classe sur son nom, pas sur le mot « fantôme »). */
function makeItem(item: Omit<SearchItem, 'hay' | 'titleNorm' | 'titleCore'>, extra: string, rankTitle?: string): SearchItem {
  const titleNorm = normalizeSearch(rankTitle ?? item.title);
  return {
    ...item,
    hay: normalizeSearch(`${item.title} ${item.sub} ${item.meta} ${extra}`),
    titleNorm,
    titleCore: titleNorm.replace(/^(?:le|la|les)\s+/, '').replace(/^l'/, ''),
  };
}

/** Everything the search can find: 20 sections (plus les raccourcis ROSTER, RENDU, DUEL et CHRONOS), character sheets, boss sheets, dossiers and glossary terms. */
export const searchIndex: SearchItem[] = [
  ...SECTIONS.map((section) =>
    makeItem(
      {
        key: `section-${section.id}`,
        kind: 'section',
        to: `#${section.id}`,
        meta: `SECTION ${section.num}`,
        title: section.label,
        sub: section.sub,
      },
      `${section.id} ${section.extra ?? ''}`
    )
  ),
  ...SECTION_PLACES.map((place) =>
    makeItem(
      {
        key: `lieu-${place.id}`,
        kind: 'section',
        to: `#${place.id}`,
        meta: place.meta,
        title: place.title,
        sub: place.sub,
        place: true,
      },
      `${place.id} ${place.extra}`,
      place.rank
    )
  ),
  ...characters.map((character) =>
    makeItem(
      {
        key: `perso-${character.id}`,
        kind: 'perso',
        to: `#perso-${character.id}`,
        meta: `FICHE PERSO · ${character.type}`,
        title: character.name,
        sub: character.role,
      },
      character.id
    )
  ),
  ...bosses.map((boss) =>
    makeItem(
      {
        key: `boss-${boss.id}`,
        kind: 'boss',
        to: `#boss-${boss.id}`,
        meta: 'FICHE BOSS',
        title: boss.name,
        sub: `${boss.epithet} · ${boss.layer}`,
      },
      `${boss.id} ${boss.level ?? ''}`
    )
  ),
  ...dossiers.map((dossier, index) =>
    makeItem(
      {
        key: `dossier-${dossier.id}`,
        kind: 'dossier',
        to: `#dossier-${dossier.id}`,
        meta: `DOSSIER ${String(index + 1).padStart(2, '0')} · ${dossier.tag}`,
        title: dossier.title,
        sub: dossier.subtitle,
      },
      // Locked dossiers only expose what is already visible on their tab, never their hidden text.
      dossier.spoiler ? dossier.id : `${dossier.id} ${dossier.lead}`
    )
  ),
  ...glossary.map((entry) =>
    makeItem(
      {
        key: `terme-${entry.id}`,
        kind: 'terme',
        to: `#terme-${entry.id}`,
        meta: `LEXIQUE · ${entry.category}`,
        title: entry.term,
        sub: entry.definition,
      },
      entry.id
    )
  ),
];

export const searchCounts = {
  section: SECTIONS.length,
  perso: characters.length,
  boss: bosses.length,
  dossier: dossiers.length,
  terme: glossary.length,
};

export interface SearchResult {
  /** Items in display order (grouped by kind, best match first inside each group). */
  items: SearchItem[];
  /** Number of matches before the display limit. */
  total: number;
}

/**
 * Find sections, sheets, dossiers and terms. An empty query lists the sections
 * (or every item of the chosen kind). Every token of the query must match.
 */
export function searchSite(rawQuery: string, filter: SearchFilter = 'all', limit = 40): SearchResult {
  const scoped = filter === 'all' ? searchIndex : searchIndex.filter((item) => item.kind === filter);
  const query = normalizeSearch(rawQuery);
  if (!query) {
    const base = filter === 'all' ? scoped.filter((item) => item.kind === 'section' && !item.place) : scoped.filter((item) => !item.place);
    return { items: base.slice(0, limit), total: base.length };
  }
  const tokens = query.split(' ').filter(Boolean);
  const scored: { item: SearchItem; score: number }[] = [];
  for (const item of scoped) {
    if (!tokens.every((token) => item.hay.includes(token))) continue;
    let score = 0;
    if (item.titleCore === query || item.titleNorm === query) score += 140;
    else if (item.titleCore.startsWith(query) || item.titleNorm.startsWith(query)) score += 70;
    else if (item.titleCore.includes(query) || item.titleNorm.includes(query)) score += 45;
    const words = `${item.titleCore} ${item.titleNorm}`.split(/[^a-z0-9]+/);
    for (const token of tokens) {
      if (words.some((word) => word.startsWith(token))) score += 14;
      else if (item.titleNorm.includes(token)) score += 8;
      else score += 2;
    }
    scored.push({ item, score });
  }
  scored.sort(
    (a, b) =>
      b.score - a.score ||
      SEARCH_KIND_ORDER.indexOf(a.item.kind) - SEARCH_KIND_ORDER.indexOf(b.item.kind) ||
      Number(Boolean(a.item.place)) - Number(Boolean(b.item.place)) ||
      a.item.title.localeCompare(b.item.title, 'fr')
  );
  const picked = scored.slice(0, limit).map((entry) => entry.item);
  const scoreByKey = new Map(scored.map((entry) => [entry.item.key, entry.score]));
  // Results stay grouped by kind, and the group holding the best match comes first:
  // "gabriel" opens on the sheet, not on the section that mentions it.
  const groups = SEARCH_KIND_ORDER.map((kind) => {
    const entries = picked.filter((item) => item.kind === kind);
    const best = entries.reduce((max, item) => Math.max(max, scoreByKey.get(item.key) ?? 0), 0);
    return { kind, entries, best };
  })
    .filter((group) => group.entries.length > 0)
    .sort((a, b) => b.best - a.best || SEARCH_KIND_ORDER.indexOf(a.kind) - SEARCH_KIND_ORDER.indexOf(b.kind));
  return { items: groups.flatMap((group) => group.entries), total: scored.length };
}
