# Graph Report - IP-submaskpeli  (2026-09-25)

## Corpus Check
- 32 files · ~500,433 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2146 nodes · 4981 edges · 123 communities (63 shown, 60 thin omitted)
- Extraction: 94% EXTRACTED · 6% INFERRED · 0% AMBIGUOUS · INFERRED: 309 edges (avg confidence: 0.85)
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
- constructor
- SKILL.md
- teaching.js
- cables.js
- network.js
- ws
- pi
- three.min.js
- ml
- vt
- zl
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
- ya
- es
- xc
- se
- Ne
- jc
- update
- BinaryReader
- mc
- sn
- bl
- jt
- Ce
- Kn
- gt
- GLTFLoader.js
- temp.js
- pt
- yt
- $c
- nl
- .getDependency
- .assignTexture
- ls
- GLTFParser
- yc
- _sceneToCubeUV
- nc
- copy
- yo
- re
- AnimationParser
- fflate.min.js
- FBXLoader.js
- TextParser
- GeometryParser
- .toJSON
- .applyMatrix4
- bind
- .toArray
- .parse
- ia
- SoundEngine
- Mh
- AchievementSystem
- en
- eh
- .setAttribute
- .loadTextureImage
- rh
- 🌐 Subnet Architect – Verkkoarkkitehti
- GLTFLoader
- bt
- fo
- wo
- Na
- At
- hl
- qc
- ct
- updateMatrixWorld
- qo
- Tt
- OBJLoader
- Et
- fl
- e
- .fromArray
- GLTFMaterialsPbrSpecularGlossinessExtension
- ge
- ms
- Rl
- Al
- .constructor
- el
- Ll
- pl
- ic
- sc
- ts
- kl
- Xe
- Zc
- .fromJSON
- .constructor
- .subVectors
- re
- ol
- rc

## God Nodes (most connected - your core abstractions)
1. `Lt` - 135 edges
2. `copy()` - 130 edges
3. `vt` - 90 edges
4. `ws()` - 69 edges
5. `tn` - 65 edges
6. `St` - 60 edges
7. `Ce` - 59 edges
8. `CyberTerminal` - 53 edges
9. `sn` - 53 edges
10. `se` - 49 edges

## Surprising Connections (you probably didn't know these)
- `3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu)` --references--> `calcUpdateScreen()`  [INFERRED]
  AGENTS.md → js/ui.js
- `3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu)` --references--> `calcUpdateScreen()`  [INFERRED]
  GEMINI.md → js/ui.js
- `3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu)` --references--> `checkConnections()`  [INFERRED]
  AGENTS.md → js/nodes.js
- `3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu)` --references--> `checkConnections()`  [INFERRED]
  GEMINI.md → js/nodes.js
- `bt()` --indirect_call--> `X()`  [INFERRED]
  js/three/fflate.min.js → js/three/three.min.js

## Import Cycles
- None detected.

## Communities (123 total, 60 thin omitted)

### Community 0 - "nodes.js"
Cohesion: 0.10
Nodes (31): 1. Kieli & Kommunikaatio (Token-Optimointi), 2. IT Studio -laatustandardit (Professional Engineering), 3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu), 4. Git & Versiohallinta, 1. Kieli & Kommunikaatio (Token-Optimointi), 2. IT Studio -laatustandardit (Professional Engineering), 3. Graphify Look Out (Arkkitehtuurikartoitus & Vertailu), 4. Git & Versiohallinta (+23 more)

### Community 1 - "state.js"
Cohesion: 0.11
Nodes (17): activePackets, cableActionState, cables, DEVICE_RULES, disposeHierarchy(), disposeMaterial(), IP_REQUIRED_TYPES, keys (+9 more)

### Community 2 - "ui.js"
Cohesion: 0.10
Nodes (39): batchAssignZoneIps(), calcBackspace(), calcClear(), calcDot(), calcEquals(), calcInputQuick(), calcNum(), calcOp() (+31 more)

### Community 3 - "game.js"
Cohesion: 0.19
Nodes (7): clearWorld(), closeAdminModal(), goToMenu(), hashAdminCredentials(), loadLevel(), nextLevel(), submitAdminAuth()

### Community 4 - "scene.js"
Cohesion: 0.31
Nodes (10): animate(), createDataConfetti(), createSparks(), getConfettiResources(), getDomRefs(), getSparkResources(), initThreeJS(), onPointerDown() (+2 more)

### Community 5 - "constructor"
Cohesion: 0.17
Nodes (24): br(), constructor(), d(), u(), i(), y(), t(), gi() (+16 more)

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

### Community 10 - "ws"
Cohesion: 0.14
Nodes (13): ei, s(), C(), f(), rt, ws(), Ct(), Dt() (+5 more)

### Community 12 - "pi"
Cohesion: 0.21
Nodes (8): dispose(), ni, pi(), p(), Tt(), Xn(), yi(), i()

### Community 13 - "three.min.js"
Cohesion: 0.04
Nodes (30): bi(), bs, er(), gn(), Hi(), hr(), ir(), ji() (+22 more)

### Community 18 - "tn"
Cohesion: 0.06
Nodes (8): bo, dt(), $e(), is(), Qe(), ss(), tn, ut()

### Community 24 - ".multiplyScalar"
Cohesion: 0.12
Nodes (4): as(), S(), A(), ht()

### Community 25 - "Lc"
Cohesion: 0.08
Nodes (4): bc, getInput(), getOutput(), Lc

### Community 28 - "ya"
Cohesion: 0.08
Nodes (22): Ah, ao(), co(), eo(), fh, go, hh, ho() (+14 more)

### Community 34 - "update"
Cohesion: 0.11
Nodes (15): fi(), v(), mi(), g(), m(), y(), V(), update() (+7 more)

### Community 37 - "sn"
Cohesion: 0.05
Nodes (11): an, cn, dn, fn, hn, ln, on, pn (+3 more)

### Community 40 - "Ce"
Cohesion: 0.06
Nodes (9): Ce, fa, $l, parseObject(), sh, ta, Vs, Wl (+1 more)

### Community 41 - "Kn"
Cohesion: 0.14
Nodes (3): fs, Jl, Kn

### Community 42 - "gt"
Cohesion: 0.13
Nodes (28): ds(), F(), G(), k(), V(), s(), F(), G() (+20 more)

### Community 43 - "GLTFLoader.js"
Cohesion: 0.17
Nodes (9): computeBounds(), createAttributesKey(), createDefaultMaterial(), createPrimitiveKey(), getNormalizedComponentScale(), GLTFCubicSplineInterpolant, GLTFRegistry(), toTrianglesDrawMode() (+1 more)

### Community 44 - "temp.js"
Cohesion: 0.40
Nodes (3): ref_fs, fs, txt

### Community 47 - "$c"
Cohesion: 0.83
Nodes (4): $c(), intersectObject(), intersectObjects(), Kc()

### Community 49 - ".getDependency"
Cohesion: 0.29
Nodes (5): addMorphTargets(), addPrimitiveAttributes(), assignAttributeAccessor(), buildNodeHierachy(), createDracoPrimitive()

### Community 50 - ".assignTexture"
Cohesion: 0.17
Nodes (3): GLTFMaterialsClearcoatExtension, GLTFMaterialsUnlitExtension, GLTFTextureTransformExtension

### Community 52 - "GLTFParser"
Cohesion: 0.20
Nodes (4): addUnknownExtensionsToUserData(), assignExtrasToUserData(), GLTFLightsExtension, GLTFParser

### Community 54 - "_sceneToCubeUV"
Cohesion: 0.11
Nodes (22): _allocateTargets(), _applyPMREM(), _blur(), _cleanup(), compileCubemapShader(), compileEquirectangularShader(), _compileMaterial(), fromCubemap() (+14 more)

### Community 56 - "copy"
Cohesion: 0.12
Nodes (5): copy(), ec, jn(), _s(), n()

### Community 60 - "fflate.min.js"
Cohesion: 0.17
Nodes (18): At(), bn(), bt(), Ct(), Gt(), Ht(), It(), Kt() (+10 more)

### Community 61 - "FBXLoader.js"
Cohesion: 0.21
Nodes (11): convertArrayBufferToString(), FBXLoader, getData(), getFbxVersion(), inject(), isFbxFormatASCII(), read(), isFbxFormatBinary() (+3 more)

### Community 62 - "TextParser"
Cohesion: 0.28
Nodes (3): append(), parseNumberArray(), TextParser

### Community 63 - "GeometryParser"
Cohesion: 0.22
Nodes (3): generateTransform(), GeometryParser, getEulerOrder()

### Community 64 - ".toJSON"
Cohesion: 0.15
Nodes (3): ac, r(), tc

### Community 65 - ".applyMatrix4"
Cohesion: 0.16
Nodes (3): Ea(), qn, h()

### Community 66 - "bind"
Cohesion: 0.80
Nodes (3): bind(), getValue(), setValue()

### Community 68 - ".parse"
Cohesion: 0.22
Nodes (3): GLTFBinaryExtension, GLTFDracoMeshCompressionExtension, GLTFMeshQuantizationExtension

### Community 72 - "AchievementSystem"
Cohesion: 0.23
Nodes (6): achievements, ACHIEVEMENTS_DATA, AchievementSystem, closeAchievementsModal(), openAchievementsModal(), unlockAchievement()

### Community 73 - "en"
Cohesion: 0.13
Nodes (4): en, Ga, Si(), ti

### Community 75 - ".setAttribute"
Cohesion: 0.15
Nodes (6): ca, ci, v(), mn, i(), yn()

### Community 76 - ".loadTextureImage"
Cohesion: 0.23
Nodes (3): GLTFTextureBasisUExtension, GLTFTextureWebPExtension, resolveURL()

### Community 79 - "🌐 Subnet Architect – Verkkoarkkitehti"
Cohesion: 0.17
Nodes (11): 💻 Asennus ja paikallinen käynnistys, 🎯 Esittely, 🚀 Jatkokehityssuunnitelma (Roadmap), 🖲️ Laitteet ja 3D-mallit, 📄 Lisenssi, 🎓 Pedagogiikka & CCNA Pro Master, ✨ Pääominaisuudet, 📖 Sisällysluettelo (+3 more)

### Community 80 - "GLTFLoader"
Cohesion: 0.14
Nodes (3): GLTFLoader, GLTFMaterialsTransmissionExtension, GLTFMeshoptCompression

### Community 81 - "bt"
Cohesion: 0.17
Nodes (5): bt, ii, li(), parseTextures(), Ra

### Community 82 - "fo"
Cohesion: 0.24
Nodes (4): fo(), mo(), l(), po

### Community 83 - "wo"
Cohesion: 0.18
Nodes (3): jo, wo, xo

### Community 84 - "Na"
Cohesion: 0.20
Nodes (5): Ba, Ko, Na, _o, to()

### Community 86 - "hl"
Cohesion: 0.28
Nodes (4): hl, parseImages(), sl, ul

### Community 89 - "updateMatrixWorld"
Cohesion: 0.08
Nodes (7): hs, setFromCamera(), updateMatrixWorld(), w(), wh(), xs, b()

### Community 95 - "e"
Cohesion: 0.25
Nodes (8): cl, il(), load(), or(), parse(), parseAnimations(), e(), o()

### Community 114 - "kl"
Cohesion: 0.12
Nodes (4): kl, Ql, vl(), Yl

### Community 115 - "Xe"
Cohesion: 0.12
Nodes (6): _a, cs, Do, Rs, Xe(), zo

### Community 130 - ".fromJSON"
Cohesion: 0.22
Nodes (5): bindSkeletons(), oc, parseGeometries(), parseShapes(), parseSkeletons()

### Community 131 - ".constructor"
Cohesion: 0.14
Nodes (8): gs, i(), a(), o(), oi(), r(), v(), ys

### Community 154 - "ol"
Cohesion: 0.15
Nodes (4): ol, setTexturePath(), uc, vc

## Knowledge Gaps
- **64 isolated node(s):** `calcState`, `tl`, `customModels`, `modelCache`, `modelPromiseCache` (+59 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **60 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `Lt` connect `Lt` to `.constructor`, `constructor`, `.subVectors`, `ws`, `three.min.js`, `tn`, `.multiplyScalar`, `Ne`, `sn`, `jt`, `Ce`, `gt`, `pt`, `yt`, `ls`, `copy`, `re`, `.applyMatrix4`, `en`, `.setAttribute`, `.set`, `rh`, `At`, `updateMatrixWorld`, `.fromArray`, `.constructor`, `.constructor`, `kl`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Why does `copy()` connect `copy` to `.constructor`, `constructor`, `.subVectors`, `ws`, `pi`, `three.min.js`, `ml`, `zl`, `tn`, `Lt`, `.multiplyScalar`, `ya`, `Ne`, `jc`, `update`, `bl`, `jt`, `Ce`, `Kn`, `gt`, `pt`, `nl`, `_sceneToCubeUV`, `nc`, `re`, `.toJSON`, `.applyMatrix4`, `.toArray`, `en`, `eh`, `.setAttribute`, `rh`, `bt`, `fo`, `At`, `updateMatrixWorld`, `Tt`, `fl`, `e`, `.fromArray`, `.constructor`, `Rl`, `Al`, `.constructor`, `el`, `Ll`, `pl`, `sc`, `ts`, `kl`, `Xe`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `tn` connect `tn` to `constructor`, `ws`, `pi`, `three.min.js`, `.multiplyScalar`, `ya`, `xc`, `update`, `mc`, `sn`, `Ce`, `_sceneToCubeUV`, `.setAttribute`, `fo`, `ct`, `fl`, `.constructor`, `ms`, `.constructor`, `Xe`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **Are the 20 inferred relationships involving `ws()` (e.g. with `d()` and `u()`) actually correct?**
  _`ws()` has 20 INFERRED edges - model-reasoned connections that need verification._
- **What connects `calcState`, `tl`, `customModels` to the rest of the system?**
  _64 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `nodes.js` be split into smaller, more focused modules?**
  _Cohesion score 0.10338680926916222 - nodes in this community are weakly interconnected._
- **Should `state.js` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._