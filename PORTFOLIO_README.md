# Engineering Portfolio: AI, Computer Vision, and Machine Learning

This portfolio contains a collection of four top projects spanning hybrid deep learning architectures, fine-grain image recognition, astronomical classification, and mobile-first conservation platforms.

---

## 1. CIFAR-100 Hybrid Architectures
**Efficient image classification on CIFAR-100 using hybrid SqueezeNet and ResNet architectures.**

### Objective
Explore the synergy between parameter-efficient architectures like **SqueezeNet** and robust feature-learning frameworks like **ResNet** to achieve competitive accuracy with a minimal parameter footprint.

### Architecture & Tech Stack
* **Architecture**: Hybrid `FireModule` and `ResidualBlock` design (Cifar100v1 - v5).
* **Stack**: Python, PyTorch, Torchvision, Torchinfo, Matplotlib, NumPy.

### Key Results
* **Test Accuracy**: $51.71\%$ (Hybrid Cifar100v5) within 11 epochs.
* **Efficiency**: Significant reduction in latency and GPU memory usage via 1x1 squeeze convolutions.

---

## 2. Flowers102 Fine-Grain Recognition
**A comparative study of custom CNNs, Vision Transformers (ViT), and Transfer Learning for small datasets.**

### Objective
Evaluate the effectiveness of different architectural strategies (scratch training vs. transfer learning) for fine-grain classification tasks where data is limited.

### Architecture & Tech Stack
* **Architecture**: Custom 6-layer CNN, Vision Transformer (ViT-B/16), and pre-trained SqueezeNet/GoogLeNet backbones.
* **Stack**: Python, PyTorch, Torchvision, Apple Metal (MPS).

### Key Results
* **SqueezeNet (Transfer Learning)**: $54.10\%$ accuracy in 10 epochs.
* **Insight**: Transfer learning from lightweight backbones significantly outperforms scratch training on fine-grain tasks with small samples.

---

## 3. Stellar and Galactic Object Classification
**Predictive classification of astronomical objects using photometric and spectral data.**

### Objective
Automate the classification of stars, galaxies, and quasars using SDSS photometric data and interpret model decisions via feature importance analysis.

### Architecture & Tech Stack
* **Architecture**: Classical ML pipeline using Decision Tree Classifiers (Entropy criterion).
* **Stack**: Python, Scikit-Learn, Pandas, NumPy, Matplotlib, Seaborn, Graphviz.

### Key Results
* **Overall Accuracy**: $96.26\%$.
* **Class Performance**: 
  * Stars: $1.00$ F1-Score.
  * Galaxies: $0.94$ F1-Score.
  * Quasars: $0.95$ F1-Score.

---

## 4. Animap (Wildlife Tracker)
**Real-time wildlife helpline and conservation platform with on-device AI recognition.**

### Objective
Streamline wildlife incident reporting using mobile-first design, edge intelligence (TFLite/ONNX), and GPS-based geolocation.

### Architecture & Tech Stack
* **Architecture**: Flutter mobile app with Firebase backend and TFLite-based edge inference.
* **Stack**: Dart, Flutter, Firebase, TFLite, ONNX, Google Maps API.

### Key Features & Results
* **Edge AI**: Real-time species recognition on-device.
* **Offline Resiliency**: Metadata broadcast logic for remote areas.
* **Alert System**: Categorized responses for Injury, Sightings, and Displaced wildlife.

---

**Contact & Repositories**: All project source code and detailed documentation are available in their respective subdirectories.
