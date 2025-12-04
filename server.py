"""
FastAPI backend for processing camera frames and estimating posture.

This service uses the MediaPipe Pose Landmarker from the Tasks API to detect
body landmarks in an input image. It computes simple knee and back angles
and returns a composite score along with textual cues. The API is designed
to be called from the Expo Go client in the Rehab app. It accepts a JSON
payload containing a base64‑encoded JPEG image and returns a JSON response
with pose metrics. Running this service requires Python 3.9+, FastAPI,
Uvicorn and mediapipe (from the `google.mediapipe` pip package). To install
dependencies, run:

```bash
pip install fastapi uvicorn mediapipe pillow numpy
```

Before starting the server you must download a pose landmarker model file
from the MediaPipe edge API. You can obtain a suitable model (e.g.
`pose_landmarker_lite.task`) from the official site【380976176462498†L351-L355】. Save
it in the same directory as this script or adjust the `MODEL_PATH` constant
accordingly.

To run the service locally on port 8000:

```bash
uvicorn server:app --host 0.0.0.0 --port 8000
```

The Expo app can then be configured to POST images to
`http://<your-computer-ip>:8000/pose`.
"""

import base64
from io import BytesIO
from typing import List

from fastapi import FastAPI
from pydantic import BaseModel
from PIL import Image
import numpy as np
import mediapipe as mp


MODEL_PATH = "pose_landmarker_lite.task"

app = FastAPI()

# Initialise the pose landmarker once when the server starts. Using the lite
# model keeps inference relatively fast on CPUs. The running mode is IMAGE
# because each frame is processed independently. If you wish to process a
# continuous video stream, switch to RUNNING_MODE.LIVE_STREAM and provide a
# result callback【380976176462498†L351-L355】.
BaseOptions = mp.tasks.BaseOptions
VisionRunningMode = mp.tasks.vision.RunningMode
PoseLandmarkerOptions = mp.tasks.vision.PoseLandmarkerOptions
PoseLandmarker = mp.tasks.vision.PoseLandmarker


def create_landmarker(model_path: str) -> PoseLandmarker:
    base_options = BaseOptions(model_asset_path=model_path)
    options = PoseLandmarkerOptions(
        base_options=base_options,
        running_mode=VisionRunningMode.IMAGE,
        num_poses=1,
        min_pose_detection_confidence=0.5,
        min_pose_presence_confidence=0.5,
        min_tracking_confidence=0.5,
    )
    return PoseLandmarker.create_from_options(options)


landmarker = create_landmarker(MODEL_PATH)


class PoseResponse(BaseModel):
    score: float
    knee_angle: float
    back_angle: float
    cues: List[str]


def calculate_angle(a: np.ndarray, b: np.ndarray, c: np.ndarray) -> float:
    """Compute the angle at point b given three points a-b-c.

    The angle is returned in degrees between 0 and 180. 0 means the joints
    overlap, 180 means fully extended. We compute the angle using the law
    of cosines on the vectors ba and bc.
    """
    ba = a - b
    bc = c - b
    # Protect against division by zero
    norm_ba = np.linalg.norm(ba) + 1e-6
    norm_bc = np.linalg.norm(bc) + 1e-6
    cosine_angle = np.dot(ba, bc) / (norm_ba * norm_bc)
    # Clip due to numerical errors
    cosine_angle = np.clip(cosine_angle, -1.0, 1.0)
    angle_rad = np.arccos(cosine_angle)
    return float(np.degrees(angle_rad))


def compute_scores(landmarks: List[mp.tasks.vision.PoseLandmarker]) -> PoseResponse:
    # Use the first detected pose
    pose = landmarks[0]
    # Extract relevant keypoints (2D x,y) ignoring z for angle calculations
    # Landmark indexes correspond to: hip(23 left, 24 right), knee(25 left, 26 right),
    # ankle(27 left, 28 right), shoulder(11 left, 12 right)
    lm = pose  # alias for brevity

    def to_np(idx: int) -> np.ndarray:
        pt = lm[idx]
        return np.array([pt.x, pt.y], dtype=np.float32)

    # Compute left and right knee angles
    left_knee = calculate_angle(to_np(23), to_np(25), to_np(27))
    right_knee = calculate_angle(to_np(24), to_np(26), to_np(28))
    knee_angle = (left_knee + right_knee) / 2.0
    # Compute back (torso) angle relative to vertical axis: hip to shoulder
    # We'll average left and right sides for stability
    left_back_vec = to_np(11) - to_np(23)
    right_back_vec = to_np(12) - to_np(24)
    back_vec = (left_back_vec + right_back_vec) / 2.0
    vertical_vec = np.array([0.0, -1.0], dtype=np.float32)  # y axis points up in image coordinates
    # Compute the angle between back_vec and vertical using dot product. We use
    # cosine similarity to derive the deviation in degrees from upright. A
    # perfectly vertical back yields 0°.
    bv_norm = back_vec / (np.linalg.norm(back_vec) + 1e-6)
    vv_norm = vertical_vec / (np.linalg.norm(vertical_vec) + 1e-6)
    cos = np.dot(bv_norm, vv_norm)
    cos = float(np.clip(cos, -1.0, 1.0))
    back_angle = float(np.degrees(np.arccos(cos)))

    # Compose a posture score: penalize large deviations. Score ranges 0–100.
    # The knee angle should be around 90–120 degrees for high stepping. We'll compute
    # a knee score with a quadratic penalty outside this range.
    knee_target = 110.0
    knee_diff = abs(knee_angle - knee_target)
    knee_score = max(0.0, 100.0 - (knee_diff ** 2) / 9.0)  # drop quickly if diff > 30
    # Back angle should be close to 0 (vertical). We penalize proportionally.
    back_score = max(0.0, 100.0 - (abs(back_angle) ** 2) / 25.0)  # drop if tilt > 5°
    score = float(max(0.0, min(100.0, (knee_score + back_score) / 2.0)))

    cues: List[str] = []
    # Generate cues based on thresholds
    if knee_angle < 80:
        cues.append("Lift your knees higher")
    elif knee_angle > 140:
        cues.append("Lower your step")
    if abs(back_angle) > 10:
        cues.append("Keep your back upright")
    if not cues:
        cues.append("Good job, keep going!")

    return PoseResponse(score=score, knee_angle=knee_angle, back_angle=back_angle, cues=cues)


@app.post("/pose", response_model=PoseResponse)
async def process_pose(data: dict):
    """Accept a base64-encoded JPEG image and return pose analysis.

    The client should send JSON of the form {"imageBase64": "..."} where the
    value is a JPEG encoded as base64 without any data URI prefix. The
    response includes a composite score, knee and back angles in degrees, and
    textual cues.
    """
    if "imageBase64" not in data:
        return PoseResponse(score=0.0, knee_angle=0.0, back_angle=0.0, cues=["No image data"])
    try:
        image_bytes = base64.b64decode(data["imageBase64"])
        image = Image.open(BytesIO(image_bytes)).convert("RGB")
        np_image = np.array(image)
        mp_image = mp.Image(image_format=mp.ImageFormat.SRGB, data=np_image)
        result = landmarker.detect(mp_image)
        if not result.pose_landmarks:
            return PoseResponse(score=0.0, knee_angle=0.0, back_angle=0.0, cues=["No person detected"])
        return compute_scores(result.pose_landmarks)
    except Exception as exc:
        return PoseResponse(score=0.0, knee_angle=0.0, back_angle=0.0, cues=[f"Error: {exc}"])