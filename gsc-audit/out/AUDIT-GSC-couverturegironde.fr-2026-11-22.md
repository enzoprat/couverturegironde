# Audit Search Console — couverturegironde.fr
**Propriété** : `sc-domain:couverturegironde.fr` (propriété Domaine)
**Date** : 2026-11-22 · **Audit précédent** : 2026-11-16
**Fenêtres** : 28 j = 2026-10-22 → 2026-11-19 · précédents = 2026-09-24 → 2026-10-22 · n-1 = 2025-10-22 → 2025-11-19 · 90 j = 2026-08-21 → 2026-11-19

> **Deux changements dans la fenêtre.** Les 3 corrections du 25/10 ont enfin été déployées **le 16 novembre** — soit 3 jours de données seulement, bien trop peu pour en juger. Et la correction « 2005 → 2019 » est commitée mais **toujours pas poussée**.

---

## 1. Ce que disent les chiffres

1. **Le site est passé sous son niveau de l'an dernier.** Position **35,1** contre **34,0** en n-1. En octobre il avait 8,8 rangs d'avance ; il est maintenant 1,1 rang **derrière**. Douze mois de travail sont effacés.
2. **Le trafic a été divisé par deux en un mois** : 51 → **24 clics**, impressions 9 463 → **5 209**.
3. **Aucun signe de stabilisation.** Position hebdomadaire : 33,6 (29/10) → 36,6 (06/11) → **39,0 (13/11)**. Septième semaine consécutive de baisse.
4. **Toutes les bandes de position se sont vidées.** Impressions/jour : positions 1-3 **−79 %**, 4-10 **−89 %**, 11-20 **−85 %**, 21-50 −48 %, et 51+ **+82 %**.
5. **La désindexation s'accélère : 7 pages** contre 4 il y a six jours et 1 il y a quatre semaines.

---

## 2. Fiabilité

| Contrôle | Valeur | 16/11 |
|---|---|---|
| Part anonymisée — clics | 70,8 % (7 attribués sur 24) | 69,0 % |
| Volumétrie 28 j | **315 requêtes**, 52 pages, **24 clics** | 331 / 54 / 29 |
| Seuils | imp ≥ **30** · clics ≥ **3** | idem |

Le jeu de requêtes continue de se contracter : 428 → 331 → **315** en trois audits.

**Non mesuré** : volet IA générative (dernier export le 25/10) · SERP et pack local.

---

## 3. Les actions

| # | Action | Preuve | Effort |
|---|---|---|---|
| 1 | **Pousser la correction « 2005 → 2019 ».** | Commitée le 16/11, toujours pas déployée. 189 affirmations fausses encore en ligne, dont une qui invite à « vérifier sur les registres ». | S |
| 2 | **Donner la date exacte du renommage de la fiche Google.** | Demandée au précédent audit, non fournie. **Aucune décision sur la fiche ne peut être prise sans elle.** L'historique des modifications est consultable dans l'interface GBP. | S |
| 3 | **Faire changer le code APE 4399C → 4391A/4391B.** | Le renommage de la fiche a été fait pour valider le Local Services. Le Local Services n'est pas validé, et le code d'activité déclaré est « maçonnerie ». **Le coût du renommage est payé, le bénéfice est nul.** | S côté site, semaines côté registre |
| 4 | **Décider du sort des 7 pages désindexées.** | 5 des 7 ont leur dernier crawl au 3-13 juillet. Google ne revient pas et vient de les lâcher. | M |
| 5 | **Contrôler le 2026-12-20.** | Quatre semaines après le déploiement du 16/11, délai minimal pour en mesurer l'effet. | S |

---

## 4. Le diagnostic

### 4.1 Sept semaines de baisse continue

| Semaine du | Clics | Impressions | Position |
|---|---|---|---|
| 28/09 | 10 | 2 648 | **19,5** |
| 05/10 | 17 | 2 299 | 21,1 |
| **12/10** | 11 | 2 093 | **26,4** ← rupture |
| 19/10 | 8 | 1 894 | 31,4 |
| 26/10 | 9 | 1 288 | 31,2 |
| 02/11 | 2 | 1 109 | 35,5 |
| 09/11 | 8 | 1 297 | **39,2** |
| 16/11 | 2 | 576 | 37,3 ← déploiement |

Contrôle de stabilisation sur les trois dernières semaines pleines :

| Période | Clics | Impressions | Position |
|---|---|---|---|
| 29/10 → 05/11 | 3 | 1 411 | 33,6 |
| 06/11 → 12/11 | 7 | 1 226 | 36,6 |
| 13/11 → 19/11 | 3 | 1 050 | **39,0** |

**Aucun palier.**

### 4.2 Les tendances sur 90 jours

| Série | Pente | R² | 16/11 | 25/10 | 11/10 |
|---|---|---|---|---|---|
| clics | −0,01/j | 0,05 | −0,01 · 0,03 | −0,00 | −0,01 |
| **impressions** | **−5,55/j** | **0,59** | −4,99 · 0,51 | −4,51 · 0,40 | −1,66 · 0,06 |
| **position** | **+0,26/j** | **0,71** | +0,21 · 0,62 | +0,05 · 0,18 | +0,05 · 0,20 |

**La tendance de position atteint R² 0,71** — la plus forte jamais mesurée sur cette propriété, dans le mauvais sens. Elle se renforce à chaque audit.

### 4.3 La distribution s'est vidée par le haut

Impressions par jour, hors bruit concurrent :

| Position | 29/09 → 12/10 | 06/11 → 19/11 | Δ |
|---|---|---|---|
| **1 – 3** | 11,6 | **2,4** | **−79 %** |
| **4 – 10** | 17,5 | **1,9** | **−89 %** |
| **11 – 20** | 54,9 | **8,4** | **−85 %** |
| 21 – 50 | 116,5 | 60,8 | −48 % |
| **51 +** | 28,1 | **51,4** | **+82 %** |

Il ne reste quasiment plus rien au-dessus de la position 20. Le site est désormais servi majoritairement au-delà de la 50ᵉ place.

### 4.4 La marque — partiellement remontée

| Semaine du | Position « couverture gironde » |
|---|---|
| 21/09 | **2,1** |
| 12/10 | 5,6 |
| 19/10 | 2,5 |
| **26/10** | **11,7** |
| 02/11 | **13,5** |
| 09/11 | **6,1** |
| 16/11 | **6,0** |

Le décrochage du 26 octobre s'est partiellement résorbé — la marque est revenue de 13,5 à 6,0. Mais elle reste **trois fois plus bas qu'en septembre** (2,1), et ses impressions sont tombées à 15 par semaine.

**C'est le seul indicateur du rapport qui s'améliore.**

### 4.5 Décomposition de la perte de clics

Δclics = **−27** · effet impressions **−22,9** · effet CTR **−4,1**

Les deux termes sont négatifs. Ce n'est plus un problème de volume compensé par un meilleur CTR comme en octobre — le CTR baisse aussi.

### 4.6 Ce qui reste

| Page | Clics | Impressions | Position |
|---|---|---|---|
| `/` | **10** | 1 266 | 38,4 |
| **`/ornements-toiture-bordeaux`** | **5** | 42 | **10,7** |
| `/realisations/creation-entablement-cheneau-zinc-bordeaux-2024` | 3 | 45 | 8,5 |
| `/realisations/creation-capot-zinc-etancheite-cheminee-pessac-2024` | 2 | 42 | 6,7 |
| `/a-propos` · `/couvreur-cenon` · `/urgence` · `/urgence-fuite-toiture-bordeaux` | 1 chacune | — | — |

**`/ornements-toiture-bordeaux` : 5 clics sur 42 impressions à position 10,7 — soit 11,9 % de CTR**, contre 0,26 % pour le site à cette position. Troisième audit consécutif où cette page se comporte normalement alors que tout le reste s'effondre. C'est la seule anomalie positive du dossier.

### 4.7 Les autres analyses

- **Quick wins** : 4 requêtes, inchangé. Il n'y a plus de gisement en position 4-15.
- **Cannibalisation** : 50 requêtes multi-pages, **0 critique**, 44 à surveiller. **Rien à signaler.**
- **Pages en perte** : la home (18 → 10 clics, position 27,8 → 38,4), `/ornements` (9 → 5), `/faitage-toiture-bordeaux` (3 → 0), `/a-propos` (3 → 1).
- **Requêtes perdues** : 1 (« zinguerie bordeaux »), gagnées : 0.
- **Pages mortes** : 21 pages ≥100 imp / 0 clic, 16 à position > 30. **Rien à signaler.**
- **Mobile vs desktop** : desktop 75,3 % (pos 28,1), mobile 24,4 % (pos 19,2). Stable. **Rien à signaler.**
- **Pollution géographique** : hors France 17,5 %, sous le seuil. **Rien à signaler.**
- **Apparences** : PRODUCT_SNIPPETS seule, 3 clics / 1 053 impressions. **Rien à signaler.**
- **Recherche Images** : 9 clics / 6 582 impressions sur 90 j. Stable — le seul canal qui ne bouge pas.

---

## 5. Indexation — la désindexation s'accélère

| | 25/10 | 16/11 | 22/11 |
|---|---|---|---|
| Submitted and indexed | 49 | 46 | **43** |
| Crawled – currently not indexed | 1 | 4 | **7** |

| Page lâchée | Dernier crawl |
|---|---|
| `/reparation-toiture-pessac` | 2026-07-03 |
| `/reparation-toiture-merignac` | 2026-07-03 |
| `/capotage-toiture-bordeaux` | 2026-07-03 |
| `/realisations/changement-closoir-ventile-faitage-andernos-les-bains-2024` | 2026-07-11 |
| `/realisations/toiture-bac-acier-merignac-2024` | 2026-07-12 |
| `/fuite-toiture-tempete-bordeaux` | 2026-07-13 |
| `/zinguerie-arcachon` | **2026-11-19** |

**Six des sept ont leur dernier crawl en juillet** — jamais revisitées depuis. La septième, `/zinguerie-arcachon`, a été crawlée le 19 novembre et **écartée quand même** : c'est la première page récemment vue que Google refuse d'indexer.

**Le reste est sain** : 0 anomalie de canonique (huitième audit consécutif), sitemap sans erreur, et **20 pages sur 50 recrawlées depuis le 16/11** — Googlebot est repassé après le déploiement.

---

## 6. État du raisonnement

| # | Hypothèse | Statut |
|---|---|---|
| 1 | Changement sur le site | **Écartée** — aucun déploiement entre le 19/10 et le 16/11 |
| 2 | Action manuelle / sécurité | **Écartée** — vérifié le 25/10 |
| 3 | AI Overview | **Écartée** — présence plate et en recul |
| 4 | Densification du pack local | **Écartée** — n'explique ni les bandes hautes ni la marque |
| 5 | **Renommage de la fiche Google** | **Hypothèse dominante pour la seconde vague** — la marque décroche le 26/10, dix jours après un renommage situé « mi-octobre ». Mais **la date exacte manque**, et le renommage ne peut pas expliquer la rupture du 13/10 qui lui est antérieure. |
| 6 | Dévaluation algorithmique | **Ouverte** — reste la seule explication possible pour la rupture du 13/10 |

**La cause n'est toujours pas établie.** Il est vraisemblable qu'il y ait **deux événements distincts** : une dégradation algorithmique au 13 octobre, puis une perte d'entité liée au renommage de la fiche autour du 26 octobre, qui s'additionnent.

Le renommage a été fait pour obtenir la validation Local Services. Elle n'a jamais été obtenue — probablement parce que le code APE déclaré est « maçonnerie générale » et non « couverture ». **Le site paie le coût du renommage sans en avoir le bénéfice.**

---

## 7. Annexe

| Métrique | Formule |
|---|---|
| Part anonymisée | `1 − (Σ clics des lignes query) / (clics totaux sans dimension)` |
| Position pondérée | `Σ (position × impressions) / Σ impressions` |
| Décomposition Δclics | `Δimpressions × ctr_préc + impressions × Δctr` |
| Régression 90 j | moindres carrés, 3 derniers jours exclus |
| Distribution par bande | impressions normalisées par jour, couples requête × page, hors requêtes contenant le domaine du concurrent |

**Réserve** : 24 clics sur 28 jours, 70,8 % d'anonymisation, **7 clics attribués**. Le diagnostic repose sur les positions et les impressions.

**Prochain contrôle : 2026-12-20.**
