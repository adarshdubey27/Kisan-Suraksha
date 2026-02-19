**Kisan Suraksha is a full-stack web application designed to provide digital agricultural support to farmers through a centralized and intelligent platform.**
**The system integrates:**
  1. Real-time Weather Updates
  2. Live Mandi (Market) Rates
  3. Government Agricultural Schemes
  4. AI-Based Leaf Disease Detection
  5. User Profile & Authentication System
The platform reduces dependency on manual information sources and enables farmers to make informed decisions using real-time data and AI.
**Core Modules**
 1. **Authentication System**
a.Secure Signup & Login
b.Email & Password Validation
c.Session Management
d.Profile Update Functionality
2. **Mandi Rate Module**
a.Fetches crop-wise mandi prices
b.Location-based market information
c.Displays minimum & maximum prices
d.Integrated with external Mandi APIs / Database
3. **Weather Module**
a.Real-time weather data
b.Temperature, humidity, wind speed
c.Weather-based crop suggestions
d.Integrated using Weather APIs
4. **Government Scheme Module**
a.Displays agricultural schemes
b.Eligibility & benefits details
c.User-Scheme mapping
d.Government API integration
**Leaf Disease Detection – AI Module**
**Dataset Description**:
**Primary Dataset Source:** PlantVillage Dataset
38 Classes (Crop–Disease Pairs)
54,000+ Images
Includes both Healthy & Diseased Samples
80/20 Split (Training vs Validation)
 Source Data Overview
The dataset contains high-quality plant leaf images covering multiple crops and disease categories.
✔ Multiple crop species
✔ Healthy and infected leaves
✔ Controlled + varied backgrounds
✔ Different lighting conditions
**Data Diversity:**
Images were captured under different lighting conditions and backgrounds to improve model robustness and real-world adaptability.
**System Architecture – End-to-End Workflow**
   **Processing Pipeline**
1️⃣ Image Input
Capture leaf image via mobile camera
Or upload image from gallery
2️⃣ Preprocessing
Resize image to 256 × 256
Normalize pixel values
Apply data augmentation (flip, rotation, etc.)
3️⃣ CNN Inference
Feature extraction using:
Convolution Layers
ReLU Activation
Batch Normalization
Max Pooling
4️⃣ Prediction
Fully connected layers classify image
Softmax applied for probability distribution
Disease class selected based on highest probability
5️⃣ Output UI
Displays:
Disease Name
**Confidence Score**
Treatment & Prevention Advice
Model Performance Results
Evaluation Metrics
Metric	Score
✅ Train Accuracy	87.4%
✅ Test Accuracy	83.7%
✅ Validation Accuracy	84.3%

**Installation Guide**
**Clone Repository**
git clone https://github.com/adarshdubey27/Kisan-Suraksha.git
cd Kisan-Suraksha
**Setup Backend**
cd backend
npm install
npm start
**Setup Frontend**
cd frontend
npm install
npm start
**Setup AI Model (If Running Separately)**
pip install torch torchvision pandas pillow flask
python app.py


