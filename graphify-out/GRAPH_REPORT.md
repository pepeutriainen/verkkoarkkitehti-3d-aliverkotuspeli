# Graph Report - IP-submaskpeli  (2026-10-26)

## Corpus Check
- 33 files · ~510,445 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2062 nodes · 4054 edges · 160 communities (57 shown, 103 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 98 edges (avg confidence: 0.6)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0e347594`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- nodes.js
- state.js
- ui.js
- game.js
- scene.js
- copy
- SKILL.md
- teaching.js
- cables.js
- network.js
- i
- Mh
- three.min.js
- updateMatrixWorld
- vt
- en
- St
- tn
- Lt
- caveman.md
- rules/graphify.md
- studio_standards.md
- workflows/graphify.md
- .multiplyScalar
- Lc
- FBXTreeParser
- CyberTerminal
- no
- Kh
- xc
- se
- Ne
- yc
- BinaryReader
- GLTFLightsExtension
- sn
- dc
- jt
- Ce
- .updateProjectionMatrix
- Hi
- GLTFLoader.js
- course_generator.js
- pt
- yt
- .test
- nl
- fe
- .loadMaterial
- ls
- GLTFParser
- jc
- _fromTexture
- nc
- ec
- yo
- re
- AnimationParser
- fflate.min.js
- FBXLoader.js
- TextParser
- GeometryParser
- .toJSON
- qn
- ml
- .fromArray
- cl
- ia
- SoundEngine
- fa
- AchievementSystem
- bl
- eh
- .setAttribute
- .loadTextureImage
- 🌐 Subnet Architect – Verkkoarkkitehti
- GLTFLoader
- ii
- .apply
- wo
- _o
- At
- ds
- ct
- an
- .setFromMatrixPosition
- Tt
- mi
- Et
- fl
- load
- dl
- AGENTS.md
- zl
- GLTFMeshStandardSGMaterial
- GEMINI.md
- .toArray
- ms
- GLTFCubicSplineInterpolant
- Al
- Aa
- el
- GLTFMaterialsUnlitExtension
- pl
- ic
- sc
- GLTFMeshoptCompression
- ss
- us
- ws
- tc
- uc
- vl
- Wl
- ca
- cs
- Zc
- Do
- hs
- qo
- Rs
- uo
- zo
- Ba
- .fromJSON
- .constructor
- cn
- fn
- hn
- .setHSL
- .subVectors
- on
- pn
- Ql
- Ra
- Rl
- Ll
- Ah
- re
- dn
- fs
- gl
- gs
- li
- ol
- mn
- sh
- un
- rc

## God Nodes (most connected - your core abstractions)
1. `copy()` - 124 edges
2. `Lt` - 72 edges
3. `CyberTerminal` - 53 edges
4. `vt` - 53 edges
5. `St` - 50 edges
6. `Ce` - 43 edges
7. `ws()` - 42 edges
8. `se` - 38 edges
9. `tn` - 38 edges
10. `At` - 36 edges

## Surprising Connections (you probably didn't know these)
- `ws()` --indirect_call--> `wt()`  [INFERRED]
  js/three/three.min.js → js/three/fflate.min.js
- `ParserState()` --indirect_call--> `mi()`  [INFERRED]
  js/three/OBJLoader.js → js/three/three.min.js
- `t()` --indirect_call--> `i()`  [INFERRED]
  js/three/fflate.min.js → js/three/three.min.js
- `ws()` --indirect_call--> `xt()`  [INFERRED]
  js/three/three.min.js → js/three/fflate.min.js
- `ws()` --indirect_call--> `Mt()`  [INFERRED]
  js/three/three.min.js → js/three/fflate.min.js

## Import Cycles
- None detected.

## Communities (160 total, 103 thin omitted)

### Community 0 - "nodes.js"
Cohesion: 0.16
Nodes (27): applyEnterpriseCeilingAp(), applyModelToNode(), applyProceduralLaptop(), applyProceduralOffice(), applyProceduralPc(), assignDhcpIp(), checkConnections(), createLabelTexture() (+19 more)

### Community 1 - "state.js"
Cohesion: 0.11
Nodes (17): activePackets, cableActionState, cables, DEVICE_RULES, disposeHierarchy(), disposeMaterial(), IP_REQUIRED_TYPES, keys (+9 more)

### Community 2 - "ui.js"
Cohesion: 0.10
Nodes (39): batchAssignZoneIps(), calcBackspace(), calcClear(), calcDot(), calcEquals(), calcInputQuick(), calcNum(), calcOp() (+31 more)

### Community 3 - "game.js"
Cohesion: 0.21
Nodes (7): clearWorld(), closeAdminModal(), goToMenu(), hashAdminCredentials(), loadLevel(), nextLevel(), submitAdminAuth()

### Community 4 - "scene.js"
Cohesion: 0.31
Nodes (10): animate(), createDataConfetti(), createSparks(), getConfettiResources(), getDomRefs(), getSparkResources(), initThreeJS(), onPointerDown() (+2 more)

### Community 5 - "copy"
Cohesion: 0.09
Nodes (8): clone(), copy(), pi(), _s(), update(), Vs, Xn(), yn()

### Community 6 - "SKILL.md"
Cohesion: 0.40
Nodes (4): Auto-Clarity, Boundaries, Intensity, Rules

### Community 7 - "teaching.js"
Cohesion: 0.17
Nodes (15): enrichHtml(), formatIpBinary(), formatOctetBinary(), RFC-1519, RFC-1918, RFC-3021, renderBinaryAndBlock(), renderEnterpriseStandardBlock() (+7 more)

### Community 8 - "cables.js"
Cohesion: 0.39
Nodes (7): connectNodes(), createCableVisual(), getCableError(), getPacketGeometry(), handleCableTool(), simulatePingPacket(), spawnPacket()

### Community 9 - "network.js"
Cohesion: 0.19
Nodes (17): RFC-3927, RFC-4632, calculateSubnetDetails(), cidrToMaskLong(), getBitwiseAndBreakdown(), getMagicNumber(), getSpecialIpType(), getWildcardMask() (+9 more)

### Community 10 - "i"
Cohesion: 0.16
Nodes (8): dispose(), ei, gn(), hl, i(), ps(), rt, yi()

### Community 13 - "three.min.js"
Cohesion: 0.04
Nodes (16): br(), bs, ci, Da, fi(), Ga, ln, mr() (+8 more)

### Community 14 - "updateMatrixWorld"
Cohesion: 0.19
Nodes (4): Si(), ti, updateMatrixWorld(), Yl

### Community 16 - "en"
Cohesion: 0.10
Nodes (6): bn(), t(), constructor(), Ea(), en, setDirection()

### Community 24 - ".multiplyScalar"
Cohesion: 0.11
Nodes (3): as(), parseObject(), rh

### Community 25 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 26 - "FBXTreeParser"
Cohesion: 0.11
Nodes (4): FBXTree, FBXTreeParser, generateTransform(), getEulerOrder()

### Community 28 - "no"
Cohesion: 0.11
Nodes (18): ao(), co(), eo(), ho(), io(), ja(), ka(), lo() (+10 more)

### Community 29 - "Kh"
Cohesion: 0.33
Nodes (7): compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), $h(), Kh(), qh(), tu()

### Community 38 - "dc"
Cohesion: 0.22
Nodes (3): dc, mc(), pc

### Community 42 - "Hi"
Cohesion: 0.12
Nodes (14): er(), Hi(), ji(), Jr(), ki(), kr(), nr(), qi() (+6 more)

### Community 43 - "GLTFLoader.js"
Cohesion: 0.14
Nodes (13): addMorphTargets(), addPrimitiveAttributes(), assignExtrasToUserData(), computeBounds(), createAttributesKey(), createDefaultMaterial(), createPrimitiveKey(), getNormalizedComponentScale() (+5 more)

### Community 44 - "course_generator.js"
Cohesion: 0.11
Nodes (20): ref_fs, applyFullOppiToTeachingFile(), fs, generateRuntimeEnricherCode(), RFC-791, path, TOPIC_ENRICHMENTS, calculateSubnet() (+12 more)

### Community 47 - ".test"
Cohesion: 0.22
Nodes (7): $c(), intersectObject(), intersectObjects(), Kc(), mt(), sl, _t

### Community 50 - ".loadMaterial"
Cohesion: 0.12
Nodes (4): GLTFMaterialsClearcoatExtension, GLTFMaterialsPbrSpecularGlossinessExtension, GLTFMaterialsTransmissionExtension, GLTFTextureTransformExtension

### Community 51 - "ls"
Cohesion: 0.11
Nodes (3): ls(), setFromCamera(), wh()

### Community 52 - "GLTFParser"
Cohesion: 0.23
Nodes (3): addUnknownExtensionsToUserData(), buildNodeHierachy(), GLTFParser

### Community 54 - "_fromTexture"
Cohesion: 0.16
Nodes (15): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), fromCubemap(), fromEquirectangular(), fromScene(), _fromTexture() (+7 more)

### Community 60 - "fflate.min.js"
Cohesion: 0.18
Nodes (18): At(), bt(), Ct(), Gt(), Ht(), It(), Kt(), Lt() (+10 more)

### Community 61 - "FBXLoader.js"
Cohesion: 0.21
Nodes (10): convertArrayBufferToString(), FBXLoader, getData(), getFbxVersion(), inject(), isFbxFormatASCII(), isFbxFormatBinary(), TODO: this is not correct - FBX calculates outer and inner angle in degrees (+2 more)

### Community 62 - "TextParser"
Cohesion: 0.28
Nodes (3): append(), parseNumberArray(), TextParser

### Community 71 - "fa"
Cohesion: 0.15
Nodes (3): fa, ta, Wn

### Community 72 - "AchievementSystem"
Cohesion: 0.23
Nodes (6): achievements, ACHIEVEMENTS_DATA, AchievementSystem, closeAchievementsModal(), openAchievementsModal(), unlockAchievement()

### Community 75 - ".setAttribute"
Cohesion: 0.11
Nodes (5): bo, fo(), ht(), mo(), po

### Community 76 - ".loadTextureImage"
Cohesion: 0.21
Nodes (3): GLTFTextureBasisUExtension, GLTFTextureWebPExtension, resolveURL()

### Community 79 - "🌐 Subnet Architect – Verkkoarkkitehti"
Cohesion: 0.17
Nodes (11): 💻 Asennus ja paikallinen käynnistys, 🎯 Esittely, 🚀 Jatkokehityssuunnitelma (Roadmap), 🖲️ Laitteet ja 3D-mallit, 📄 Lisenssi, 🎓 Pedagogiikka & CCNA Pro Master, ✨ Pääominaisuudet, 📖 Sisällysluettelo (+3 more)

### Community 82 - ".apply"
Cohesion: 0.22
Nodes (5): bind(), getValue(), hh, setValue(), uh()

### Community 83 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 87 - "ct"
Cohesion: 0.08
Nodes (5): bt, ct(), es(), qc, Xe()

### Community 92 - "mi"
Cohesion: 0.22
Nodes (4): OBJLoader, ParserState(), gi(), mi()

### Community 95 - "load"
Cohesion: 0.21
Nodes (5): load(), oc, parseImages(), ul, vc

### Community 97 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): 1. Kieli & Kommunikaatio (Token-Optimointi), 2. IT Studio -laatustandardit (Professional Engineering), 3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu), 4. Git & Versiohallinta

### Community 101 - "GEMINI.md"
Cohesion: 0.40
Nodes (4): 1. Kieli & Kommunikaatio (Token-Optimointi), 2. IT Studio -laatustandardit (Professional Engineering), 3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu), 4. Git & Versiohallinta

### Community 115 - "ws"
Cohesion: 0.15
Nodes (4): _a, ft(), ni, ws()

### Community 130 - ".fromJSON"
Cohesion: 0.31
Nodes (6): bindSkeletons(), parse(), parseAnimations(), parseGeometries(), parseShapes(), parseSkeletons()

### Community 135 - ".setHSL"
Cohesion: 0.33
Nodes (3): dt(), Qe(), ut()

## Knowledge Gaps
- **75 isolated node(s):** `ACHIEVEMENTS_DATA`, `achievements`, `audio`, `RFC-791`, `RFC-1519` (+70 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **103 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `i()` connect `i` to `.constructor`, `copy`, `dc`, `ol`, `.subVectors`, `eh`, `.setAttribute`, `Hi`, `three.min.js`, `mi`, `en`, `ls`, `uc`, `FBXTreeParser`, `no`, `load`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Why does `ls()` connect `ls` to `GLTFMeshoptCompression`, `i`, `GLTFParser`, `three.min.js`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `FBXTreeParser` connect `FBXTreeParser` to `FBXLoader.js`?**
  _High betweenness centrality (0.086) - this node is a cross-community bridge._
- **What connects `ACHIEVEMENTS_DATA`, `achievements`, `audio` to the rest of the system?**
  _75 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `state.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `ui.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09951690821256039 - nodes in this community are weakly interconnected._
- **Should `copy` be split into smaller, more focused modules?**
  _Cohesion score 0.08536585365853659 - nodes in this community are weakly interconnected._