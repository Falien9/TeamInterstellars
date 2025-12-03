# Step-by-Step Guide: Creating Sign Language Avatar in Blender

This guide walks you through creating a 3D human avatar with sign language animations that works with your Expo app.

---

## Part 1: Setup - Get Blender and Assets

### Step 1: Install Blender
1. Go to https://www.blender.org/download/
2. Download **Blender 3.6 or newer** (latest stable version)
3. Install it on the other machine

### Step 2: Get a Rigged Human Character
You need a free 3D human model with a skeleton (armature). Here are good sources:

**Option A: Mixamo (Recommended - Easiest)**
1. Go to https://www.mixamo.com
2. Sign up for a free Adobe account if needed
3. Go to "Characters" tab
4. Download a character (recommended: "Y Bot" or "Warrior" - they work well)
5. Download format: **FBX for Unity** or **FBX generic**
6. Save the file (e.g., `character.fbx`)

**Option B: Free 3D Sites**
- Sketchfab: Search for "free rigged human character" (filter by free downloads)
- TurboSquid: Search for "free rigged human fbx"
- Make sure the download includes:
  - ✅ A mesh (the 3D body)
  - ✅ An armature (skeleton/bones)

---

## Part 2: Get Sign Language Animations

### Option 1: Use Generic Gestures (Quick Start)
You can start with generic animations that look like signs:

1. **From Mixamo** (same character):
   - Go to Mixamo → "Animations" tab
   - Search for:
     - `waving` → rename to `hello`
     - `thumbs up` → rename to `yes`
     - `thumbs down` → rename to `no`
     - `agreeing` → rename to `thanks`
   - Download each as **FBX for Unity**
   - Save them separately (e.g., `hello.fbx`, `yes.fbx`)

### Option 2: Find Sign Language Animation Packs
Search for:
- "ASL sign language animation pack"
- "sign language gestures blender"
- Free sources or affordable packs (Gumroad, Sketchfab, etc.)

**Note:** If you find animation packs, they might come in different formats. Most can be imported into Blender.

---

## Part 3: Import Everything into Blender

### Step 1: Open Blender and Set Up
1. Open Blender
2. You'll see a default cube scene
3. Press `X` and click "Delete" to remove the default cube
4. Delete the default light too (select it, press `X`, delete)

### Step 2: Import Your Character
1. Go to **File → Import → FBX (.fbx)**
2. Navigate to your character file (e.g., `character.fbx`)
3. Click "Import FBX"
4. You should see your human character appear in the scene

### Step 3: Check Your Character
1. In the **Outliner** (top-right panel), you should see:
   - An **Armature** object (the skeleton)
   - A **Mesh** object (the body)
2. Click on the Armature to select it
3. Press `Tab` to enter **Edit Mode** - you should see bones
4. Press `Tab` again to exit Edit Mode

**If you don't see an Armature:**
- The character might not be rigged properly
- Try a different character from Mixamo or another source

### Step 4: Import Animations (One by One)

For each animation file (hello.fbx, yes.fbx, etc.):

1. **File → Import → FBX (.fbx)**
2. Select your animation file (e.g., `hello.fbx`)
3. **IMPORTANT:** In the import settings (bottom-left after clicking Import):
   - Check ✅ **"Automatic Bone Orientation"**
   - Uncheck ❌ **"Import as Rig"** (if present)
   - Make sure the armature from the animation matches your character's armature

4. After import, you might see another character. **That's okay** - we just need the animation data.

---

## Part 4: Copy Animations to Your Character

This is the key step - we need to copy each animation action to your main character and name them correctly.

### Step 1: Set Up the Workspace
1. At the bottom, change the workspace view to **"Animation"** (or press `Ctrl + Left Arrow` to add a new window)
2. In the bottom window, change it to **"Dope Sheet"** (dropdown menu at top-left)
3. In the Dope Sheet window, change mode to **"Action Editor"** (small icon/menu next to "Dope Sheet")

### Step 2: Select Your Main Character's Armature
1. In the **Outliner** (top-right), find your main character's **Armature** (not the imported animation armature)
2. Click to select it
3. Make sure you're in **Object Mode** (press `Tab` if you're in Edit Mode)

### Step 3: Create and Name Actions (One for Each Sign)

For each sign animation you imported:

#### For "hello" sign:
1. In the **Action Editor** (bottom window), you should see a dropdown that says "Push Down" or shows an action name
2. Click the **"+" button** next to the action dropdown (or click the dropdown → "New")
3. This creates a new action
4. Click the action name (might say "Action" or similar)
5. **Rename it to exactly:** `hello`
6. Press `Enter` to confirm

#### Copy Animation Data:
1. In the **Outliner**, select the **Armature from the imported animation** (the one you imported with hello.fbx)
2. Go to **Action Editor** - you should see that animation's action
3. Press `Ctrl + C` to copy (or right-click → Copy)
4. Go back and select your **main character's Armature**
5. Make sure action `hello` is selected in Action Editor
6. Press `Ctrl + V` to paste (or right-click → Paste)

**Repeat this for each sign:**
- Create action named `thanks`
- Create action named `yes`
- Create action named `no`
- Create action named `love`
- Create action named `friend`
- Create action named `hello`
- Create action named `good_morning`
- Create action named `good_night`
- Create action named `please`
- Create action named `sorry`
- Create action named `help`
- Create action named `i`
- Create action named `you`
- Create action named `we`
- Create action named `want`
- Create action named `need`
- Create action named `happy`
- Create action named `sad`
- Create action named `like`

**For letters (finger-spelling):**
- Create actions named: `letter_a`, `letter_b`, `letter_c`, ... `letter_z`

**Note:** You don't need all of these to start! Begin with:
- `hello`
- `thanks`
- `yes`
- `no`

You can add more later.

### Step 4: Clean Up
1. Delete the imported animation armatures (keep only your main character)
   - Select them in Outliner → Press `X` → Delete
2. Keep only:
   - Your main character's **Armature**
   - Your main character's **Mesh**

---

## Part 5: Export as GLB

### Step 1: Prepare for Export
1. Make sure you're in **Object Mode**
2. Select your main character's **Armature** (should be selected by default)
3. Also select the **Mesh** (hold `Shift` and click both)

### Step 2: Export Settings
1. Go to **File → Export → glTF 2.0 (.glb/.gltf)**
2. In the export settings (bottom-left panel):
   - **Format:** Select **"glTF Binary (.glb)"** (NOT .gltf)
   - **Include:**
     - ✅ **Selected Objects** (make sure this is checked)
     - ✅ **Animations** (CRITICAL - must be checked)
   - **Transform:**
     - ✅ **+Y Up** (default is fine)
   - **Geometry:**
     - All defaults are fine
   - **Animation:**
     - ✅ **Export all Actions** (make sure this is checked)

### Step 3: Save
1. Navigate to a folder you can access (Desktop, Documents, etc.)
2. Name the file: **`avatar.glb`** (exactly this name)
3. Click **"Export glTF 2.0"**

**Wait for export to complete** (might take a minute if there are many animations)

---

## Part 6: Transfer to Your Main Machine

### Option 1: USB Drive / External Drive
1. Copy `avatar.glb` to a USB drive
2. Plug it into your main machine
3. Copy to: `F:\Expo Project\assets\avatar.glb`

### Option 2: Cloud Storage
1. Upload `avatar.glb` to Google Drive, Dropbox, OneDrive, etc.
2. Download on your main machine
3. Save to: `F:\Expo Project\assets\avatar.glb`

### Option 3: Network Transfer
1. Share the file over your local network
2. Copy to: `F:\Expo Project\assets\avatar.glb`

---

## Part 7: Test in Your App

1. Make sure `avatar.glb` is in `F:\Expo Project\assets\`
2. In PowerShell, run:
   ```powershell
   cd "F:\Expo Project"
   npx expo start --web
   ```
3. Type words like:
   - "hello"
   - "thank you"
   - "yes"
   - "no"
4. The avatar should play the corresponding animations!

---

## Troubleshooting

### "Avatar doesn't load" / Shows placeholder
- Check the file name is exactly `avatar.glb` (lowercase, .glb extension)
- Check the file is in `F:\Expo Project\assets\` folder
- Check the console for errors (F12 in browser)
- Make sure you exported with "Export all Actions" checked

### "Animations don't play"
- Check that action names in Blender match exactly:
  - `hello` (not `Hello` or `HELLO`)
  - `thanks` (not `thank_you` or `thankyou`)
- Check the dictionary in `App.js` to see what names it expects

### "Character is too big/small/positioned wrong"
- In Blender, before exporting:
  - Scale the armature/mesh if needed
  - Make sure it's centered at origin (0, 0, 0)
  - The app code auto-scales, but being close helps

### "Can't find rigged character"
- Try Mixamo (https://www.mixamo.com) - it's the easiest option
- All their characters are pre-rigged
- Download as "FBX for Unity"

### "Animations don't copy correctly"
- Make sure you're copying from the imported animation armature
- Make sure you're pasting to your main character armature
- Try re-importing the animation if it doesn't work

---

## Quick Reference: Action Names Needed

Your app expects these exact action names (from the dictionary in App.js):

**Words/Phrases:**
- `hello`, `good_morning`, `good_night`
- `thanks`
- `yes`, `no`
- `i`, `you`, `we`
- `friend`
- `love`, `like`
- `happy`, `sad`
- `please`, `sorry`
- `help`, `want`, `need`

**Letters (for finger-spelling):**
- `letter_a`, `letter_b`, `letter_c`, ... `letter_z`

**You don't need all of them!** Start with 4-5 and add more later.

---

## Next Steps

Once you have the basic model working:
1. Add more sign language animations
2. Replace generic gestures with real ASL/BSL signs
3. Add more words to the dictionary
4. Fine-tune animation timing

Good luck! 🎉
