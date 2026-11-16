# Audit Search Console — couverturegironde.fr
**Propriété** : `sc-domain:couverturegironde.fr` (propriété Domaine)
**Date** : 2026-11-16 · **Audit précédent** : 2026-10-25
**Fenêtres** : 28 j = 2026-10-16 → 2026-11-13 · précédents = 2026-09-18 → 2026-10-16 · n-1 = 2025-10-16 → 2025-11-13 · 90 j = 2026-08-15 → 2026-11-13

> **Conditions de mesure propres.** Les 3 corrections du 25 octobre ont été commitées mais **jamais poussées** : le site est strictement inchangé depuis le 19 octobre. La dégradation observée s'est donc déroulée sur un mois **sans aucune intervention**.

---

## 1. Ce que disent les chiffres

1. **La dégradation ne s'est pas arrêtée, elle s'est approfondie.** Position moyenne **19,7 → 32,7**. Par tranche : 20,5 avant le 13/10, 29,2 du 13 au 25/10, **34,6 depuis le 26/10**.
2. **La baisse de clics est désormais statistiquement incontestable.** 2,00 clics/jour avant, **1,00 maintenant**. Si le rythme d'avant tenait, on attendrait 38 clics sur la période ; on en compte 19. **P = 0,05 %.**
3. **Toutes les bandes de position se sont effondrées, y compris le top 3** — ce qui n'était pas le cas le 25 octobre. Impressions par jour : position 1-3 **−83 %**, 4-10 −68 %, 11-20 **−81 %**, 21-50 −32 %, et 51+ **+56 %**.
4. **La marque est maintenant touchée.** « couverture gironde » passe de la position 4,8 à **7,6**, « pose couverture gironde » de 1,4 à **15,5**, « service couverture gironde » de 2,1 à **11,3**.
5. **Quatre pages viennent d'être désindexées** — `/reparation-toiture-pessac`, `-merignac`, `-talence` et `/capotage-toiture-bordeaux`, toutes non crawlées depuis le **3 juillet**.

---

## 2. Fiabilité

| Contrôle | Valeur | 25/10 |
|---|---|---|
| Part anonymisée — clics | 69,0 % (9 attribués sur 29) | 70,6 % |
| Volumétrie 28 j | **331 requêtes** (était 428), 54 pages, **29 clics** | 428 / 56 / 51 |
| Seuils | imp ≥ **30** · clics ≥ **3** | idem |

**Le jeu de requêtes se contracte** : 428 → 331, soit −23 %. Le site n'est plus servi sur un quart des recherches où il apparaissait il y a trois semaines.

**Non mesuré** : volet IA générative (dernier export le 25/10 : 318 imp, part plate autour du 13/10) · concurrence SERP et pack local, toujours hors de portée.

---

## 3. Les actions

| # | Action | Preuve | Effort |
|---|---|---|---|
| 1 | **Pousser les 3 corrections du 25/10.** | Commitées depuis 22 jours, jamais déployées. Ce ne sont pas un remède, mais les laisser en attente n'a aucun sens. | S |
| 2 | **Corriger « depuis 2005 ».** 132 occurrences sur le site. | Le registre donne une création au **3 mai 2019**. C'est faux, c'est vérifiable publiquement, et c'est le seul signal de qualité côté site qu'on sait erroné. Formulation honnête : « 20 ans de métier, entreprise créée en 2019 ». | M |
| 3 | **Faire changer le code APE.** | Déclaré **4399C « maçonnerie générale et gros œuvre »**. L'activité réelle est la couverture (4391A/4391B). Démarche gratuite auprès du guichet INPI. | S côté site, semaines côté registre |
| 4 | **Décider du sort des 4 pages désindexées.** | `/reparation-toiture-pessac`, `-merignac`, `-talence`, `/capotage-toiture-bordeaux` : dernier crawl le 03/07, Google les a lâchées. Soit on les refond, soit on les retire. | M |
| 5 | **Contrôler le 2026-12-14.** | Quatre semaines pour mesurer l'effet des actions 1 à 4. | S |

**Sur la causalité, je reste honnête : je ne peux pas prouver que les actions 2 et 3 corrigeront les positions.** Je les recommande parce que ce sont des faits erronés sur une entreprise, vérifiables par n'importe qui, Google compris — et parce que ce sont les seules variables côté site qu'on sait fausses. Les corriger est juste indépendamment de leur effet SEO.

---

## 4. Le diagnostic

### 4.1 La trajectoire, semaine par semaine

| Semaine du | Clics | Impressions | Position |
|---|---|---|---|
| 28/09 | 9 | 2 341 | **19,8** |
| 05/10 | 17 | 2 299 | 21,1 |
| **12/10** | 11 | 2 093 | **26,4** ← rupture |
| 19/10 | 8 | 1 894 | 31,4 |
| 26/10 | 9 | 1 288 | 31,2 |
| 02/11 | 2 | 1 109 | 35,5 |
| 09/11 | 8 | 996 | **38,0** |

| Période | Position | Clics/jour | Impressions/jour |
|---|---|---|---|
| avant le 13/10 (14 j) | **20,5** | **2,00** | **347** |
| 13/10 → 25/10 (13 j) | 29,2 | 1,31 | 290 |
| 26/10 → 13/11 (19 j) | **34,6** | **1,00** | **179** |

Les impressions quotidiennes ont été **divisées par deux**. Aucun palier.

### 4.2 La baisse de clics est significative

| | |
|---|---|
| Avant (29/09 → 12/10) | 28 clics / 14 j = **2,00/jour** |
| Maintenant (26/10 → 13/11) | 19 clics / 19 j = **1,00/jour** |
| Attendu si rien n'avait changé | 38,0 |
| Observé | 19 |
| **P(≤19)** | **0,05 %** |

Au précédent audit, le même test donnait P = 10 % et je concluais « pas distinguable du hasard ». **Ce n'est plus le cas.**

### 4.3 Toutes les bandes se sont effondrées

Impressions par jour, hors bruit concurrent :

| Position | Avant | Maintenant | Δ |
|---|---|---|---|
| **1 – 3** | 11,6 | **1,9** | **−83 %** |
| 4 – 10 | 17,5 | 5,5 | −68 % |
| **11 – 20** | 54,9 | **10,6** | **−81 %** |
| 21 – 50 | 116,5 | 79,4 | −32 % |
| **51 +** | 28,1 | **43,8** | **+56 %** |

**C'est la différence majeure avec le 25 octobre.** À ce moment-là, la bande 1-3 tenait (+21 %) et seule la bande 4-10 s'effondrait. Aujourd'hui le haut du classement a cédé à son tour : **−83 %**.

### 4.4 La marque est touchée

| Requête | Avant | Maintenant |
|---|---|---|
| **couverture gironde** | p**4,8** · 3 clics | p**7,6** · 5 clics |
| pose couverture gironde | p**1,4** | p**15,5** |
| service couverture gironde | p**2,1** | p**11,3** |

**Un site qui perd du rang sur son propre nom de marque ne subit pas un changement de composition de SERP.** C'est le signal le plus préoccupant de ce rapport : il oriente vers une dévaluation au niveau du site, pas vers une SERP plus dense.

La position pondérée des requêtes de marque passe de **3,3 à 10,7**.

### 4.5 Toutes les pages, sans exception

| Page | Avant | Maintenant | Δ |
|---|---|---|---|
| `/couvreur-eysines` | 17,6 | **45,9** | +28,3 |
| `/traitement-toiture-bordeaux` | 24,7 | 51,0 | +26,3 |
| `/urgence-fuite-toiture-bordeaux` | 12,1 | 36,7 | +24,6 |
| `/couvreur-talence` | 18,6 | 41,1 | +22,5 |
| `/nettoyage-toiture-bordeaux` | 25,3 | 47,6 | +22,3 |
| `/couvreur-arcachon` | 11,7 | 32,7 | +21,0 |
| `/traitement-hydrofuge-toiture-bordeaux` | 14,1 | 32,1 | +18,1 |
| `/couvreur-bordeaux` | 29,2 | 46,8 | +17,6 |
| **`/`** | 26,8 | **37,5** | +10,8 |

Les impressions quotidiennes de la home passent de 83,1 à 42,6. Elle conserve ses 9 clics attribués — c'est la seule chose qui tient.

### 4.6 Les tendances sur 90 jours

| Série | Pente | R² | 25/10 | 11/10 | 05/09 |
|---|---|---|---|---|---|
| clics | −0,01/j | 0,03 | −0,00 | −0,01 | −0,00 |
| **impressions** | **−4,99/j** | **0,51** | −4,51 · 0,40 | −1,66 · 0,06 | +0,42 · 0,00 |
| **position** | **+0,21/j** | **0,62** | +0,05 · 0,18 | +0,05 · 0,20 | +0,15 · 0,79 |

**La tendance de position est désormais la plus forte jamais mesurée sur cette propriété** (R² 0,62). Au 25 octobre elle était encore noyée (R² 0,18) parce que la dégradation était trop récente. Elle ne l'est plus.

### 4.7 Ce qui reste comparé à l'an dernier

| | 28 j n-1 | 28 j |
|---|---|---|
| Clics | 13 | **29** (+123 %) |
| Impressions | 3 681 | **6 111** (+66 %) |
| **Position** | **33,8** | **32,7** |

**L'avantage de position sur l'an dernier a disparu.** En octobre, le site était 8,8 rangs devant sa position de l'an passé. Il est aujourd'hui à 1,1 rang — autant dire au même niveau. Il reste devant en volume de clics et d'impressions, mais le gain de classement d'un an de travail est effacé.

### 4.8 Les autres analyses

- **Quick wins** : **4 requêtes** contre 13 au dernier audit et 21 il y a un mois. Plafond théorique **0,0 clic** : il ne reste plus rien dans la bande 4-15 à exploiter. C'est la traduction directe de §4.3.
- **Cannibalisation** : 48 requêtes multi-pages, **0 critique**, 43 à surveiller. Mécaniquement en baisse (moins de requêtes servies). **Rien à signaler.**
- **Pages mortes** : 19 pages ≥100 imp / 0 clic (était 23), **16 pages à position > 30** (était 13). La hausse des pages hors course est le symptôme, pas la cause.
- **Requêtes gagnées / perdues** : 0 et 0 au-dessus du seuil. Le jeu de requêtes se contracte sans rupture nette.
- **Mobile vs desktop** : desktop 75,1 % des impressions (pos 27,1, CTR 0,11 %), mobile 24,6 % (pos 19,0, CTR 0,34 %). Stable. **Rien à signaler.**
- **Pollution géographique** : hors France 17,2 %, sous le seuil de 25 %. **Rien à signaler.**
- **Apparences** : PRODUCT_SNIPPETS seule, 3 clics / 1 147 impressions. Aucune apparence perdue. **Rien à signaler.**
- **Recherche Images** : 9 clics / 6 733 impressions sur 90 j. Inchangé.
- **Deux pages en gain** : `/realisations/creation-entablement-cheneau-zinc-bordeaux-2024` (0 → 4 clics, pos 8,4) et `/realisations/creation-capot-zinc-etancheite-cheminee-pessac-2024` (0 → 2 clics, pos 6,1). Les seules.

---

## 5. Indexation — première perte de pages

| État (top 50 par impressions) | 25/10 | 16/11 |
|---|---|---|
| Submitted and indexed | 49 | **46** |
| Crawled – currently not indexed | 1 | **4** |

| Page désindexée | Dernier crawl |
|---|---|
| `/reparation-toiture-pessac` | 2026-07-03 |
| `/reparation-toiture-merignac` | 2026-07-03 |
| `/reparation-toiture-talence` | 2026-07-03 |
| `/capotage-toiture-bordeaux` | 2026-07-03 |

**Les quatre ont le même dernier crawl : le 3 juillet.** Elles n'ont pas été revisitées depuis 4 mois et demi — c'est-à-dire depuis juste avant la refonte de masse du 5 juillet. Google les a crawlées une fois, n'est jamais revenu, et vient de décider de ne plus les garder.

**Le reste est sain** : 0 anomalie de canonique (septième audit consécutif), `robotsTxtState` ALLOWED et `pageFetchState` SUCCESSFUL sur les 50, sitemap téléchargé le 15/11 sans erreur. **10 pages sur 50 recrawlées depuis le 1er novembre.**

---

## 6. Où en est le raisonnement sur la cause

| # | Hypothèse | Statut |
|---|---|---|
| 1 | Changement sur le site | **Écartée** — aucun déploiement depuis le 19/10, rien de cassé techniquement |
| 2 | Action manuelle / sécurité | **Écartée** — vérifié dans l'interface le 25/10 |
| 3 | Densification par AI Overview | **Écartée** — présence IA plate autour du 13/10, et en recul absolu |
| 4 | Densification du pack local | **Affaiblie** — elle n'expliquerait ni l'effondrement de la bande 1-3 (−83 %), ni la perte de rang sur les requêtes de marque |
| 5 | **Dévaluation algorithmique au niveau du site** | **Renforcée** — c'est la seule hypothèse compatible avec : toutes les bandes touchées, toutes les pages touchées, la marque touchée, et un début de désindexation |

**Je ne peux toujours pas prouver la cause.** Mais la forme du mouvement a changé entre le 25 octobre et aujourd'hui, et elle écarte les explications de composition de SERP.

Ce qu'on sait de faux côté site, sans savoir si c'est lié : **une ancienneté affichée à 132 endroits que le registre contredit** (2005 déclaré, 2019 réel) et **un code d'activité qui ne correspond pas au métier exercé**. Ce sont deux incohérences vérifiables entre ce que le site affirme et ce que les sources publiques disent de l'entreprise.

---

## 7. Annexe

| Métrique | Formule |
|---|---|
| Part anonymisée | `1 − (Σ clics des lignes query) / (clics totaux sans dimension)` |
| Significativité | loi de Poisson, `λ = taux_avant × jours_après`, test unilatéral `P(X ≤ observé)` |
| Position pondérée | `Σ (position × impressions) / Σ impressions` |
| Décomposition Δclics | `Δimpressions × ctr_préc + impressions × Δctr` |
| Régression 90 j | moindres carrés sur la série journalière, 3 derniers jours exclus |
| Distribution par bande | impressions normalisées par jour, couples requête × page, hors requêtes contenant le domaine du concurrent |

**Réserve** : 29 clics sur 28 jours, 69 % d'anonymisation, 9 clics attribués. Le diagnostic repose sur les positions et les impressions, pas sur les clics par requête.

**Prochain contrôle : 2026-12-14.**
