export const projects = [
  {
    slug: 'nuclear-challenge',
    name: 'Nuclear Leak Probability and Classification',
    stack: 'Python · XGBoost · scikit-learn · pandas · NumPy · Streamlit · joblib',
    github: 'https://github.com/anshm42/F26-NuclearChallenge',
    impact:
      'Calibrated XGBoost models achieved 100% leak-detection accuracy and 100% target leak-scenario classification accuracy on the NPPAD simulation test set. Won Best Final Product at the 2026 Canadian Nuclear Laboratories Innovation Challenge.',
    details: [
      'Estimates leak probabilities and classifies likely leak types from simulated nuclear-plant sensor time series.',
      'Splits complete simulation runs and excludes direct leak indicators to prevent data leakage during evaluation.',
      'Provides a Streamlit interface for uploading simulation CSVs and inspecting predictions; built on simulated data, not validated for operational nuclear safety decisions.',
    ],
  },
  {
    slug: 'exsamine',
    name: 'ExSAMine',
    stack: 'Next.js · FastAPI · Gemini API · Modal',
    github: 'https://github.com/anshm42/hoyahacks2026',
    impact:
      'An AI-powered digital forensics platform combining Gemini with Meta’s SAM 3 for automated evidence analysis. It was runner-up for Best Digital Forensics Hack at HoyaHacks 2026 and ran detection on auto-scaling Modal GPUs.',
    details: [
      'Turns LLM-generated detection prompts into computer-vision segmentation and forensic insights.',
      'Adds confidence scoring to a three-stage AI analysis pipeline.',
      'Uses persistent model caching on Modal to reduce serverless GPU startup overhead.',
    ],
  },
  {
    slug: 'slangify',
    name: 'slangify',
    stack: 'Python · Gemini API · Urban Dictionary API · Docker',
    github: 'https://github.com/anshm42/slangify',
    impact:
      'An always-on Discord bot serving 30+ users and 70+ lookups per day. Its right-sized Azure deployment cut hosting costs by 80%, from roughly $25 to $5 per month.',
    details: [
      'Explains slang, regional dialect, jargon, and other non-standard language.',
      'Supports selectable Gemini-only and Urban Dictionary-only modes with tested parsing, formatting, and tokenization.',
      'Runs as a Docker container deployed on Azure Cloud Services.',
    ],
  },
  {
    slug: 'neural-network',
    name: 'Neural Network',
    stack: 'C++',
    github: 'https://github.com/anshm42/neuralnet',
    impact:
      'A modular C++ multilayer perceptron supporting arbitrary network depth and configurable activations. Trained with mini-batch gradient descent and backpropagation, it reached 95% accuracy on MNIST.',
    details: [
      'Uses custom layer and activation interfaces to keep the network architecture flexible.',
      'Supports ReLU, Leaky ReLU, and Sigmoid activation modules selectable per layer.',
      'Implements training and inference without relying on a machine-learning framework.',
    ],
  },
  {
    slug: 'smartgate',
    name: 'SmartGate',
    stack: 'Python · Julia · Gurobi · TypeScript',
    github: 'https://github.com/anshm42/F26-Airport-Challenge',
    impact:
      'A dynamic airport gate-assignment system that replays a synthetic 1,200-flight day at Toronto Pearson and reassigns gates as delays, early arrivals, outages, and diversions occur.',
    details: [
      'Streams flight updates to a Julia/Gurobi optimization matcher over a webhook API, which returns gate assignments and moves.',
      'Includes a seeded scenario generator, a replay control server with run records, and a one-command local demo.',
      'Provides an operator gate timeline and a passenger gate board as web frontends.',
    ],
  },
  {
    slug: 'translatify',
    name: 'Translatify',
    stack: 'Electron · React · TypeScript · Spotify API · DeepL API',
    github: 'https://github.com/anshm42/translatify',
    impact:
      'A desktop companion for learning languages through music. It follows the track playing in Spotify and shows time-synced lyrics translated line by line in a karaoke-style view.',
    details: [
      'Authenticates with Spotify using the PKCE flow and polls playback position to keep lyrics in sync.',
      'Fetches synced lyrics from LRCLIB and batch-translates them with DeepL into a user-selected language.',
      'Caches lyrics and translations locally, with a typed IPC contract between the Electron main process and React renderer.',
    ],
  },
] as const;
