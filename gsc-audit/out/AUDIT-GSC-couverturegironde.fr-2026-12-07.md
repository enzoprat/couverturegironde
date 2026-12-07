# Audit Search Console — couverturegironde.fr
**Date : 2026-12-07** · propriété `sc-domain:couverturegironde.fr`
Fenêtre courante : **06/11 → 04/12/2026** (28 j, LAG 3 j) · comparaison : 09/10 → 06/11 · n-1 : 06/11 → 04/12/2025

---

## 1. Ce que disent les chiffres

1. **13 clics sur 28 jours**, contre 34 le mois précédent et 15 l'an dernier. Position moyenne **42,4** contre 29,3 et 33,0.
2. **Panier constant de 229 requêtes** présentes dans les deux fenêtres : position **33,2 → 46,0 (+12,8 rangs en un mois)**. Ce n'est ni un effet de composition, ni un changement de mix de requêtes — c'est une perte de classement réelle et généralisée.
3. La chute est **monotone depuis juin 2026** et touche **les deux appareils** : mobile 7,8 (juin) → 22,9 (déc.), desktop 12,0 → 49,2. Régression sur 90 j : **+0,38 rang/jour, R² = 0,88**.
4. **La requête de marque décroche** : « couverture gironde » 2,8 (n-1) → 7,0 (oct.) → **13,0**. Un site qui perd son propre nom perd son signal d'entité, pas seulement des positions.
5. **Le site est techniquement sain** : 71 URLs au sitemap, 50 indexées, HTTP 200 partout, aucun `noindex`, robots.txt correct, crawl frais (la majorité des pages recrawlées en novembre). La cause n'est pas technique.

---

## 2. Fiabilité de l'analyse

| Contrôle | Valeur |
|---|---|
| Fenêtre de données disponible | 2025-08-06 → 2026-12-04 (486 jours) |
| Part anonymisée — clics | **77 %** (3 clics attribués sur 13) |
| Part anonymisée — impressions | 23 % |
| `seuil_impressions` | 30 (max(30, p60)) |
| `seuil_clics` | 3 (max(3, p75)) |
| Requêtes distinctes 28 j | 345 · Pages distinctes : 52 |
| Pollution hors-France (90 j) | 18,6 % des impressions (bra 361, usa 230, phl 173, idn 163) |

⚠️ **77 % des clics sont anonymisés.** L'analyse par requête porte sur 3 clics. Toute conclusion sur « quelle requête convertit » est non mesurable ce mois-ci. Le diagnostic s'appuie donc sur les **impressions** et les **positions**, qui eux sont massifs (6 448 impressions) et statistiquement exploitables.

Non mesuré : volet IA générative (pas d'API — export manuel non fourni ce mois-ci).

---

## 3. Le diagnostic — six audits pour arriver ici

Les audits précédents cherchaient « l'événement du 13 octobre ». Il n'existe pas comme événement isolé. Le découpage mensuel par appareil le montre :

| mois | imp. desktop | imp. mobile | pos. desktop | pos. mobile |
|---|---|---|---|---|
| 2026-05 | 6 793 | 3 636 | 16,0 | **7,1** |
| 2026-06 | 8 559 | 5 325 | **12,0** | 7,8 |
| 2026-07 | 10 676 | 5 222 | 15,0 | 10,4 |
| 2026-08 | 11 083 | 5 723 | 21,6 | 14,0 |
| 2026-09 | 9 489 | 4 057 | 19,1 | 13,3 |
| 2026-10 | 6 648 | 2 416 | 30,1 | 16,9 |
| 2026-11 | 4 475 | 1 198 | 44,1 | 22,2 |
| 2026-12 | 1 322 | 257 | 49,2 | 22,9 |

**Le pic est mai–juin 2026. La dégradation court sans interruption depuis juillet.** Trois marches se superposent :

| Période | Événement | Effet mesuré |
|---|---|---|
| 05/07/2026 | Refonte de masse (« Bordeaux » retiré du title + H1 de la home) | mobile 7,8 → 10,4 puis 14,0 — la home a été corrigée, le site ne s'est jamais rétabli |
| 24/09 → 08/10/2026 | **Spam update Google de septembre** (14 jours de déploiement) | semaines du 28/09 au 19/10 : pos. 19,2 → 21,0 → 26,3 → **31,6**. C'est la « rupture du 13 octobre » cherchée depuis six audits : c'est la queue de ce déploiement. |
| 10/11 → 24/11/2026 | **Core update de novembre** (13 j 20 h, la plus longue de 2026) | semaines du 09/11 au 23/11 : 39,2 → 40,8 → **45,5** |

Un **core update de décembre a été annoncé le 24/11** et n'était pas encore déployé au 07/12. Le site va le prendre dans l'état où il est.

### Ce que j'ai testé et écarté

| Hypothèse | Test | Verdict |
|---|---|---|
| Désindexation | URL Inspection sur les 71 URLs du sitemap | **écartée** — 50/71 indexées, toutes les pages service/ville indexées et recrawlées en novembre |
| Panne technique | HTTP, temps de réponse, robots.txt, noindex, canoniques | **écartée** — 200 partout, 0,41 s, canoniques Google = canoniques déclarées |
| Effet de composition (plus d'impressions lointaines) | Panier constant 229 requêtes + découpage par appareil | **écartée** — +12,8 rangs à requêtes identiques, sur les deux appareils |
| Contenu dupliqué entre pages ville (doorway) | Jaccard sur 6-grammes, 14 pages | **écartée** — médiane 25 % de similarité, 3 000–4 000 mots par page, réellement différenciées |
| Renommage de la fiche GBP | Antériorité | **insuffisante seule** — le renommage date de fin octobre, la chute commence en juillet |

### Ce qui reste

Le site est propre techniquement, indexé, non dupliqué — et il a perdu 35 rangs en six mois, en se faisant toucher par **deux déploiements Google consécutifs** (spam septembre, core novembre). Cette signature-là ne dit pas « tu as une erreur à corriger ». Elle dit **« Google ne juge plus ce site assez solide pour le volume de contenu qu'il publie »**.

Les faits qui soutiennent ça :

- **29 → 51 pages entre le 2 juin et le 31 juillet (+76 % en huit semaines)** sur un domaine de 2 ans. Le pic de performance est *avant* cette expansion, pas après.
- **+86 % d'impressions en un an (3 464 → 6 448) pour −13 % de clics (15 → 13).** Le site est vu deux fois plus et choisi moins souvent. La production de contenu a généré de la visibilité sans valeur.
- **19 pages cumulent 9 297 impressions et zéro clic sur 90 jours**, dont `/installation-velux-bordeaux` (1 339), `/couvreur-gironde` (882), `/couvreur-arcachon` (841), `/charpente-bordeaux` (473).
- **50 requêtes ont au moins 2 pages du site en concurrence**, 12 en cannibalisation critique (page dominante < 55 %). La home se bat contre les pages ville sur « couvreur gironde » (36 % de dominante), « artisan couvreur gironde » (39 %), « couverture toit gironde » (42 %).
- **Aucune requête entre la position 4 et 15** au-dessus du seuil de 30 impressions, sauf la marque. Le gisement quick-win n'existe plus : il faut regagner 30 rangs avant de parler de CTR.

---

## 4. Les actions

| # | Action | Preuve chiffrée | Gain | Effort |
|---|---|---|---|---|
| 1 | **Arrêter la publication d'une page/jour.** Immédiatement et jusqu'à stabilisation. | +76 % de pages en 8 semaines suivies de −35 rangs en 6 mois ; +86 % d'impressions pour −13 % de clics en un an | Évite d'aggraver avant le core update de décembre | S |
| 2 | **Pousser les 2 commits en attente** — le « depuis 2005 » est encore en production (34 occurrences sur `/a-propos`, et dans la meta description affichée dans la SERP) alors que le registre dit 3 mai 2019 et que le footer affiche le SIREN 850 503 509 | Contradiction vérifiable publiquement, servie à Google sur chaque page | Supprime un signal de fiabilité négatif | S |
| 3 | **Supprimer ou fusionner les 19 pages à 0 clic / 90 j.** Commencer par `/installation-velux-bordeaux` (1 339 imp, 0 clic), `/charpente-bordeaux` (473), `/toiture-neuve-bordeaux` (526), `/couvreur-arcachon` (841 — hors zone réelle d'intervention) | 9 297 impressions sans un seul clic | Réduit la surface faible que les updates sanctionnent | M |
| 4 | **Trancher les 12 cannibalisations critiques.** La home ne doit plus concourir sur les requêtes ville : dé-optimiser la home sur « gironde » générique, recâbler les liens internes vers la page cible | dominante 25–45 % sur 12 requêtes | Concentre le signal sur une page par intention | M |
| 5 | **Désindexer les 21 pages `/realisations/*` non indexées** (`noindex` + retrait du sitemap) plutôt que les laisser en « Crawled – currently not indexed » depuis juillet | 15 réalisations crawlées le 11/07 et jamais indepuis | Nettoie le ratio indexées/soumises | S |
| 6 | **Corriger `/mentions-legales` (Discovered – not indexed) et `/cookies` (unknown to Google)** | 2 URLs du sitemap jamais crawlées | Hygiène | S |
| 7 | **Basculer l'effort du contenu vers les citations et les avis.** Le canal qui produit des appels aujourd'hui, ce n'est pas le site | 13 clics/28 j côté site ; cf. baseline GBP | Seul levier à court terme | M |
| 8 | **Changer le code APE 4399C → 4391A/4391B** au guichet INPI | Le registre classe l'entreprise en « maçonnerie générale », pas en couverture | Débloque probablement la validation Local Services | M |
| 9 | **Ne rien publier pendant le core update de décembre**, puis remesurer à J+21 | Core update annoncé le 24/11, non déployé au 07/12 | Mesure propre | S |
| 10 | **Filtrer le trafic hors-France dans les prochaines analyses** (18,6 % des impressions) | bra/usa/phl/idn = 927 impressions sur 90 j | Évite de fausser les positions moyennes | S |

---

## 5. Détail par analyse

### 5.1 Santé globale
Clics 13 (−62 % vs mois précédent, −13 % vs n-1). Impressions 6 448 (−4,7 % / +86 %). Position 42,4 (29,3 / 33,0). Régression 90 j : **+0,380 rang/jour, R² = 0,88** ; clics −0,020/jour.
Signature : **impressions stables, position en forte baisse** → perte de classement réelle, pas de baisse de demande.

Distribution des impressions par tranche de position :

| tranche | 1-3 | 4-10 | 11-20 | 21-30 | 31-50 | 50+ |
|---|---|---|---|---|---|---|
| mois précédent | 2,3 % | 5,8 % | 11,3 % | 22,3 % | 44,8 % | 13,5 % |
| **ce mois** | 3,5 % | **0,7 %** | **4,1 %** | **6,3 %** | 47,0 % | **38,4 %** |

Les positions 4 à 30 sont passées de 39,4 % à 11,1 % des impressions. **85,4 % des impressions sont désormais au-delà de la position 30.**

### 5.2 Quick wins
**Une seule requête** entre la position 4 et 15 au-dessus de 30 impressions : « couverture gironde » (pos 13,0 — sa propre marque). Rien à exploiter. Le gisement quick-win suppose d'être déjà en page 1-2 ; le site n'y est plus.

### 5.3 Courbe de CTR
Non constructible : aucune requête au-dessus du seuil ne se situe en position 1-12 sur 90 jours, et le CTR médian est **0,00 %** pour toutes les positions mesurables (13 à 20, n = 3 à 5). `ctr_cible` non mesurable → les gains du §3.2 ne peuvent pas être chiffrés ce mois-ci.

### 5.4 Cannibalisation
50 requêtes (≥ 30 impressions/90 j) avec au moins 2 pages significatives. 12 critiques :

| requête | pages | dominante | page dominante |
|---|---|---|---|
| pose toiture gironde | 5 | 25 % | /couvreur-gironde |
| service couverture gironde | 4 | 30 % | / |
| pose couverture gironde | 4 | 35 % | / |
| couvreur gironde | 4 | 36 % | / |
| capotage toiture bordeaux | 3 | 36 % | /capotage-toiture-bordeaux |
| nettoyage de toiture bordeaux | 3 | 37 % | /nettoyage-toiture-bordeaux |
| pose de tuile bordeaux | 3 | 38 % | /toiture-neuve-bordeaux |
| entreprise traitement toiture bordeaux | 3 | 38 % | /traitement-toiture-bordeaux |
| artisan couvreur gironde | 3 | 39 % | / |
| couverture toit gironde | 3 | 42 % | / |
| prix nettoyage toiture hydrofuge bordeaux | 3 | 43 % | /nettoyage-toiture-bordeaux |
| couverture gironde | 4 | 45 % | / |

### 5.5 Pages en perte (28 j vs 28 j précédents)

| page | pos. avant → après | imp. | clics |
|---|---|---|---|
| / | 31,5 → 35,7 | 1 770 → 1 786 | 13 → 5 |
| /nettoyage-toiture-bordeaux | 41,7 → 52,2 | 828 → 783 | 0 → 0 |
| /traitement-toiture-bordeaux | 29,3 → **57,4** | 158 → 172 | 0 → 0 |
| /traitement-hydrofuge-toiture-bordeaux | 27,6 → **54,6** | 129 → 93 | 0 → 0 |
| /couvreur-arcachon | 21,5 → **43,9** | 188 → 296 | 0 → 0 |
| /charpente-bordeaux | 33,8 → 54,6 | 114 → 118 | 0 → 0 |
| /installation-velux-bordeaux | 39,1 → 50,5 | 386 → 367 | 1 → 0 |
| /urgence-fuite-toiture-bordeaux | 21,9 → 38,8 | 133 → 130 | 0 → 1 |
| /couvreur-pessac | 24,0 → 42,4 | 51 → 80 | 0 → 0 |

Aucune page n'a gagné de position de façon significative.

### 5.6 Requêtes — pertes de position (panier constant, imp ≥ 30)

| requête | avant → après | Δ |
|---|---|---|
| capotage toiture bordeaux | 3,5 → 55,6 | **+52,1** |
| urgence-fuite toiture dans la gironde | 1,1 → 37,8 | **+36,6** |
| toiture neuve gironde | 13,5 → 49,9 | +36,4 |
| traitement hydrofuge gironde | 18,9 → 54,4 | +35,5 |
| couverture toit gironde | 14,8 → 50,2 | +35,3 |
| pose couverture gironde | 6,1 → 40,5 | +34,4 |
| installation toiture bordeaux | 26,3 → 57,9 | +31,6 |
| entretien toiture gironde | 34,7 → 64,6 | +29,9 |
| service couverture gironde | 9,2 → 37,1 | +27,9 |
| réparation fuite toiture pessac | 13,2 → 40,3 | +27,0 |
| démoussage toiture bordeaux | 21,3 → 46,0 | +24,7 |

Seuls gains réels : « couvreur » 8,5 → 2,5 (21 imp) et « urgence fuite toiture » 37,7 → 26,8 (57 imp).

### 5.7 Clusters et intentions (28 j)

| intention | requêtes | impressions | % imp | clics |
|---|---|---|---|---|
| locale | 171 | 3 078 | 62,2 % | 0 |
| autre | 115 | 1 025 | 20,7 % | 0 |
| transactionnelle | 54 | 654 | 13,2 % | 2 |
| marque | 4 | 189 | 3,8 % | 1 |
| informationnelle | 1 | 2 | 0,0 % | 0 |

La part marque est tombée à 3,8 % des impressions — mais pour une mauvaise raison : la marque ne rapporte plus que 1 clic, pas parce que le hors-marque progresse.

### 5.8 Pages mortes
19 pages ≥ 100 impressions et 0 clic sur 90 jours, 9 297 impressions au total. Liste complète dans la section Actions, point 3.

### 5.9 Mobile vs desktop (90 j)

| appareil | clics | impressions | position |
|---|---|---|---|
| DESKTOP | 13 | 14 734 | 33,8 |
| MOBILE | 15 | 3 708 | **21,0** |
| TABLET | 1 | 57 | 25,0 |

**80 % des impressions sont desktop** sur un site d'artisan local — anormal (on attend 70 % de mobile). Le mobile est 12,8 rangs meilleur que le desktop. Cet écart n'est pas un problème technique mobile : c'est que le desktop capte des impressions très lointaines (requêtes génériques, trafic hors-France) qui ne convertissent pas.

### 5.10 Pollution géographique
18,6 % des impressions hors France sur 90 jours (Brésil 361, USA 230, Philippines 173, Indonésie 163). Sous le seuil de 25 %, mais à filtrer dans les prochaines analyses.

### 5.11 Saisonnalité
486 jours de données disponibles (> 13 mois), mais le signal de classement domine entièrement le signal saisonnier sur la période. Aucune saisonnalité isolable de façon fiable cette fois-ci.

### 5.12 Apparences dans la recherche
Une seule : `PRODUCT_SNIPPETS` — 1 clic, 593 impressions, CTR 0,17 %, position 17,6. Aucune apparence avis/FAQ/fil d'Ariane détectée sur 90 jours.

### 5.13 Indexation (URL Inspection, 71 URLs du sitemap)
**50 indexées / 71 soumises.** Sitemap téléchargé le 05/12/2026, 0 erreur, 0 avertissement.

Non indexées :
- `Crawled – currently not indexed` (18) : `/fuite-toiture-tempete-bordeaux` (crawl 13/07), `/reparation-toiture-pessac` (03/07), `/capotage-toiture-bordeaux` (03/07), `/zinguerie-arcachon` (19/11) + 14 pages `/realisations/*`
- `Discovered – currently not indexed` (1) : `/mentions-legales` — jamais crawlée
- `URL is unknown to Google` (2) : `/cookies`, `/realisations/renovation-faitage-bordeaux-centre-2024`

Aucun conflit canonique déclarée / canonique retenue sur les pages indexées.

### 5.14 Autres types
Image : 8 clics / 5 601 impressions sur 90 j. Video et Discover : aucune donnée.

---

## 6. Annexe — méthode

- **Panier constant** : jointure interne de `query_28.csv` et `query_28_prev.csv` sur la requête ; position agrégée pondérée par les impressions de chaque fenêtre. Neutralise l'effet de composition.
- **Régression** : `numpy.polyfit` degré 1 sur la position quotidienne, 91 jours (05/09 → 04/12).
- **Similarité de contenu** : Jaccard sur l'ensemble des 6-grammes du texte visible (scripts et styles retirés), 14 pages ville téléchargées en production le 07/12.
- **Seuils** : `seuil_impressions = max(30, p60(impressions))`, `seuil_clics = max(3, p75(clics))` — recalculés à chaque audit, jamais en dur.
- **Fenêtres** : LAG = 3 jours pour exclure les données non finalisées. `dataState: all`.
- **Extraction** : appels REST directs à `webmasters/v3` et `searchconsole/v1` (`scripts/_tmp/api.mjs`). La bibliothèque `googleapis` se bloque dans cet environnement et n'est plus utilisée.
- **Dates des mises à jour Google** : sources publiques recoupées (spam update 24/09 → 08/10 ; core update 10/11 → 24/11 ; core update de décembre annoncé le 24/11, non déployé au 07/12).

### Ce qui n'a pas pu être mesuré
- Le CTR cible (aucune requête en position 1-12 au-dessus du seuil)
- L'attribution de 10 clics sur 13 (anonymisation)
- Le volet IA générative (pas d'API, export manuel non fourni)
- Les backlinks (hors périmètre de l'API Search Console)
