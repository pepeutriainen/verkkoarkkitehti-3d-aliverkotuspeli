# Graph Report - IP-submaskpeli  (2026-09-28)

## Corpus Check
- 32 files · ~501,331 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2035 nodes · 4015 edges · 144 communities (56 shown, 88 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 90 edges (avg confidence: 0.61)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bf3fee8e`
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
- update
- three.min.js
- updateMatrixWorld
- vt
- .applyMatrix4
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
- constructor
- xc
- se
- Ne
- .computeVertexNormals
- .getCamera
- BinaryReader
- GLTFLightsExtension
- sn
- bl
- jt
- Ce
- .updateProjectionMatrix
- Hi
- GLTFLoader.js
- temp.js
- pt
- yt
- .test
- nl
- .fromArray
- .loadMaterial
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
- .invert
- .toArray
- cl
- ia
- SoundEngine
- AchievementSystem
- eh
- .setAttribute
- .loadTextureImage
- rh
- 🌐 Subnet Architect – Verkkoarkkitehti
- GLTFLoader
- ii
- ta
- wo
- _o
- At
- parseImages
- ct
- fs
- .setFromMatrixPosition
- Tt
- OBJLoader
- Et
- fl
- load
- dl
- AGENTS.md
- GLTFMeshStandardSGMaterial
- ls
- GEMINI.md
- .intersectsTriangle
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
- .subVectors
- on
- pn
- Ql
- Ra
- re
- ol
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
- `ParserState()` --indirect_call--> `mi()`  [INFERRED]
  js/three/OBJLoader.js → js/three/three.min.js
- `ws()` --indirect_call--> `wt()`  [INFERRED]
  js/three/three.min.js → js/three/fflate.min.js
- `t()` --indirect_call--> `i()`  [INFERRED]
  js/three/fflate.min.js → js/three/three.min.js
- `constructor()` --indirect_call--> `t()`  [INFERRED]
  js/three/three.min.js → js/three/fflate.min.js
- `ws()` --indirect_call--> `xt()`  [INFERRED]
  js/three/three.min.js → js/three/fflate.min.js

## Import Cycles
- None detected.

## Communities (144 total, 88 thin omitted)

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
Cohesion: 0.15
Nodes (4): clone(), copy(), go, Vs

### Community 6 - "SKILL.md"
Cohesion: 0.40
Nodes (4): Auto-Clarity, Boundaries, Intensity, Rules

### Community 7 - "teaching.js"
Cohesion: 0.22
Nodes (8): RFC-1519, RFC-1918, RFC-3021, TEACHING_CONTENT, TEACHING_PART_1, TEACHING_PART_2, TEACHING_PART_3, TEACHING_PART_EXTENDED

### Community 8 - "cables.js"
Cohesion: 0.39
Nodes (7): connectNodes(), createCableVisual(), getCableError(), getPacketGeometry(), handleCableTool(), simulatePingPacket(), spawnPacket()

### Community 9 - "network.js"
Cohesion: 0.19
Nodes (17): RFC-3927, RFC-4632, RFC-791, calculateSubnetDetails(), cidrToMaskLong(), getBitwiseAndBreakdown(), getMagicNumber(), getSpecialIpType() (+9 more)

### Community 10 - "i"
Cohesion: 0.23
Nodes (5): ei, hl, i(), ps(), rt

### Community 12 - "update"
Cohesion: 0.13
Nodes (10): dispose(), fi(), Mh, ni, pi(), update(), wi(), Xn() (+2 more)

### Community 13 - "three.min.js"
Cohesion: 0.03
Nodes (16): an, br(), bs, dn, gs, li(), ln, mn (+8 more)

### Community 14 - "updateMatrixWorld"
Cohesion: 0.15
Nodes (3): _s(), updateMatrixWorld(), Yl

### Community 16 - ".applyMatrix4"
Cohesion: 0.24
Nodes (3): Ea(), wh(), Wn

### Community 18 - "tn"
Cohesion: 0.07
Nodes (5): dt(), $e(), Qe(), tn, ut()

### Community 25 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 26 - "FBXTreeParser"
Cohesion: 0.11
Nodes (4): FBXTree, FBXTreeParser, generateTransform(), getEulerOrder()

### Community 28 - "no"
Cohesion: 0.11
Nodes (18): ao(), co(), eo(), ho(), io(), ja(), ka(), lo() (+10 more)

### Community 29 - "constructor"
Cohesion: 0.27
Nodes (10): compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), constructor(), $h(), Kh(), qh(), setDirection() (+2 more)

### Community 38 - "bl"
Cohesion: 0.11
Nodes (4): bl, dc, mc(), pc

### Community 42 - "Hi"
Cohesion: 0.13
Nodes (13): er(), Hi(), ji(), Jr(), ki(), kr(), nr(), qi() (+5 more)

### Community 43 - "GLTFLoader.js"
Cohesion: 0.14
Nodes (13): addMorphTargets(), addPrimitiveAttributes(), assignExtrasToUserData(), computeBounds(), createAttributesKey(), createDefaultMaterial(), createPrimitiveKey(), getNormalizedComponentScale() (+5 more)

### Community 44 - "temp.js"
Cohesion: 0.50
Nodes (3): ref_fs, fs, txt

### Community 47 - ".test"
Cohesion: 0.22
Nodes (7): $c(), intersectObject(), intersectObjects(), Kc(), mt(), sl, _t

### Community 48 - "nl"
Cohesion: 0.06
Nodes (5): il(), Ll, ml, nl, Rl

### Community 50 - ".loadMaterial"
Cohesion: 0.12
Nodes (4): GLTFMaterialsClearcoatExtension, GLTFMaterialsPbrSpecularGlossinessExtension, GLTFMaterialsTransmissionExtension, GLTFTextureTransformExtension

### Community 52 - "GLTFParser"
Cohesion: 0.23
Nodes (3): addUnknownExtensionsToUserData(), buildNodeHierachy(), GLTFParser

### Community 53 - "jc"
Cohesion: 0.05
Nodes (5): bind(), bindSkeletons(), getValue(), jc, yc

### Community 54 - "_fromTexture"
Cohesion: 0.16
Nodes (15): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), fromCubemap(), fromEquirectangular(), fromScene(), _fromTexture() (+7 more)

### Community 56 - "ec"
Cohesion: 0.14
Nodes (3): as(), ec, jn()

### Community 60 - "fflate.min.js"
Cohesion: 0.19
Nodes (17): At(), bn(), bt(), Gt(), Ht(), It(), Kt(), Lt() (+9 more)

### Community 61 - "FBXLoader.js"
Cohesion: 0.21
Nodes (10): convertArrayBufferToString(), FBXLoader, getData(), getFbxVersion(), inject(), isFbxFormatASCII(), isFbxFormatBinary(), TODO: this is not correct - FBX calculates outer and inner angle in degrees (+2 more)

### Community 62 - "TextParser"
Cohesion: 0.28
Nodes (3): append(), parseNumberArray(), TextParser

### Community 67 - ".toArray"
Cohesion: 0.14
Nodes (3): fh, la, oi()

### Community 72 - "AchievementSystem"
Cohesion: 0.23
Nodes (6): achievements, ACHIEVEMENTS_DATA, AchievementSystem, closeAchievementsModal(), openAchievementsModal(), unlockAchievement()

### Community 75 - ".setAttribute"
Cohesion: 0.05
Nodes (19): t(), Ah, bo, ci, Da, en, fo(), Ga (+11 more)

### Community 76 - ".loadTextureImage"
Cohesion: 0.21
Nodes (3): GLTFTextureBasisUExtension, GLTFTextureWebPExtension, resolveURL()

### Community 79 - "🌐 Subnet Architect – Verkkoarkkitehti"
Cohesion: 0.17
Nodes (11): 💻 Asennus ja paikallinen käynnistys, 🎯 Esittely, 🚀 Jatkokehityssuunnitelma (Roadmap), 🖲️ Laitteet ja 3D-mallit, 📄 Lisenssi, 🎓 Pedagogiikka & CCNA Pro Master, ✨ Pääominaisuudet, 📖 Sisällysluettelo (+3 more)

### Community 83 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 85 - "At"
Cohesion: 0.05
Nodes (4): At, ds(), fe, ge

### Community 87 - "ct"
Cohesion: 0.06
Nodes (6): bt, ct(), es(), qc, Xe(), zl

### Community 88 - "fs"
Cohesion: 0.20
Nodes (3): fs, gl, $l

### Community 97 - "AGENTS.md"
Cohesion: 0.40
Nodes (4): 1. Kieli & Kommunikaatio (Token-Optimointi), 2. IT Studio -laatustandardit (Professional Engineering), 3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu), 4. Git & Versiohallinta

### Community 101 - "GEMINI.md"
Cohesion: 0.40
Nodes (4): 1. Kieli & Kommunikaatio (Token-Optimointi), 2. IT Studio -laatustandardit (Professional Engineering), 3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu), 4. Git & Versiohallinta

### Community 115 - "ws"
Cohesion: 0.17
Nodes (4): _a, ft(), setValue(), ws()

### Community 130 - ".fromJSON"
Cohesion: 0.32
Nodes (5): parse(), parseAnimations(), parseGeometries(), parseShapes(), parseSkeletons()

## Knowledge Gaps
- **67 isolated node(s):** `ACHIEVEMENTS_DATA`, `achievements`, `audio`, `RFC-791`, `RFC-1519` (+62 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **88 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `i()` connect `i` to `.getCamera`, `.constructor`, `ls`, `copy`, `bl`, `ol`, `.subVectors`, `Hi`, `.setAttribute`, `update`, `three.min.js`, `updateMatrixWorld`, `uc`, `FBXTreeParser`, `no`, `constructor`, `load`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Why does `ls()` connect `ls` to `i`, `three.min.js`, `GLTFMeshoptCompression`, `.getX`, `GLTFParser`?**
  _High betweenness centrality (0.090) - this node is a cross-community bridge._
- **Why does `FBXTreeParser` connect `FBXTreeParser` to `FBXLoader.js`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **What connects `ACHIEVEMENTS_DATA`, `achievements`, `audio` to the rest of the system?**
  _67 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `state.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Should `ui.js` be split into smaller, more focused modules?**
  _Cohesion score 0.09951690821256039 - nodes in this community are weakly interconnected._
- **Should `update` be split into smaller, more focused modules?**
  _Cohesion score 0.12631578947368421 - nodes in this community are weakly interconnected._