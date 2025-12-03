import React, { useCallback, useEffect, useRef, useState } from "react";
import { SafeAreaView, StyleSheet, Text, TextInput, View, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from "react-native";
import { StatusBar } from "expo-status-bar";
import { GLView } from "expo-gl";
import { Renderer, loadAsync as loadGLTFAsync } from "expo-three";
import * as THREE from "three";

// NOTE: For a real project you should move this component into its own file.
// This component will try to load a rigged GLB avatar and play animation clips
// whose names match the keys in the `sequence` array.
const SignAvatar = ({ sequence, onSequenceComplete }) => {
  const glViewRef = useRef(null);
  const mixerRef = useRef(null);
  const clockRef = useRef(new THREE.Clock());
  const actionsRef = useRef({});
  const currentActionRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const avatarLoadedRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Initialize 3D scene
  const onContextCreate = useCallback(async (gl) => {
    const { drawingBufferWidth: width, drawingBufferHeight: height } = gl;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#050816");

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.set(0, 1.4, 3);

    const renderer = new Renderer({ gl });
    renderer.setSize(width, height);
    if (Platform.OS === "web" && typeof window !== "undefined") {
      renderer.setPixelRatio(window.devicePixelRatio);
    }
    rendererRef.current = renderer;

    // Basic lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(2, 4, 2);
    scene.add(directionalLight);

    try {
      // Try to load your avatar (put avatar.glb in ./assets and name clips after words/letters)
      const avatarAsset = require("./assets/avatar.glb");
      const gltf = await loadGLTFAsync({
        asset: avatarAsset
      });
      const root = gltf.scene || gltf.scenes[0];
      root.traverse((obj) => {
        if (obj.isMesh) {
          obj.castShadow = true;
          obj.receiveShadow = true;
        }
      });
      // Center and scale avatar a bit
      root.position.set(0, 0, 0);
      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      box.getSize(size);
      const scaleFactor = 1.6 / Math.max(size.x, size.y, size.z || 1);
      root.scale.setScalar(scaleFactor);
      root.position.y = -box.min.y * scaleFactor;
      scene.add(root);

      // Set up animation mixer and map clips by name
      const mixer = new THREE.AnimationMixer(root);
      mixerRef.current = mixer;
      actionsRef.current = {};
      if (gltf.animations && gltf.animations.length > 0) {
        gltf.animations.forEach((clip) => {
          if (!clip || !clip.name) return;
          const action = mixer.clipAction(clip);
          action.clampWhenFinished = true;
          action.loop = THREE.LoopOnce;
          actionsRef.current[clip.name] = action;
        });
      }
      avatarLoadedRef.current = true;
    } catch (error) {
      console.warn(
        "Failed to load avatar.glb, falling back to placeholder geometry. Error:",
        error
      );

      // Fallback: simple placeholder geometry so you can see something
      const handGeometry = new THREE.TorusKnotGeometry(0.5, 0.18, 120, 16);
      const handMaterial = new THREE.MeshStandardMaterial({
        color: 0x6c5ce7,
        roughness: 0.3,
        metalness: 0.6
      });
      const handMesh = new THREE.Mesh(handGeometry, handMaterial);
      handMesh.position.set(0, 1.2, 0);
      scene.add(handMesh);

      // Fake "animations" by interpolating rotation based on the active sign.
      mixerRef.current = {
        update: (delta) => {
          const activeKey = sequence[currentIndex];
          if (!activeKey) {
            handMesh.rotation.y += delta * 0.4;
            return;
          }
          const t = (Date.now() / 1000) % 1;
          handMesh.rotation.y = Math.sin(t * Math.PI * 2) * 0.7;
          handMesh.rotation.x = Math.cos(t * Math.PI * 2) * 0.3;
        }
      };
    }

    sceneRef.current = scene;
    cameraRef.current = camera;

    const render = () => {
      const sceneCurrent = sceneRef.current;
      const cameraCurrent = cameraRef.current;
      if (!sceneCurrent || !cameraCurrent) return;

      const delta = clockRef.current.getDelta();
      if (mixerRef.current && typeof mixerRef.current.update === "function") {
        mixerRef.current.update(delta);
      }

      renderer.render(sceneCurrent, cameraCurrent);
      gl.endFrameEXP();
      requestAnimationFrame(render);
    };

    render();
    setReady(true);
  }, [currentIndex, sequence]);

  // Handle playing word sequence like a queue
  useEffect(() => {
    if (!ready || sequence.length === 0) return;
    setCurrentIndex(0);
  }, [sequence, ready]);

  useEffect(() => {
    if (!ready || sequence.length === 0) return;
    if (currentIndex >= sequence.length) {
      onSequenceComplete?.();
      return;
    }

    const activeKey = sequence[currentIndex];

    // When an avatar is loaded and we have a matching clip, play it
    if (avatarLoadedRef.current && mixerRef.current && actionsRef.current) {
      if (currentActionRef.current) {
        currentActionRef.current.stop();
      }
      const clipName = activeKey;
      const action = actionsRef.current[clipName];
      if (action) {
        action.reset().play();
        currentActionRef.current = action;
      }
    }

    // Basic timing: longer for phrases / important words, shorter for letters
    const isLetter = /^letter_[a-z]$/.test(activeKey || "");
    const baseDuration = isLetter ? 650 : 1300;
    const pause = isLetter ? 80 : 180;
    const total = baseDuration + pause;

    const timeout = setTimeout(() => {
      setCurrentIndex((idx) => idx + 1);
    }, total);

    return () => clearTimeout(timeout);
  }, [currentIndex, ready, sequence, onSequenceComplete]);

  return (
    <GLView
      style={styles.glView}
      ref={glViewRef}
      onContextCreate={onContextCreate}
    />
  );
};

const simpleDictionary = {
  // greetings
  hello: "hello",
  hi: "hello",
  "good morning": "good_morning",
  "good night": "good_night",

  // gratitude
  thanks: "thanks",
  thank: "thanks",
  "thank you": "thanks",

  // confirmations
  yes: "yes",
  yup: "yes",
  no: "no",
  nope: "no",

  // people / relations
  i: "i",
  me: "i",
  you: "you",
  we: "we",
  friend: "friend",
  "my friend": "friend",

  // feelings
  love: "love",
  like: "like",
  happy: "happy",
  sad: "sad",

  // polite
  please: "please",
  sorry: "sorry",

  // help / common
  help: "help",
  want: "want",
  need: "need"
};

export default function App() {
  const [text, setText] = useState("");
  const [sequence, setSequence] = useState([]);
  const [isTranslating, setIsTranslating] = useState(false);
  const [fingerSpelledWords, setFingerSpelledWords] = useState([]);

  const handleTranslate = () => {
    const normalized = text.toLowerCase();

    // Handle a few multi-word phrases first
    const phrasePatterns = [
      "thank you",
      "good morning",
      "good night",
      "my friend"
    ];

    let working = normalized;
    const wordsSequence = [];
    const fingerSpelled = [];

    phrasePatterns.forEach((phrase) => {
      if (working.includes(phrase)) {
        const key = simpleDictionary[phrase];
        if (key) {
          wordsSequence.push(key);
        }
        working = working.replace(phrase, " ");
      }
    });

    const cleanedTokens = working
      .replace(/[^a-z\s]/g, " ")
      .split(/\s+/)
      .filter(Boolean);

    cleanedTokens.forEach((word) => {
      const matchKey = simpleDictionary[word];
      if (matchKey) {
        wordsSequence.push(matchKey);
      } else {
        // Fall back to finger-spelling for unknown words
        fingerSpelled.push(word);
        for (const ch of word) {
          if (/[a-z]/.test(ch)) {
            wordsSequence.push(`letter_${ch}`);
          }
        }
      }
    });

    if (wordsSequence.length === 0) return;
    setSequence(wordsSequence);
    setFingerSpelledWords(fingerSpelled);
    setIsTranslating(true);
  };

  const handleSequenceComplete = () => {
    setIsTranslating(false);
    setFingerSpelledWords([]);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.backdrop}>
          <View style={styles.blurCard}>
            <View style={styles.header}>
              <Text style={styles.badge}>BETA</Text>
              <Text style={styles.title}>Sign Language Studio</Text>
              <Text style={styles.subtitle}>
                Type a message and watch it come alive as a smooth 3D sign
                sequence.
              </Text>
            </View>

            <View style={styles.avatarSection}>
              <View style={styles.avatarGlow} />
              <View style={styles.avatarContainer}>
                <SignAvatar
                  sequence={sequence}
                  onSequenceComplete={handleSequenceComplete}
                />
              </View>
              <View style={styles.pillRow}>
                <View style={styles.pill}>
                  <View style={[styles.pillDot, { backgroundColor: "#22c55e" }]} />
                  <Text style={styles.pillText}>
                    {isTranslating ? "Signing in progress" : "Ready to sign"}
                  </Text>
                </View>
                {sequence.length > 0 && (
                  <View style={styles.pillSecondary}>
                    <Text style={styles.pillSecondaryText}>
                      {sequence.length} sign{sequence.length > 1 ? "s" : ""} queued
                    </Text>
                  </View>
                )}
              </View>
            </View>

            <View style={styles.panel}>
              <ScrollView
                keyboardShouldPersistTaps="handled"
                contentContainerStyle={styles.panelInner}
              >
                <Text style={styles.label}>Enter text to translate</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Try: Hello my friend, thank you for your help"
                  placeholderTextColor="#6b7280"
                  value={text}
                  onChangeText={setText}
                  multiline
                />
                <TouchableOpacity
                  style={[
                    styles.button,
                    (!text.trim() || isTranslating) && styles.buttonDisabled
                  ]}
                  onPress={handleTranslate}
                  disabled={!text.trim() || isTranslating}
                >
                  <Text style={styles.buttonText}>
                    {isTranslating ? "Playing signs..." : "Translate to Sign Language"}
                  </Text>
                </TouchableOpacity>

                {fingerSpelledWords.length > 0 && (
                  <View style={styles.infoBox}>
                    <Text style={styles.infoIcon}>ℹ️</Text>
                    <View style={styles.infoTextContainer}>
                      <Text style={styles.infoTitle}>Finger-spelling detected</Text>
                      <Text style={styles.infoText}>
                        The word{fingerSpelledWords.length > 1 ? "s" : ""}{" "}
                        <Text style={styles.infoHighlight}>
                          {fingerSpelledWords.join(", ")}
                        </Text>{" "}
                        {fingerSpelledWords.length > 1 ? "are" : "is"} not in the dictionary.
                        {"\n"}
                        {fingerSpelledWords.length > 1
                          ? "They will"
                          : "It will"}{" "}
                        be signed letter by letter.
                      </Text>
                    </View>
                  </View>
                )}

                {sequence.length > 0 && (
                  <View style={styles.chipsContainer}>
                    <Text style={styles.chipsLabel}>Current sign sequence</Text>
                    <View style={styles.chipsRow}>
                      {sequence.slice(0, 15).map((item, index) => {
                        const isLetter = item.startsWith("letter_");
                        return (
                          <View
                            key={`${item}-${index}`}
                            style={[
                              styles.chip,
                              isLetter && styles.chipLetter,
                              index === 0 && styles.chipActive
                            ]}
                          >
                            <Text
                              style={[
                                styles.chipText,
                                isLetter && styles.chipTextLetter,
                                index === 0 && styles.chipTextActive
                              ]}
                            >
                              {isLetter
                                ? item.replace("letter_", "").toUpperCase()
                                : item.replace("_", " ")}
                            </Text>
                          </View>
                        );
                      })}
                    </View>
                    {sequence.length > 15 && (
                      <Text style={styles.chipsMore}>
                        +{sequence.length - 15} more signs...
                      </Text>
                    )}
                  </View>
                )}
              </ScrollView>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1
  },
  container: {
    flex: 1,
    backgroundColor: "#020617"
  },
  backdrop: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 20,
    justifyContent: "center"
  },
  blurCard: {
    flex: 1,
    borderRadius: 28,
    padding: 18,
    backgroundColor: "rgba(15,23,42,0.92)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.25)",
    shadowColor: "#000",
    shadowOpacity: 0.45,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
    overflow: "hidden"
  },
  header: {
    paddingHorizontal: 4,
    paddingTop: 4,
    paddingBottom: 10
  },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: "rgba(59,130,246,0.12)",
    color: "#93c5fd",
    fontSize: 11,
    fontWeight: "600",
    marginBottom: 8
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#e5e7eb",
    letterSpacing: 0.4
  },
  subtitle: {
    marginTop: 6,
    fontSize: 13,
    color: "#9ca3af"
  },
  avatarSection: {
    flex: 1.1,
    marginTop: 10,
    marginBottom: 8
  },
  avatarGlow: {
    position: "absolute",
    top: 10,
    left: "10%",
    right: "10%",
    height: 120,
    borderRadius: 999,
    backgroundColor: "rgba(96,165,250,0.25)",
    opacity: 0.4,
    transform: [{ scaleX: 1.5 }]
  },
  avatarContainer: {
    flex: 1,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "rgba(55,65,81,0.85)"
  },
  pillRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "rgba(15,118,110,0.2)"
  },
  pillDot: {
    width: 7,
    height: 7,
    borderRadius: 999,
    marginRight: 6
  },
  pillText: {
    fontSize: 11,
    color: "#bbf7d0",
    fontWeight: "500"
  },
  pillSecondary: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    backgroundColor: "rgba(30,64,175,0.35)"
  },
  pillSecondaryText: {
    fontSize: 11,
    color: "#bfdbfe"
  },
  glView: {
    flex: 1
  },
  panel: {
    flex: 0.95,
    marginTop: 8,
    borderRadius: 20,
    backgroundColor: "rgba(15,23,42,0.98)",
    borderWidth: 1,
    borderColor: "rgba(30,64,175,0.45)"
  },
  panelInner: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 18
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#9ca3af",
    marginBottom: 8
  },
  input: {
    minHeight: 90,
    maxHeight: 150,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "rgba(55,65,81,0.9)",
    backgroundColor: "rgba(15,23,42,0.9)",
    color: "#e5e7eb",
    fontSize: 14
  },
  button: {
    marginTop: 16,
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#4f46e5",
    shadowColor: "#4f46e5",
    shadowOpacity: 0.5,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6
  },
  buttonDisabled: {
    backgroundColor: "#4b5563",
    shadowOpacity: 0
  },
  buttonText: {
    color: "#f9fafb",
    fontSize: 15,
    fontWeight: "600"
  },
  chipsContainer: {
    marginTop: 18
  },
  chipsLabel: {
    fontSize: 12,
    color: "#9ca3af",
    marginBottom: 6
  },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6
  },
  chip: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    backgroundColor: "rgba(31,41,55,0.9)"
  },
  chipActive: {
    backgroundColor: "#4f46e5"
  },
  chipText: {
    fontSize: 11,
    color: "#e5e7eb"
  },
  chipTextActive: {
    color: "#eef2ff",
    fontWeight: "600"
  },
  chipLetter: {
    backgroundColor: "rgba(147,51,234,0.25)",
    borderWidth: 1,
    borderColor: "rgba(147,51,234,0.4)"
  },
  chipTextLetter: {
    color: "#c084fc",
    fontWeight: "500"
  },
  chipsMore: {
    marginTop: 6,
    fontSize: 11,
    color: "#6b7280",
    fontStyle: "italic"
  },
  infoBox: {
    marginTop: 16,
    flexDirection: "row",
    padding: 12,
    borderRadius: 12,
    backgroundColor: "rgba(59,130,246,0.12)",
    borderWidth: 1,
    borderColor: "rgba(59,130,246,0.3)"
  },
  infoIcon: {
    fontSize: 18,
    marginRight: 10
  },
  infoTextContainer: {
    flex: 1
  },
  infoTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#93c5fd",
    marginBottom: 4
  },
  infoText: {
    fontSize: 12,
    color: "#bfdbfe",
    lineHeight: 16
  },
  infoHighlight: {
    fontWeight: "600",
    color: "#dbeafe"
  }
});


