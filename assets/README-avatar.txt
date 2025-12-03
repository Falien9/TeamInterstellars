Place your 3D sign language avatar model here, for example:

  avatar.glb

Recommended:
- Use a rigged humanoid with ARKit / Mixamo-like skeleton.
- Create one animation clip per word or per letter, e.g.:
    - hello
    - thanks
    - yes
    - no
    - love
    - you
    - please
    - sorry
    - help
    - friend
    - letter_a, letter_b, ..., letter_z

Then, in `App.js`, replace the placeholder geometry in `SignAvatar` with
code that loads your GLTF/GLB file and uses THREE.AnimationMixer to
play the appropriate clip for each word in the `sequence` prop.


