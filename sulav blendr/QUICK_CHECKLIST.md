# Quick Checklist: Creating Avatar in Blender

Print this and check off each step as you go!

---

## ✅ Pre-Flight Checklist

- [ ] Blender installed (3.6 or newer)
- [ ] Free Adobe account created (for Mixamo)
- [ ] Know where to save files (Desktop or Documents folder)

---

## ✅ Step 1: Get Character (5 minutes)

- [ ] Go to https://www.mixamo.com
- [ ] Download character: "Y Bot" or "Warrior"
- [ ] Format: **FBX for Unity**
- [ ] Save as: `character.fbx`

---

## ✅ Step 2: Get 4 Starter Animations (10 minutes)

Download these from Mixamo (same character):

- [ ] **Waving** → will rename to `hello`
- [ ] **Thumbs Up** → will rename to `yes`
- [ ] **Thumbs Down** → will rename to `no`
- [ ] **Agreeing** → will rename to `thanks`

Save each as: **FBX for Unity**

---

## ✅ Step 3: Import into Blender (5 minutes)

- [ ] Open Blender, delete default cube
- [ ] **File → Import → FBX** → Import `character.fbx`
- [ ] Verify you see Armature + Mesh in Outliner
- [ ] Import all 4 animation files one by one

---

## ✅ Step 4: Create Named Actions (15 minutes)

Switch to **Action Editor** (Dope Sheet → Action Editor mode)

For EACH animation:

- [ ] Select main character's Armature
- [ ] Click "+" to create new action
- [ ] Rename action to match list below
- [ ] Copy animation from imported armature
- [ ] Paste to main character's action

### Required Action Names (start with these 4):

- [ ] `hello`
- [ ] `thanks`
- [ ] `yes`
- [ ] `no`

### add later:

- [ ] `good_morning`
- [ ] `good_night`
- [ ] `i`
- [ ] `you`
- [ ] `we`
- [ ] `friend`
- [ ] `love`
- [ ] `like`
- [ ] `happy`
- [ ] `sad`
- [ ] `please`
- [ ] `sorry`
- [ ] `help`
- [ ] `want`
- [ ] `need`
- [ ] `school`
- [ ] `teacher`
- [ ] `hot`
- [ ] `cold`
- [ ] `dog`
- [ ] `car`
- [ ] `cat`
- [ ] `red`
- [ ] `blue`
- [ ] `green`
- [ ] `black`

### For Finger-Spelling (add later):

- [ ] `letter_a`, `letter_b`, ... `letter_z` (26 actions)

---

## ✅ Step 5: Export (2 minutes)

- [ ] Select main character's Armature + Mesh
- [ ] **File → Export → glTF 2.0 (.glb)**
- [ ] Settings:
  - [ ] Format: **glTF Binary (.glb)**
  - [ ] ✅ **Selected Objects**
  - [ ] ✅ **Animations**
  - [ ] ✅ **Export all Actions**
- [ ] Save as: `avatar.glb`
- [ ] Wait for export to complete

---

## ✅ Step 6: Transfer File

- [ ] Copy `avatar.glb` to USB/Cloud
- [ ] Transfer to main machine
- [ ] Place in: `F:\Expo Project\assets\avatar.glb`

---

## ✅ Step 7: Test

- [ ] Open terminal: `cd "F:\Expo Project"`
- [ ] Run: `npx expo start --web`
- [ ] Type: "hello" → should animate!
- [ ] Type: "thank you" → should animate!
- [ ] Type: "yes" → should animate!
- [ ] Type: "no" → should animate!

---

## ⚠️ Common Mistakes to Avoid

- ❌ Don't use spaces in action names (use `good_morning` not `good morning`)
- ❌ Don't use capital letters (use `hello` not `Hello`)
- ❌ Don't forget to check "Export all Actions" when exporting
- ❌ Don't export as .gltf (use .glb)
- ❌ Don't put the file in wrong folder (must be `assets\avatar.glb`)

---

## 📝 Notes Section

Use this space to write down any issues or notes:

___________________________________________________
___________________________________________________
___________________________________________________
___________________________________________________

---

**Total Time:** ~45 minutes for 4 basic signs

**Next Steps After Working:**
1. Add more sign language animations
2. Replace generic gestures with real ASL signs
3. Add finger-spelling letters (a-z)
